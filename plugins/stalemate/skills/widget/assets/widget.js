// Stalemate Today. No remote artwork, generated copy or additional permissions.
widget = {
  layout: 2,
  initialState: { at: 0, rows: [], view: {}, active: false, more: false, manual: false, armed: 0 },
  refreshMinutes: 30,
  async load(ctx) { await read(ctx, false); },
  render(ctx) { return home(ctx, false); },
  extraWide(ctx) { return home(ctx, true); },
  timeline(ctx) {
    if (!current(ctx)) return [];
    const times = ctx.state.rows.map(r => r.deadline).filter(t => t > ctx.now);
    const stale = ctx.state.at + 3600001;
    if (stale > ctx.now) times.push(stale);
    // Locate the next calendar boundary in the device zone, including DST changes.
    const fmt = calendar(ctx), day = fmt.format(ctx.now);
    let lo = ctx.now, hi = lo + 30 * 3600000;
    while (hi - lo > 1) {
      const mid = Math.floor((lo + hi) / 2);
      if (fmt.format(mid) === day) lo = mid;
      else hi = mid;
    }
    times.push(hi);
    return [...new Set(times)].sort((a, b) => a - b).map(at => ({ at, state: {} }));
  },
  actions: {
    next(ctx) {
      const views = ctx.state.view;
      views[ctx.family] = ((views[ctx.family] || 0) + 1) % 3;
    },
    async refresh(ctx) { await read(ctx, true); }
  },
  leftOut: { small: ["next"] },
  lockScreen: {
    circular(ctx) { return lock(ctx, "circular"); },
    rectangular(ctx) { return lock(ctx, "rectangular"); },
    inline(ctx) { return lock(ctx, "inline"); }
  }
};

const fill = { maxWidth: "infinity", maxHeight: "infinity" };
const one = { lineLimit: 1, maxWidth: "infinity", frameAlign: "leading" };
const secret = { privacy: true };
const ink = "#101010", paper = "#F8F6F0";
function calendar(ctx) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: ctx.timeZone, year: "numeric", month: "2-digit", day: "2-digit" });
}
const accessFailure = /access|auth|revok|permission|forbidden|denied|sign.in|expired|invalid|401|403/i;
function current(ctx) {
  if (!ctx.state.at || ctx.state.zone !== ctx.timeZone || accessFailure.test(ctx.loadError || "")) return false;
  const fmt = calendar(ctx);
  return fmt.format(ctx.now) === fmt.format(ctx.state.at) && ctx.state.day === fmt.format(ctx.now);
}
function when(ctx, deadline) {
  if (deadline <= ctx.now) return "Past due";
  return new Intl.DateTimeFormat(ctx.locale || "en", {
    timeZone: ctx.timeZone, hour: "numeric", minute: "2-digit", hourCycle: ctx.units?.hours === 24 ? "h23" : "h12"
  }).format(deadline);
}
function requireValid(ok) { if (!ok) throw new Error("Invalid Stalemate response"); }
function parseDeadline(value) {
  requireValid(typeof value === "string" && /^\d{4}-\d\d-\d\dT(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d{1,6})?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)$/.test(value));
  const ms = Date.parse(value);
  // Date.parse normalizes impossible dates such as February 30 on some hosts.
  requireValid(Number.isFinite(ms) && new Date(value.slice(0, 10)).toISOString().slice(0, 10) === value.slice(0, 10));
  return ms;
}
function unwrap(value, depth = 0) {
  requireValid(depth < 7 && value != null);
  const inner = v => unwrap(v, depth + 1);
  if (typeof value === "string") {
    const raw = value.trim();
    let parsed;
    try { parsed = JSON.parse(raw); }
    catch {
      const lines = raw.split(/\r?\n/).filter(s => s.trim());
      requireValid(lines.length > 1);
      return lines.flatMap(inner);
    }
    return inner(parsed);
  }
  requireValid(typeof value === "object" && !Array.isArray(value) && !value.isError && !value.error);
  if ("commitments" in value) {
    requireValid(Array.isArray(value.commitments));
    return value.commitments;
  }
  if ("result" in value) return inner(value.result);
  if ("content" in value) {
    requireValid(Array.isArray(value.content) && value.content.length);
    return value.content.flatMap(block => {
      requireValid(block?.type === "text" && typeof block.text === "string");
      return inner(block.text);
    });
  }
  if (value.data != null) return inner(value.data);
  requireValid(typeof value.text === "string");
  return inner(value.text);
}
function rowsOf(result, ctx) {
  const items = unwrap(result), fmt = calendar(ctx), day = fmt.format(ctx.now);
  const rows = [];
  for (const item of items) {
    requireValid(typeof item?.title === "string" && item.title.trim());
    if (item.current_period === null) continue;
    const deadline = parseDeadline(item.current_period?.deadline);
    if (fmt.format(deadline) !== day) continue;
    const clean = item.title.replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g, " ").trim();
    const hide = /https?:|www\.|@|[$€£¥]|(?:\d[\s-]*){7}|password|passcode|secret|credential|api[ _-]?key|token|account number|bank|credit card|\b(?:pin|ssn|otp|cvv)\b/i;
    const title = !clean || hide.test(clean) ? "Commitment" : Array.from(clean).slice(0, 100).join("");
    rows.push({ title, deadline });
  }
  rows.sort((a, b) => a.deadline - b.deadline);
  return { at: ctx.now, day, zone: ctx.timeZone, active: !!items.length, more: rows.length > 40, rows: rows.slice(0, 40) };
}
async function read(ctx, tap) {
  const s = ctx.state;
  if (!tap && s.manual) return;
  let result;
  try { result = await connector.call("list_commitments", {}); }
  catch (e) {
    const msg = [e?.status, e?.code, e?.message || e].join(" ");
    const rejected = /auth|revok|forbidden|sign.in|expired|write access|401|403/i.test(msg);
    if (!tap && !rejected && (e?.confirm || /read.only|automatic|manual|by tap|in load|user action/i.test(msg))) {
      Object.assign(s, { manual: true, rows: [], at: 0, armed: 0 });
      return;
    }
    if (rejected || accessFailure.test(msg)) {
      Object.assign(s, { rows: [], at: 0, armed: 0 });
      throw new Error("Stalemate access unavailable");
    }
    if (tap && e?.confirm && !(s.armed > ctx.now)) {
      s.armed = ctx.now + 20000;
      return;
    }
    s.armed = 0;
    throw new Error("Stalemate unavailable");
  }
  try { Object.assign(s, rowsOf(result, ctx), { armed: 0 }); }
  catch {
    Object.assign(s, { rows: [], at: 0, armed: 0 });
    throw new Error("Invalid Stalemate response");
  }
}

