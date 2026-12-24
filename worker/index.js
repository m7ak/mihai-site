import { DurableObject } from "cloudflare:workers";
import { RoomCore } from "./room.js";
// Tot site-ul e static; aici ajung doar legăturile camerelor de joc: /ws/<cod>.
const CODE = /^\/ws\/([a-hj-km-np-z2-9]{6})$/, LIMIT = 600;
export default {
  async fetch(req, env) {
    const url = new URL(req.url), m = CODE.exec(url.pathname);
    if (!m) return new Response("Nu există", { status: 404 });
    if (req.headers.get("Upgrade")?.toLowerCase() !== "websocket") return new Response("Doar WebSocket", { status: 426 });
    let from = ""; try { from = new URL(req.headers.get("Origin")).host; } catch { /* fără origine */ }
    if (from !== url.host) return new Response("Interzis", { status: 403 });   // doar paginile acestui site
    return env.ROOMS.get(env.ROOMS.idFromName(m[1])).fetch(req);
  },
};
export class Room extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env); const quiet = f => { try { f(); } catch { /* legătura s-a închis deja */ } };
    this.core = new RoomCore({ send: (ws, s) => quiet(() => ws.send(s)), drop: (ws, code, why) => quiet(() => ws.close(code, why)) });
    ctx.blockConcurrencyWhile(async () => { this.core.restore(await ctx.storage.get("s")); for (const ws of ctx.getWebSockets()) { const a = ws.deserializeAttachment(); if (a?.id) this.core.attach(ws, a.id); } });
  }
  async fetch() {
    if (this.ctx.getWebSockets().length > 16) return new Response("Plin", { status: 503 });
    const { 0: client, 1: server } = new WebSocketPair(); this.ctx.acceptWebSocket(server); server.serializeAttachment({ id: 0 }); return new Response(null, { status: 101, webSocket: client });
  }
  async webSocketMessage(ws, data) {
    if (typeof data !== "string" || data.length > LIMIT) return ws.close(1009, "prea mare");
    const a = ws.deserializeAttachment();
    if (a.id) this.core.message(a.id, data);
    else { let m; try { m = JSON.parse(data); } catch { /* nu e JSON */ } if (m?.t !== "hello") return ws.close(4000, "salut"); const id = this.core.hello(ws, m); if (id) ws.serializeAttachment({ id }); }
    await this.after();
  }
  async webSocketClose(ws) { const a = ws.deserializeAttachment(); if (a?.id) this.core.gone(a.id, ws); await this.after(); }
  async webSocketError(ws) { await this.webSocketClose(ws); }
  async alarm() { this.at = 0; await this.after(); }
  async after() {
    const next = this.core.tick();
    if (this.core.dead) { if (this.core.dirty || this.at) { this.core.dirty = false; this.at = 0; await this.ctx.storage.deleteAlarm(); await this.ctx.storage.deleteAll(); } return; }
    if (this.core.dirty) await this.ctx.storage.put("s", this.core.save());
    // alarma se mută doar când trebuie să sune mai devreme sau când a trecut
    if (next && (!this.at || next < this.at - 20 || this.at < Date.now())) { this.at = next; await this.ctx.storage.setAlarm(next); }
  }
}
