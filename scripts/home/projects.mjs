// The home page cards, in stack order. After editing, run: node scripts/build-home.mjs
// `shot` sits inside the card; `out` breaks out of it; `back` hides behind it.
// Scenes are drawn on a 368 by 300 canvas and scaled to the card.
const tick = '<svg viewBox="0 0 18 18"><path d="m3.500 9.500 3.600 3.600 7.400-8"/></svg>';
const face = (c, i, n, s, end) => `<div class="li"><i class="av" style="--c:${c}"><span class="t">${i}</span></i><p><b>${n}</b><small>${s}</small></p>${end}</div>`;
const pill = (k, s) => `<span class="pill ${k}"><span class="t">${s}</span></span>`;
const img = (n, c, w, h) => `<img class="${c}" src="/assets/cards/${n}" alt="" width="${w}" height="${h}" draggable="false">`;
const live = "/work/";

const markdown = `<div class="panel md"><h4>Apply markdown</h4><svg class="close" viewBox="0 0 20 20"><path d="m5 5 10 10M15 5 5 15"/></svg>
<div class="f6"><label class="w4">Reason for Markdown<span><i class="t">6 - Damaged</i><svg viewBox="0 0 20 20"><path d="m6 8 4 4 4-4"/></svg></span></label><label class="w2">Qty (of 6)<span><i class="t">1</i></span></label><label class="w2">Percent off<span class="pct"><i class="t">${[..."20"].map((k) => `<i class="key">${k}</i>`).join("")}</i><i class="t unit-pc">%</i><i class="ring"></i></span></label><label class="w2">Dollars off<span class="off"><i class="t roll"><i class="to">$10.00</i><i class="from t">$0.00</i></i></span></label><label class="w2">New price<span class="now"><i class="t roll"><i class="to">$40.00</i><i class="from t">$50.00</i></i></span></label></div>
<div class="two"><span class="b o"><span class="t">Cancel</span></span><span class="b f"><span class="t">Apply</span></span></div></div>`;
const line = (pic, sku, name, price, sub) => `<div class="li"><i class="ph">${pic}</i><p><small>SKU #${sku}</small>${name}</p><p class="cost">${price} each${sub}</p><i class="more"></i></div>`;
const roll = (to, from) => `<i class="roll"><i class="to">${to}</i><i class="from">${from}</i></i>`;
const menu = '<div class="panel menu"><p class="pick"><span class="t">Apply markdown</span></p><p><span class="t">Remove item</span></p></div>';
const waiting = `<div class="panel wait"><h4>Not started</h4>${face("#c2543d", "CN", "Caleb Nguyen", "Hasn’t opened it", "")}${face("#8a5fb0", "DF", "Diego Fuentes", "Hasn’t opened it", "")}</div>`;
// Assignments: the reports from each product, and the one list they become
const glyph = {
  math: '<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M8.500 7.500h7M8.600 12h.01M12 12h.01M15.400 12h.01M8.600 16.500h.01M12 16.500h.01M15.400 16.500h.01"/>',
  read: '<path d="M12 6.500C10 4.800 7 4.300 3.500 4.500v13.500c3.500-.2 6.500.3 8.500 2 2-1.700 5-2.200 8.500-2V4.500C17 4.300 14 4.800 12 6.500Zm0 0V20"/>',
  less: '<rect x="3" y="4" width="18" height="12.500" rx="2"/><path d="M8.500 20.500h7M12 16.500v4M10.300 7.800v5l4-2.500Z"/>' };