// A simplified trace of the bundled Stalemate rook. The gaps stay open at 32pt.
function rook(color, h) {
  return Path({ width: h * 0.64, height: h, fill: color, d: [
    ["M",.1,0],["L",.26,0],["L",.27,.09],["L",.4,.09],["L",.4,0],["L",.6,0],["L",.6,.09],
    ["L",.73,.09],["L",.74,0],["L",.9,0],["L",.85,.2],["L",.15,.2],["Z"],
    ["M",.16,.24],["L",.84,.24],["L",.75,.29],["L",.25,.29],["Z"],
    ["M",.26,.33],["L",.74,.33],["L",.81,.69],["L",.19,.69],["Z"],
    ["M",.13,.73],["L",.87,.73],["L",.87,.79],["L",.96,.85],["L",.96,.9],["L",.04,.9],["L",.04,.85],["L",.13,.79],["Z"],
    ["M",0,.94],["L",1,.94],["L",1,1],["L",0,1],["Z"]
  ] });
}
function board() {
  const d = [];
  for (let i = 0; i < 16; i++) {
    const x = i % 4 / 4, y = Math.floor(i / 4) / 4;
    if ((x + y) * 4 % 2) d.push(["M",x,y],["L",x+.25,y],["L",x+.25,y+.25],["L",x,y+.25],["Z"]);
  }
  return Path({ width: 34, height: 34, d, fill: "#CBC8BF" });
}
function refresh(ctx, width) {
  const s = ctx.state;
  return Button({ action: "refresh", style: "plain", width, height: 32, cornerRadius: 16, background: "#88888844" },
    s.armed > ctx.now ? Text("Tap again", { font: 13, width, lineLimit: 1, minScale: .8 }) :
    !s.at ? Text("Load", { font: 13 }) : Icon("arrow-clockwise", { font: 17, label: "Refresh deadlines" }));
}
function next(view, hidden) {
  return Button({ action: "next", style: "plain", hidden, width: 90, height: 32, cornerRadius: 16, background: "#88888844" },
    HStack({ spacing: 3 }, Text(["Focus","Progress","Today"][view], { font: 13, weight: "semibold", lineLimit: 1 }),
      Icon("caret-right", { font: 13, label: "Next view" })));
}
function age(ctx) {
  return current(ctx) && ctx.now - ctx.state.at > 3600000 ?
    Text({ date: ctx.state.at, style: "relative", font: 13, lineLimit: 2, maxWidth: "infinity" }) : null;
}
function agenda(ctx, rows, h, small) {
  const title = rows.length + (ctx.state.more ? "+" : "") + (small ? " due" : " today");
  return List({ id: "deadlines", spacing: 0 },
    Header({ height: 32 }, Text(title, { ...one, ...secret, font: 15, weight: "semibold", accentable: true })),
    rows.map(r => {
      const label = Text(r.title, { ...one, ...secret, font: 13 });
      const time = Text(when(ctx, r.deadline), { ...secret, font: 13, lineLimit: 1, minScale: .8,
        monospacedDigit: true, weight: r.deadline <= ctx.now ? "bold" : "regular", width: 74, frameAlign: small ? "leading" : "trailing" });
      const row = { height: h, maxWidth: "infinity", spacing: 0 };
      return small ? VStack({ ...row, align: "leading" }, label, time) : HStack(row, label, time);
    }));
}
function body(ctx, rows, view, rowHeight, small = false) {
  if (!rows.length) {
    const ready = current(ctx);
    const title = !ready || ctx.state.active ? "Today" : "Start a goal";
    const hint = !ready ? (ctx.loadError ? "Update in Claude" : "Your deadlines") :
      ctx.state.active ? "No deadlines shown" : "No active commitments";
    return VStack({ ...fill, align: "leading", spacing: 5 },
      Text(title, { ...one, font: small ? 17 : 20, weight: "semibold", design: "serif", minScale: .8 }),
      Text(hint, { font: 13, lineLimit: 2, maxWidth: "infinity", frameAlign: "leading" }));
  }
  if (!view) return agenda(ctx, rows, rowHeight, small);
  if (view === 1) return VStack({ ...fill, align: "leading", spacing: 6 },
    Text("Focus", { font: 13, weight: "medium" }),
    Text(rows[0].title, { ...secret, maxWidth: "infinity", frameAlign: "leading", lineLimit: 2, font: 20, design: "serif", weight: "semibold", accentable: true }),
    Text(when(ctx, rows[0].deadline), { ...one, ...secret, font: 17, monospacedDigit: true }));
  const late = rows.filter(r => r.deadline <= ctx.now).length;
  const count = (n, caption) => HStack({ height: 38, spacing: 8 },
    Text(String(n), { ...secret, font: 28, design: "serif", monospacedDigit: true, width: 46, lineLimit: 1, minScale: .8, accentable: true }),
    Text(caption, { ...one, font: 15 }));
  return VStack({ ...fill, align: "leading", spacing: 3 },
    Text(ctx.state.more ? "First 40 today" : "Progress", { ...one, font: 13, weight: "medium" }),
    count(rows.length - late, "Upcoming"), count(late, "Past due"));
}
function home(ctx, wide) {
  const small = ctx.family === "small", medium = ctx.family === "medium", xl = ctx.family === "extraLarge";
  const view = small ? 0 : ctx.state.view[ctx.family] || 0;
  const color = view === 2 ? ink : paper, bg = view === 2 ? paper : ink;
  const root = { ...fill, spacing: 0, color, tint: color, containerBackground: { linear: [bg, bg] }, padding: { horizontal: 4 } };
  const rows = current(ctx) ? ctx.state.rows : [];
  const mark = VStack({ width: small ? 42 : 90, height: small ? 32 : 36 },
    age(ctx) || (view === 2 ? board() : rook(color, small ? 23 : 36)));
  const change = next(view, !rows.length);
  if (small) return VStack(root, HStack({ height: 32, spacing: 4 }, mark, refresh(ctx, 76)),
    body(ctx, rows, 0, 32, true));
  if (medium) return HStack({ ...root, spacing: 8 },
    body(ctx, rows, view, 32), VStack({ width: 90, spacing: 9 }, change, mark, refresh(ctx, 90)));
  const controls = HStack({ spacing: 8, height: 44 }, mark, Spacer({ minLength: 0 }), change, refresh(ctx, 76));
  // Reserve the count line before the first load so the controls never shift.
  const hero = Text(rows.length ? rows.length + (ctx.state.more ? "+" : "") + " due today" : "",
    { ...one, ...secret, height: 34, hidden: !rows.length, design: "serif", font: 28, weight: "semibold", accentable: true });
  if (wide) return HStack({ ...root, spacing: 32 },
    VStack({ width: 335, spacing: 16 }, controls, hero, rook(color, 120)), body(ctx, rows, view, 40));
  const heading = VStack({ height: 96, spacing: 8 }, controls, hero);
  const extra = xl ? HStack({ height: 40, spacing: 8 }, rows.length ?
    Text(when(ctx, rows[0].deadline), { ...one, ...secret, font: 17, weight: "medium" }) : rook(color, 30)) : null;
  return VStack({ ...root, spacing: 8, padding: 4 }, heading, extra, body(ctx, rows, view, xl ? 33 : 36));
}
function lock(ctx, size) {
  const valid = current(ctx), rows = valid ? ctx.state.rows : [];
  const n = rows.length + (ctx.state.more ? "+" : ""), due = n + " due";
  const status = valid ? due : "Update in Claude", time = rows.length ? when(ctx, rows[0].deadline) : "";
  const style = { ...one, ...secret, font: 15 };
  if (size === "inline") return Text((time ? due + " · " + time : status).slice(0,24), { ...one, ...secret });
  if (size === "circular") return VStack({ spacing: 0 }, Icon("castle-turret", { font: 15 }),
    Text(valid ? n : "?", { ...secret, font: 17, weight: "semibold", lineLimit: 1, minScale: .8 }),
    Text("due", { font: 13 }));
  return VStack({ spacing: 0, align: "leading" }, Text(status, { ...style, weight: "semibold" }),
    rows.length ? Text(rows[0].title, style) : null, time ? Text(time, style) : null);
}