const tile = (k) => `<i class="tile ${k}"><svg viewBox="0 0 24 24">${glyph[k]}</svg></i>`;
const job = (k, name, sub, open) => `<div class="job${open ? " open" : ""}">${tile(k)}<p><b>${name}</b><small>${sub}</small></p><svg class="chev" viewBox="0 0 20 20"><path d="m5 7.500 5 5 5-5"/></svg></div>`;
const kid = (name, c, status, score) => `<p class="kid ${c}"><b>${name}</b><span>${status}</span><span>${score}</span></p>`;
const report = (k, name, sub, rows) => `<div class="panel rep rep-${k}"><header>${tile(k)}<p><b>${name}</b><small>${sub}</small></p></header>${rows.map(([n, v, me]) => `<p class="${me ? "me" : ""}"><span>${n}</span><span>${v}</span></p>`).join("")}</div>`;
const reports = report("read", "The Long Winter", "Reading", [["Caleb Nguyen", "32 / 32"], ["Diego Fuentes", "24 / 32"], ["Elena Voss", "19 / 32", 1], ["Fatima Khan", "32 / 32"], ["Gabriel Ortiz", "28 / 32"]]) + report("less", "Equivalent Fractions", "Lesson", [["Gabriel O.", "Done"], ["Elena V.", "Joined", 1], ["Caleb N.", "Done"], ["Fatima K.", "Done"], ["Diego F.", "Joined"]]) + report("math", "Fractions Practice", "Math", [["Fuentes, Diego", "—"], ["Khan, Fatima", "5 / 12"], ["Nguyen, Caleb", "—"], ["Ortiz, Gabriel", "7 / 12"], ["Voss, Elena", "3 / 12", 1]]);
// Job Refresh: a short form, and a page-a-day counter that hangs off the side of the card
const field = (cls, to, from) => `<i class="fld ${cls}">${from ? roll(to, from) : to}<i class="ring"></i></i>`;
// The employer's side. It asks first, then opens into the form
const employer = `<div class="panel emp"><header><span class="t">Employer view</span></header><div class="ask"><p><i class="info">i</i>This job is eligible for a refresh.</p><span class="b"><span class="t">Refresh this job</span></span></div><div class="form"><label>Hourly pay<span class="duo">${field("f-lo", "$18.00", "$16.00")}<em>to</em>${field("f-hi", "$20.00", "$18.00")}</span></label><label>What’s new?${field("f-new", `<i class="ghost">Training, benefits, hours</i><span>${[..."Paid training"].map((k) => `<i class="key">${k}</i>`).join("")}</span>`)}</label><span class="b f"><span class="t">Refresh job</span></span></div></div>`;
const strip = (list) => `<span class="strip">${list.map((n) => `<i>${n}</i>`).join("")}</span>`;
// An odometer: ones and tens turn separately, the words around them stay put
const dayCount = `<span class="num"><span class="wheel tens">${strip(["", 1, 2, 3, 4])}</span><span class="wheel ones">${strip(Array.from({ length: 41 }, (_, i) => (i + 1) % 10))}</span><b class="last">41</b></span>`;
const stalePost = `<div class="panel mini"><b>Customer Service Representative</b><p>Remote</p><p class="d">Posted 41 days ago</p></div>`;
const claim = `<div class="panel claim"><h4>Your first claim</h4><p class="kv"><span>Item not as described</span><b>$24.98</b></p><p class="kv"><span>Amazon pays</span><b>$24.98</b></p><p class="kv sum"><span>You pay</span><b>$0</b></p></div>`;
const trouble = `<div class="panel trouble"><div><p><b>Marisol Vega</b><small>Delivery, 2 to 4</small></p>${pill("red", "Delivery failed")}</div><div><p><b>Grace Adeyemi</b><small>Shipping today</small></p>${pill("red", "Card declined")}</div></div>`;

// Seller Central, from the 2017 screens. Three alarms, then the same three spots rewritten as help. `data-k` parts are moved by acts.js
const azIcon = { warn: '<path d="M16 5 29 27H3Z" fill="currentColor"/><path d="M16 13v6M16 23v.1" stroke="var(--on)" stroke-width="3"/>', help: '<path d="M6 7.500h20v14H15l-5 4.500v-4.500H6Z"/><path d="M11 12.700h10M11 16.500h6"/>', paid: '<path d="m7.500 17 6 6 11.500-13"/>', next: '<path d="M8 5.500h16v21H8Z"/><path d="M12 11.500h8M12 16h8M12 20.500h5"/>' };
const azAlarm = ([b, s], n, k) => `<div class="az-al${k === "g" ? " az-old" : ""}" data-k="${k}${n}" style="top:${72 + 82 * n}px"><svg viewBox="0 0 32 32">${azIcon.warn}</svg><p><b>${b}</b><span>${s}</span></p></div>`;
const azMsg = ([icon, b, s], n) => `<div class="az-msg ${icon}" style="top:${72 + 82 * n}px"><svg class="ln" viewBox="0 0 336 74"><rect data-k="l${n}" x=".5" y=".5" width="335" height="73" rx="6" pathLength="1"/></svg><i data-k="i${n}"><svg viewBox="0 0 32 32">${azIcon[icon]}</svg></i><p data-k="t${n}"><b>${b}</b><span>${s}</span></p></div>`;
const AZ_OLD = [["New claim!", "Order 111-1111111"], ["Product removed", "See policy for details"], ["Account at risk", "Defect rate too high"]];
const AZ_NEW = [["help", "A customer needs your help", "The bulb isn’t the color they expected."], ["paid", "We took care of it this time", "First claim, so Amazon paid the $24.98."], ["next", "Here’s what to do next time", "Reply to messages within 24 hours."]];
const claims = `<div class="az"><header><p><img src="/assets/cards/amazon.png" alt="" width="60" height="18" draggable="false">seller central</p><b>Performance</b></header>${AZ_OLD.map((a, n) => azAlarm(a, n, "g")).join("")}${AZ_NEW.map(azMsg).join("")}<canvas class="sand" data-k="sand" width="1104" height="966"></canvas></div>`;
const alarms = AZ_OLD.map((a, n) => azAlarm(a, n, "x")).join("") + '<i class="cur"></i>';

// Green Loom. In front, one product and one button. Behind it, everything that button sets off.
// The button and the status line below the product are the same bar, so the shopper's side changes in one place
const gmTick = '<svg viewBox="0 0 16 16"><path d="m3.500 8.500 3 3 6-6.500" pathLength="1"/></svg>';
const gmSay = (list, c) => list.map((s, n) => `<span class="${c}" data-g="${c}${n}"><span class="t">${s}</span></span>`).join("");
const shopPage = `<div class="gm"><img class="gm-pic" src="/assets/cards/midnight.webp" alt="" width="368" height="186" draggable="false"><span class="gm-stock"><span class="t">In stock</span></span><i class="gm-bag"><svg viewBox="0 0 24 24"><path d="M5 8.500h14l1 12H4zM8.500 11V7a3.500 3.500 0 0 1 7 0v4"/></svg><b data-g="count"><span class="t">1</span></b></i>
<div class="gm-info"><p><b>Midnight Berry</b><b>$24</b></p><small>Hemp gummies · 10 pieces</small><div class="gm-bar" data-g="bar">${gmSay(["Add to cart", "Place order", "Order placed", "Ready for pickup", `${gmTick}Picked up`], "say").replace(`<span class="t">${gmTick}Picked up</span>`, `${gmTick}<span class="t">Picked up</span>`)}</div></div></div>`;
const gmRow = ([name, to, from], n) => `<div class="gm-row"><i data-g="dot${n}">${gmTick}</i><span>${name}</span><b>${roll(to, from)}</b></div>`;
const backRoom = `<div class="panel gm-back"><header><img src="/assets/cards/gl.svg" alt="" width="18" height="18" draggable="false"><b>Order #1045</b><span>Store pickup</span></header>${[["Packing", "Packed", "To do"], ["ID and age", "Checked", "At pickup"], ["Payment", "$24 paid", "$24 due"]].map(gmRow).join("")}<div class="gm-go" data-g="go">${gmSay(["Mark as packed", "Check ID", "Take $24", "Hand over"], "do")}</div></div>`;

// Shapes. Every colour, radius, shadow and rim below is Shapes UI 1.3 in its Lucent language.
const sxPlay = '<svg viewBox="0 0 20 20"><path class="go" d="M6.500 4.600v10.800a.9.9 0 0 0 1.360.77l8.600-5.400a.9.9 0 0 0 0-1.540l-8.600-5.400A.9.9 0 0 0 6.500 4.600z"/><path class="stop" d="M5.500 4.500h3v11h-3zM11.500 4.500h3v11h-3z"/></svg>';
const sxSkip = (f) => `<svg viewBox="0 0 20 20"${f ? ' style="scale:-1 1"' : ""}><path d="M3.500 5.200v9.600a.8.8 0 0 0 1.200.7l7.200-4.800a.8.8 0 0 0 0-1.400L4.700 4.500a.8.8 0 0 0-1.200.7zM13.500 4.500H16v11h-2.500z"/></svg>`;
const sxTick = '<svg viewBox="0 0 16 16"><path pathLength="1" d="m3.600 8.400 3 3 5.900-6.500"/></svg>';
const sxFace = (t, c) => `<span class="sx-av" style="--c:${c}"><b>${t}</b></span>`;
const sxBar = (p, n = "") => `<span class="sx-bar" style="--p:${p}"><i data-s="${n}fill"></i><b data-s="${n}knob"></b></span>`;
const sxTask = (n) => `<div class="sx-t sx-g task" data-s="${n}"><span class="sx-ck"><i data-s="${n}Tick">${sxTick}</i></span><p>Draw the box<small>Priya Sethi</small></p>${sxFace("PS", "#ffb4a6")}</div>`;
const sxSwitch = (n) => `<div class="sx-t sw" data-s="${n}Sw"><span class="sx-sw"><i data-s="${n}Dot"></i></span><small data-s="${n}Ten">10:00 PM</small></div>`;
const sxLight = (n) => `<div class="sx-t sx-g lamp" data-s="${n}Li"><b>Brightness</b>${sxBar(.24, n)}</div>`;
const sxObj = `<div class="sx-obj" data-s="obj"><header><svg viewBox="0 0 24 24"><path d="M12 2.800 20 7.400v9.200l-8 4.600-8-4.600V7.400zM4.200 7.500 12 12l7.800-4.500M12 12v9"/></svg><b>Song</b></header>${[["song", "Title", "Slack Water"], ["artist", "Name", "Maren Østby"], ["album", "Title", "Low Tide Choir"], ["song", "Duration", "3:42"]].map(([a, b, v], i) => `<p data-s="row${i}"><span>${a}.<b>${b}</b></span><em>${v}</em></p>`).join("")}</div>`;
// One slow gradient runs under the whole grid; the components sit straight on it
const sxMesh = `<div class="sx-mesh" data-s="mesh"><i></i><i></i><i></i><i></i><i></i></div>`;
const sxGrid = `<div class="sx-grid" data-s="grid">${sxMesh}<div class="sx-t sx-g pl" data-s="tPl"><div class="cover"></div><p><span>Slack Water<small>Maren Østby</small></span><i class="sx-go">${sxPlay}</i></p>${sxBar(.38)}</div><div class="sx-t pb" data-s="tPb">Publish</div><div class="sx-t avs" data-s="tAv">${sxFace("MO", "#ffd23f")}${sxFace("JB", "#8fe0bd")}${sxFace("PS", "#ffb4a6")}${sxFace("+4", "#12121cb8")}</div>${sxTask("task")}<div class="sx-t sx-g sg" data-s="tSg"><b>Lucent</b><span>Tactile</span><span>Graphic</span></div>${sxSwitch("g")}${sxLight("g")}<div class="sx-t bits" data-s="tCk"><i class="ck">${sxTick}</i><i class="sx-g rd"><b></b></i><i class="sx-g"><svg viewBox="0 0 20 20"><path d="M10 16.300S3.300 12.500 3.300 7.800A3.600 3.600 0 0 1 10 6a3.600 3.600 0 0 1 6.700 1.800c0 4.700-6.700 8.500-6.700 8.500z"/></svg></i><i class="ad"><svg viewBox="0 0 20 20"><path d="M10 4.500v11M4.500 10h11"/></svg></i></div></div>`;
// The same playlist twice, once in grey and once for real, so one sweep can turn the first into the second
const sxList = (n) => `<div class="sx-pl ${n}" data-s="${n}"><div class="cov" data-s="${n}Cov"></div><h6 data-s="${n}H">Last night</h6>${[["fernwork", "Allotment Rain", "Juno Okafor"], ["song-s", "Slack Water", "Maren Østby"], ["night-ferry", "Cabin Light", "Sunday Fathoms"]].map(([c, t, a], i) => `<div class="r${i === 1 ? " on" : ""}" data-s="${n}R${i}"><i${n === "real" ? ` style="background-image:url(/assets/cards/${c}.webp)"` : ""}></i><p><span>${t}</span><small>${a}</small></p></div>`).join("")}</div>`;
const sxSay = (n, words) => `<p class="sx-say s-${n}">${words.map((w, i) => (w === "/" ? "<br>" : `<span data-s="${n}w${i}">${w}</span>`)).join(" ")}</p>`;
const sxStage = `<div class="sx"><div class="paper" data-s="paper"></div>${sxSay("a", ["Play", "that song", "/", "from", "last night."])}${sxList("wire")}${sxList("real")}<div class="beam" data-s="beam"></div><div class="art" data-s="art"><i data-s="pic"></i></div><div class="deck sx-g" data-s="deck"><p><span>Slack Water<small>Maren Østby</small></span></p><i class="k1">${sxSkip(1)}</i><i class="k2">${sxSkip()}</i>${sxBar(.38, "deck")}<div class="tm"><span>1:24</span><span>−2:18</span></div></div><div class="chip" data-s="chip"><i data-s="chipBg"></i><b data-s="chipW">Play</b><span data-s="chipI">${sxPlay}</span></div>${sxSay("b", ["Ask", "Priya", "to", "/", "draw the box."])}${sxSay("c", ["Dim", "the lights", "/", "at ten."])}${sxGrid}</div>`;
const sxOut = `${sxObj}<div class="sx-pop" data-s="popT">${sxTask("p")}</div><div class="sx-pop" data-s="popL">${sxSwitch("p")}${sxLight("p")}</div>`;
// Off the shelf. Six ideas stand on two shelves; one comes down and becomes a sketch, a prototype, code and a product.
// The sketch, the prototype and the product share one set of positions, so each tap keeps the drawing and changes what it's made of
const UM_VASE = "M75 70C75 104 70 122 52 134C40 141 32 144 32 156C32 186 46 212 58 228C66 234 98 234 106 228C118 210 128 184 128 156C128 144 120 141 108 134C90 122 86 104 86 70Z";
const UM_IDEAS = ["Find it in the aisle", "Match paint from a photo", "How much mulch?", "Plan my deck", "Fix a leaky faucet", "Text me when it’s ready"];
const umNote = (n) => `<div class="um-note n${n}"><span>${UM_IDEAS[n]}</span></div>`;
const umTeam = '<span class="um-team"><i></i><i></i></span>';
const umApp = (k = "") => `<div class="um-app"><div class="um-pic" data-u="${k}pic"><img src="/assets/cards/vase.webp" alt="" width="164" height="328" draggable="false"><i class="um-dot" data-u="${k}dot"></i></div><b class="um-bar"><span class="t">Match a color</span></b><div class="um-sheet" data-u="${k}sheet"><p><i></i><span><b>Honey Jar</b>Interior paint</span></p><span class="b"><span class="t">Mix this color</span></span></div></div>`;
const umLine = (d, n) => `<path data-u="sk${n}" pathLength="1" d="${d}"/>`;
const umSketch = `<div class="um-paper" data-u="paper"><div class="um-half" data-u="half"></div><div class="um-half low" data-u="low"><i data-u="shade"></i></div><p data-u="idea">${UM_IDEAS[1]}</p><p class="small" data-u="title">Match a color</p><svg viewBox="0 0 164 328">${["M50 216C40 200 32 180 32 156C32 144 40 141 52 134C70 122 75 104 75 70L86 70C86 104 90 122 108 134C120 141 128 144 128 156C128 182 122 201 113 216", "M11 217C50 214 110 219 153 216", "M15 231C28 229 42 231 55 230C56 244 54 257 55 270C42 271 28 269 15 271C14 257 16 244 15 231ZM16 243 27 231M15 257 42 231M18 269 54 235M33 270 55 249", "M68 243C80 239 92 246 122 242M68 259C80 256 90 261 108 258", "M13 283C55 280 110 284 151 282C153 293 150 304 151 314C110 317 55 313 13 315C12 304 14 293 13 283ZM52 299C64 293 76 304 88 298C96 294 104 302 112 298"].map(umLine).join("")}</svg></div>`;
const umProto = `<div class="um-proto" data-u="proto"><b class="um-bar"><span class="t">Match a color</span></b><svg viewBox="0 0 164 328"><path d="${UM_VASE}"/></svg><div class="um-sheet"><p><i></i><span><b></b><em></em></span></p><span class="b"></span></div></div>`;
const umCode = `<div class="um-code" data-u="code"><b>${["match.js"]}</b><pre>${["<i>onTap</i>((spot) => {", "  <u>const</u> color =", "    photo.<i>at</i>(spot);", "", "  <u>const</u> paint =", "    <i>nearest</i>(color);", "", "  sheet.<i>show</i>(paint);", "});"].map((l) => `<span>${l || " "}</span>`).join("")}</pre></div>`;
const umCur = (k, name) => `<i class="cur um-cur ${k}" data-u="${k}">${k === "mentor" ? img("cap.svg", "", 28, 16) : ""}<b><span class="t">${name}</span></b></i>`;
const umShelf = `<div class="um"><div class="um-board"></div><div class="um-board b2"></div>${UM_IDEAS.map((_, n) => `<div class="um-slot s${n}" data-u="slot${n}">${n === 1 ? `<div data-u="src">${umNote(n)}</div><div class="um-fin" data-u="fin">${umApp("f")}</div>` : umNote(n)}<i class="um-dust" data-u="dust${n}"></i><div data-u="team${n}">${umTeam}</div></div>`).join("")}</div>`;
const umOut = `<div class="um-puff">${Array.from({ length: 34 }, (_, n) => `<i data-u="mote${n}"></i>`).join("")}</div><div class="um-big" data-u="big">${umSketch}${umProto}${umCode}<div class="um-real" data-u="real">${umApp()}</div></div>${umCur("mentor", "Mentor")}${umCur("intern", "Intern")}${umCur("buyer", "Customer")}`;
export const PROJECTS = [
  { id: "home-depot", brand: "The Home Depot", title: "Order Up", role: "Staff UX Designer", tint: "#ff8f52", chip: "#c73e00", ink: "#b83a00",
    hook: "I helped change who could approve a markdown and designed a new three‑step workflow that reached 2,300 stores.", read: live + "order-up/",
    back: img("hat.svg", "hat", 150, 69),
    shot: `<div class="order"><h5>Order 2047<span class="total">Total ${roll("$430.00", "$440.00")}</span></h5>${line(img("hue.webp", "", 38, 54), "1001534130", "<b>Philips</b> Hue Smart Wireless Light Bulb", "<b>$50.00</b>", `<small class="qty">Qty ${roll("5", "6")}</small>`)}<div class="note">${line(img("hue.webp", "", 38, 54), "1001534130", "<b>Philips</b> Hue Smart Wireless Light Bulb", "<s>$50.00</s> <b>$40.00</b>", "<em>$10.00 discount <br>(Damaged)</em>")}</div><div class="after">${line(img("speaker.webp", "", 21, 54), "302570861", "<b>iLive</b> Portable Wireless Speaker", "<b>$30.00</b>", "<small>Qty 1</small>")}${line(img("ring.webp", "", 27, 54), "1002584379", "<b>Ring</b> Wireless Video Doorbell 2", "<b>$100.00</b>", "<small>Qty 1</small>")}${line(img("led.webp", "", 38, 41), "1004202519", "<b>EcoSmart</b> Soft White LED Light Bulb", "<b>$10.00</b>", "<small>Qty 1</small>")}</div></div>`,
    out: menu + markdown + '<i class="cur"></i>',
    slides: [
      { h: "Six bulbs. <br>One is damaged.", p: "The customer still wants all six.", v: `<div class="six">${Array(6).fill(img("led.webp", "", 140, 150)).join("")}</div>` },
      { h: "Fixing one price took seven steps.", v: `<ol class="seven">${["Print the order", "Cancel it", "Switch apps", "Scan the receipt", "Build it all again", "Take $10 off", "Finish the sale"].map((s) => `<li>${s}</li>`).join("")}</ol>` },
      { h: "Now it takes three.", p: "Pick the item. Say what it’s worth. Apply.", v: markdown },
      { h: "2,300 stores.", p: "It started as a 90-day pilot in 50 of them.", big: 1 }] },
  { id: "renaissance", brand: "Renaissance", title: "Assignments", role: "Senior UX Designer", tint: "#41bfb2", chip: "#0f6f69", ink: "#0f6f69",
    hook: "I connected assignments from three classroom products and put the students who need help first.", read: live + "assignments/",
    back: "",
    shot: `<div class="asg"><h5>Assignments</h5>${job("math", "Fractions Practice", "11 complete, 3 in progress, 2 not started", 1)}<div class="kids">${kid("Caleb Nguyen", "late", "Not started", "—")}${kid("Diego Fuentes", "late", "Not started", "—")}<div class="rest">${kid("Elena Voss", "", "In progress", "3 / 12")}${kid("Fatima Khan", "", "In progress", "5 / 12")}${kid("Gabriel Ortiz", "", "In progress", "7 / 12")}</div></div><div class="later">${job("read", "The Long Winter", "Reading")}${job("less", "Equivalent Fractions", "Lesson")}</div></div>`,
    // Three products, three ways to write the same student's name, three orders
    out: reports + waiting.replaceAll("<small>Hasn’t opened it</small>", "") + '<i class="cur"></i>',
    slides: [
      { h: "Who hasn’t started?", p: "To find out, teachers opened a report in each product.", v: `<div class="trio">${reports}</div>` },
      { h: "I backed the wrong design.", p: "My student dashboard made struggling learners easy to spot. But teachers plan their day by assignment, so we chose that.", big: 1 },
      { h: "Now the students who need help come first.", v: waiting },
      { h: "One view. <br>Three products.", p: "I worked with five engineers and the owners of three APIs to make it real.", big: 1 }] },
  { id: "indeed", brand: "Indeed", title: "Job Refresh", role: "Senior UX Designer", tint: "#7fa4ea", chip: "#003a9b", ink: "#003a9b",
    hook: "I noticed employers copying old job posts, then secured funding for a way to refresh the original instead.", read: live + "job-refresh/",
    back: "",
    shot: `<div class="post"><header><img src="/assets/cards/indeed.svg" alt="Indeed" width="1486" height="400"><span class="find"><svg viewBox="0 0 20 20"><circle cx="9" cy="9" r="5.500"/><path d="m13.200 13.200 4 4"/></svg><span class="t">customer service</span></span></header>
<div class="old"><b class="role">Customer Service Representative</b><p class="where">Remote</p><p class="chips"><i class="pay">${roll("$18 to $20 an hour", "$16 to $18 an hour")}</i><i>Full-time</i><i class="new">Paid training</i></p></div>
<p class="when"><span class="zero">Posted today</span><span class="then">Posted ${dayCount}<span>day<i class="s">s</i> ago</span></span><span class="now">Updated today</span></p>
<div class="old go"><span class="b"><span class="t">Apply now</span></span><i class="save"><svg viewBox="0 0 20 20"><path d="M5.500 3.500h9v13L10 13l-4.500 3.500z"/></svg></i></div><div class="old about"><b>Full job description</b><p>Help customers by phone, chat and email. Answer questions, solve problems and keep a clear record of each call.</p></div></div>`,
    out: employer + '<i class="cur"></i>',
    slides: [
      { h: "Day 41.", p: "The job is still open. The post looks old.", v: stalePost },
      { h: "So employers copied it.", p: "Now one opening had two posts, and another team was trying to find and merge the copies.", big: 1 },
      { h: "Refresh the original instead.", p: "But only with something new, so a fresh date means something to job seekers.", v: employer },
      { h: "Six months free. <br>Then part of Sponsored Jobs.", p: "Employers told us it saved them from posting all over again.", big: 1 }] },
  { id: "mentoring", brand: "The Home Depot", title: "UX MEOW", role: "Staff UX Designer", tint: "#ff8f52", chip: "#c73e00", ink: "#b83a00",
    hook: "I co‑founded a mentoring program where new leaders took ideas off the shelf. It grew from 6 teams to 16.", read: "/work/practice/",
    back: img("hat.svg", "hat", 150, 69),
    shot: umShelf,
    out: umOut,
    slides: [
      { h: "Good ideas. <br>No time.", p: "They sat on a shelf, waiting for someone to pick them up.", v: `<div class="um-row">${[0, 1, 2].map(umNote).join("")}</div>` },
      { h: "“Show me where you got stuck.”", p: "We taught mentors to ask about the work itself, not just “Any questions?”", big: 1 },
      { h: "An idea, all the way to a customer.", p: "Each team could take theirs from a sketch to working code, then try it with real people.", v: `<div class="um-show">${umApp("v")}</div>` },
      { h: "6 teams <br>became 16.", p: "Three people moved into full‑time UX roles. Former mentors kept it running after I left.", big: 1 }] },
  { id: "amazon", brand: "Amazon", title: "A-to-z claims", role: "UX Designer II", tint: "#ffb648", chip: "#232f3e", ink: "#8f5200",
    hook: "I reviewed 250 support contacts and proposed a policy that settles small first claims faster.", read: live + "first-claim/",
    back: "",
    shot: claims,
    out: alarms,
    slides: [
      { h: "“A punch in the face from Amazon.”", p: "How sellers described their first claim.", v: img("box.webp", "prop", 380, 303) },
      { h: "$300 to appeal.", p: "Investigating one could cost Amazon $70 to $300, even when the claim itself was small.", big: 1 },
      { h: "So I proposed that Amazon pay.", p: "A seller’s first eligible claim, under $50.", v: claim },
      { h: "Fewer calls for help.", p: "A-to-z support calls had fallen at the 60-day U.S. follow-up.", big: 1 }] },
  { id: "green-loom", brand: "Green Loom", title: "Retail platform", role: "Co-founder", tint: "#5fc487", chip: "#1c6b41", ink: "#1c6b41",
    hook: "I co‑founded a retail platform that runs both the storefront and the back room on one product record.", read: live + "green-loom/",
    back: "",
    shot: shopPage,
    out: backRoom + '<i class="cur"></i>',
    slides: [
      { h: "We came for a storefront.", p: "We stayed for the back room.", v: backRoom },
      { h: "One record, from lab to checkout.", p: "The work changes hands. The product record travels with it.", big: 1 },
      { h: "Trouble goes to the top.", v: trouble },
      { h: "Five stores run on it.", p: "Online, at the counter and at a kiosk.", big: 1 }] },
  { id: "shapes", brand: "Shapes", title: "Design language", role: "Creator", tint: "#a98bff", chip: "#5a35c9", ink: "#5a35c9",
    hook: "I built a design system that starts with language. It defines what a thing is before it decides how it looks.", read: live + "shapes/",
    back: '<div class="sx-glow" data-s="glow"></div>',
    shot: sxStage,
    out: sxOut,
    slides: [
      { h: "It starts with meaning.", p: "The product has a language before it has an interface.", v: sxObj },
      { h: "Most UI kits are a dictionary.", p: "Shapes adds the grammar, the semantics and the definitions.", big: 1 },
      { h: "Familiar parts, one language.", v: `<div class="sx-frame">${sxGrid}</div>` },
      { h: "Still an experiment.", p: "It works. Next, it needs real users and a real team.", big: 1 }] },
  { id: "lab-reader", only: "grid", brand: "Green Loom", title: "AI lab report reader", role: "Co-founder", tint: "#5fc487", chip: "#1c6b41", ink: "#1c6b41",
    hook: "I’m redesigning an AI reader that quotes the lab report and says when it isn’t sure.", read: live + "lab-reader/", back: "", out: `<div class="panel unit"><small>Per serving, not per package</small><b>5.0 mg THC</b></div>`,
    shot: `<div class="ui full"><h5>Lab report, page 1</h5><p class="mk">Batch ID: MB-024</p><p>Client: Fern &amp; Ash</p><p class="mk">Reported: 11/04/2026</p><p>Sample: Fruit chews, 10 ct</p><p class="mk v">Δ9-THC 5.0 mg/serving</p><p>CBD 12.1 mg/serving</p></div>` },
  { id: "snap", only: "grid", brand: "Snap! Mobile", title: "SnapBot", role: "Senior Product Designer", tint: "#7a8cff", chip: "#3a3f8f", ink: "#3a3f8f",
    hook: "I designed a way for students without smartphones to fundraise by text message.", read: live + "earlier/", back: "", out: "", bare: 1, shot: img("snap.webp", "phone", 368, 692) },
  { id: "att", only: "grid", brand: "AT&amp;T", title: "Search filters", role: "Senior UX Designer", tint: "#4fb6ee", chip: "#00618f", ink: "#00618f",
    hook: "One word returned 1,262 answers. I redesigned the filters and raised their use 18%.", read: live + "earlier/", back: "", out: "", bare: 1, shot: img("att.webp", "att", 480, 371) },
];
