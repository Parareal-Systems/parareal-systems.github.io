const q = (s) => document.querySelector(s),
  id = (s) => document.getElementById(s),
  world = id("world"),
  room = id("room"),
  side = q("#loft aside");
function face(x, y, z, w, h, color, rot = "") {
  const f = document.createElement("div");
  f.className = "face";
  f.style.cssText =
    "width:" +
    w +
    "px;height:" +
    h +
    "px;background:" +
    color +
    ";transform:translate3d(" +
    x +
    "px," +
    y +
    "px," +
    z +
    "px) " +
    rot;
  world.append(f);
  return f;
}
function box(x, y, z, w, d, h, c) {
  const t = face(x, y, z + h, w, d, c);
  for (const [i, j, k, r, b] of [
    [x, y, w, "", 0.72],
    [x, y + d, w, "", 0.82],
    [x, y, d, "rotateZ(90deg)", 0.64],
    [x + w, y, d, "rotateZ(90deg)", 0.69],
  ]) {
    const f = face(i, j, z + h, k, h, c, r + " rotateX(-90deg)");
    f.style.filter = "brightness(" + b + ")";
  }
  return t;
}
const oak = "#cf8f5f",
  dark = "#413342",
  white = "#f8deaa",
  green = "#34847c";
box(
  0,
  0,
  -22,
  760,
  520,
  22,
  "repeating-linear-gradient(90deg,#d79e6c 0 32px,#ab714c 33px,#e6ac78 35px 67px,#af7654 68px)",
);
box(0, -12, 0, 760, 12, 205, "#577790");
box(760, -12, 0, 12, 532, 205, "#38556a");
box(0, 0, 0, 760, 6, 10, white);
box(754, 0, 0, 6, 520, 10, white);
for (let x of [472, 595]) {
  box(x, 0, 62, 108, 10, 121, white);
  for (let dx of [7, 56])
    for (let z of [69, 122]) box(x + dx, 10, z, 44, 1, 47, "linear-gradient(#a3dffa,#e7ecc9)");
}
box(68, 19, 0, 290, 56, 43, oak);
for (let x of [78, 169, 260]) box(x, 75, 6, 84, 2, 31, dark);
box(91, 6, 65, 240, 10, 130, "#191b28");
const tv = face(97, 17, 189, 228, 118, "#122337", "rotateX(-90deg)");
tv.style.cssText +=
  ";display:grid;place-items:center;color:#99ffe3;letter-spacing:3px;font:14px monospace";
document.addEventListener("DOMContentLoaded", () => {
  if (current < 0)
    tv.style.background = 'black url("' + q("#normal header img").src + '") center/contain no-repeat';
});
const consoleSurface = box(194, 31, 43, 92, 42, 13, "#20263a");
box(198, 73, 49, 39, 1, 2, "#98ffe3");
box(53, 93, 0, 320, 278, 2, "repeating-linear-gradient(45deg,#d97051 0 14px,#e98f64 15px 28px)");
box(66, 106, 2, 294, 252, 1, "#ad5149");
box(83, 295, 3, 261, 82, 23, green);
box(83, 364, 22, 261, 18, 64, green);
for (let x of [98, 175, 252]) {
  box(x, 300, 26, 74, 60, 18, "#6fb2a0");
  box(x, 348, 44, 74, 16, 36, "#54988c");
}
for (let x of [82, 330]) box(x, 295, 23, 15, 83, 38, green);
box(108, 332, 44, 37, 17, 30, "#ffbc55");
box(142, 173, 3, 145, 64, 27, dark);
box(135, 167, 30, 159, 74, 8, oak);
box(162, 184, 38, 40, 29, 5, "#efd590");
box(230, 204, 38, 13, 13, 14, white);
function table(x, y, w, d, h) {
  for (let i of [x + 6, x + w - 14]) for (let j of [y + 6, y + d - 14]) box(i, j, 0, 8, 8, h, dark);
  box(x, y, h, w, d, 9, oak);
}
table(489, 163, 198, 137, 68);
for (let x of [508, 606])
  for (let y of [107, 312]) {
    table(x, y, 55, 49, 34);
    box(x, y === 107 ? y : y + 44, 43, 55, 5, 46, "#395a69");
  }
const boardSurface = box(
  518,
  181,
  77,
  138,
  97,
  4,
  "repeating-conic-gradient(#2f625b 0 25%,#c5bf82 0 50%) 0 0/34px 32px",
);
for (const [x, y, c] of [
  [535, 201, white],
  [566, 222, "#ff6644"],
  [616, 245, white],
  [632, 204, "#f6a241"],
])
  box(x, y, 81, 10, 10, 18, c);
for (let [x, y] of [
  [23, 25],
  [700, 407],
  [389, 25],
]) {
  box(x, y, 0, 38, 38, 42, "#cc6c43");
  box(x + 16, y + 16, 42, 6, 6, 51, oak);
  for (let i = 0; i < 3; i++)
    box(
      x - 12 + i * 7,
      y - 12 + i * 7,
      66 + i * 17,
      62 - i * 14,
      62 - i * 14,
      19,
      ["#306751", "#4c9461", "#88b25e"][i],
    );
}
// The entry faces the viewer from the outside edge of the cutaway.
box(8, 509, 0, 107, 11, 153, "#39556a");
box(16, 506, 0, 91, 17, 144, white);
const door = face(21, 524, 139, 81, 139, "#87452f", "rotateX(-90deg)");
door.style.background =
  "radial-gradient(circle at 85% 56%,#ffe595 0 4px,transparent 5px),linear-gradient(#91c5cd,#5e8c9b) center 14px / 55px 38px no-repeat,linear-gradient(#a8603c,#854729)";
box(21, 456, 0, 81, 48, 2, "#775344");
const lamp = box(0, 2, 196, 758, 4, 6, "#ffd39b");
let angle = -27,
  scale = 1;
const hint = id("hint"),
  restingHint = hint.textContent;
function activate(surface, key, label) {
  surface.id = key;
  surface.className += " interactive";
  surface.tabIndex = 0;
  surface.setAttribute("role", "button");
  surface.setAttribute("aria-label", label);
  surface.onpointerdown = (e) => e.stopPropagation();
  surface.onfocus = surface.onpointerenter = () => (hint.textContent = label);
  surface.onblur = surface.onpointerleave = () => (hint.textContent = restingHint);
  surface.onkeydown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (!e.repeat) surface.click();
    }
  };
}
activate(boardSurface, "boardKey", "Dining table · Open Table Top Assistant");
activate(consoleSurface, "consoleKey", "Console · Show the next image on the TV");
activate(door, "knock", "Front door · Knock to test a sound alert");
function draw() {
  const w = room.clientWidth,
    h = room.clientHeight,
    t = 0.94;
  scale = Math.min(w / 930, (h - 82) / 714);
  world.style.transform =
    "scale3d(" +
    [scale, scale, scale] +
    ") rotateX(" +
    t +
    "rad) rotateZ(" +
    angle +
    "deg) translate3d(-380px,-260px,-83px)";
}
function rotate(x) {
  angle = Math.min(8, Math.max(-55, x));
  draw();
}
let drag;
room.onpointerdown = (e) => {
  if (e.target.closest("button")) return;
  drag = [e.clientX, angle];
  room.setPointerCapture(e.pointerId);
};
room.onpointermove = (e) => {
  if (drag) rotate(drag[1] + (e.clientX - drag[0]) * 0.25);
};
room.onlostpointercapture = () => (drag = null);
id("left").onclick = () => rotate(angle - 12);
id("right").onclick = () => rotate(angle + 12);
id("homeView").onclick = () => rotate(-27);
new ResizeObserver(draw).observe(room);
function shade(open) {
  id("shade").hidden = !open;
  id("pull").hidden = open;
  id("pull").setAttribute("aria-expanded", String(open));
  if (open) id("shade").scrollTop = 0;
}
function swipe(el, dir) {
  let y = null;
  el.onpointerdown = (e) => {
    y = e.clientY;
    el.setPointerCapture(e.pointerId);
  };
  el.onpointercancel = () => (y = null);
  el.onpointerup = (e) => {
    if (y !== null && (e.clientY - y) * dir > 32) shade(dir > 0);
    y = null;
  };
  el.onclick = () => shade(dir > 0);
}
swipe(id("pull"), 1);
swipe(id("fold"), -1);
function clock() {
  const now = new Date();
  q("#phone time").textContent = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  id("date").textContent = now.toLocaleDateString([], {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}
function showPhone() {
  side.hidden = false;
  shade(false);
  clock();
}
setInterval(() => {
  if (!side.hidden) clock();
}, 30000);
id("closeSide").onclick = () => (side.hidden = true);
id("phoneKey").onclick = () => showPhone();
let timer,
  speechDelay,
  count = 0;
for (const x of [0, 380]) {
  const pool = face(
    x,
    1,
    0.4,
    380,
    470,
    "radial-gradient(ellipse at 50% 35%,#fff6b580,transparent 69%)",
  );
  pool.className = "pool";
}
function setLighting(alerting = false) {
  const on = id("light").checked;
  world.setAttribute("data-light", on ? "on" : "off");
  lamp.style.background = on ? (alerting ? "#69ffde" : "#ffe6a0") : "#354052";
  lamp.style.boxShadow = on ? "0 0 36px 12px " + (alerting ? "#69ffdeaa" : "#ffd17f99") : "none";
  room.style.backgroundColor = on ? "#ffbd5a0d" : "#020817b0";
  room.style.boxShadow = on && alerting ? "inset 0 0 90px #34efc780" : "";
}
const lightingKey = "parareal.livingRoom.lights";
function roomLink(hash) {
  const state = id("light").checked ? "on" : "off";
  return "?lights=" + state + hash;
}
function updateRoom() {
  clearTimeout(timer);
  setLighting();
  id("winslowLink").href = roomLink("#winslow");
}
function restoreLighting() {
  let saved;
  try {
    saved = localStorage.getItem(lightingKey);
  } catch {}
  if (saved !== "off" && saved !== "on") {
    if (!initializedLights) saved = new URLSearchParams(location.search).get("lights");
  }
  initializedLights = true;
  if (saved === "on" || saved === "off") {
    const changed = id("light").checked !== (saved === "on");
    id("light").checked = saved === "on";
    if (changed) id("light").dispatchEvent(new Event("room-sync"));
  }
  updateRoom();
}
let initializedLights = false;
restoreLighting();
window.addEventListener("storage", (e) => {
  if (e.key === lightingKey) restoreLighting();
});
window.addEventListener("pageshow", restoreLighting);
id("light").onchange = () => {
  try {
    localStorage.setItem(lightingKey, id("light").checked ? "on" : "off");
  } catch {}
  updateRoom();
  id("log").textContent = id("light").checked ? "Room lights on." : "Room lights off.";
};
id("speech").onchange = () => {
  const on = id("speech").checked;
  if (!on) {
    clearTimeout(speechDelay);
    silenceVoice();
  }
  id("log").textContent = !on
    ? "Spoken alerts off."
    : muted
      ? "Unmute to hear the next alert."
      : "Winslow will speak after the next knock.";
};
door.onclick = () => {
  count++;
  showPhone();
  const text = "It looks like your mother is at the door.";
  id("notice").textContent = "Knock #" + count + " — " + text;
  id("summary").textContent = "Winslow · Someone knocked";
  setLighting(true);
  clearTimeout(timer);
  timer = setTimeout(() => setLighting(), 2600);
  id("log").textContent = "Simulated knock #" + count;
  knockSound();
  clearTimeout(speechDelay);
  if (!muted && id("speech").checked)
    speechDelay = setTimeout(() => {
      if (!muted && id("speech").checked) say(text);
    }, 800);
};
let current = -1;
function exhibit(n) {
  if (current < 0) {
    activate(tv, "tele", "TV · Open the gallery in a new tab ↗");
    tv.onclick = () => {
      window.open(roomLink("#slide" + Math.max(0, current)), "_blank", "noopener");
    };
  }
  current = (n + 4) % 4;
  const art = document.querySelectorAll("#game figure img")[current];
  tv.textContent = "";
  tv.style.background = 'url("' + art.src + '") center/cover';
}
consoleSurface.onclick = () => exhibit(current + 1);
boardSurface.onclick = () => {
  const frame = q("#work iframe");
  if (!frame.hasAttribute("src")) frame.src = "https://parareal.systems/table-top-assistant/";
  id("work").showModal();
};
id("dismiss").onclick = () => id("work").close();
function openNotice(link) {
  const local = link.id === "winslowLink";
  const title = link.querySelector("b").textContent.replace(" →", "");
  id("readerName").textContent = title;
  id("external").href = link.href;
  id("guideNote").hidden = local;
  const body = id("readerBody");
  if (local) {
    const card = id("winslow");
    const slot = document.createElement("div");
    slot.id = "winslowSlot";
    card.before(slot);
    body.append(card);
  } else {
    const frame = document.createElement("iframe");
    frame.title = title;
    frame.src = link.href;
    body.append(frame);
  }
  id("reader").showModal();
  id("reader").scrollTop = 0;
}
document.querySelectorAll("#shade a").forEach((link) => {
  link.onclick = (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    openNotice(link);
  };
});
id("closeReader").onclick = () => id("reader").close();
id("reader").onclose = () => {
  const slot = id("winslowSlot");
  if (slot) {
    slot.replaceWith(id("winslow"));
    resetWinslowAudio();
  }
  id("readerBody").replaceChildren();
};
function view() {
  const normal = !!location.hash && location.hash !== "#room";
  id("normal").hidden = !normal;
  id("loft").hidden = normal;
  if (normal && /^#slide[0-3]$/.test(location.hash)) {
    document.querySelectorAll("#game input")[Number(location.hash.at(-1))].checked = true;
    id("game").scrollIntoView({ block: "start", behavior: "instant" });
  } else if (normal) {
    const dest = id(location.hash.slice(1));
    if (dest) dest.scrollIntoView();
  } else {
    scrollTo(0, 0);
    draw();
  }
}
window.addEventListener("hashchange", view);
window.addEventListener("DOMContentLoaded", view);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !id("work").open && !id("reader").open) side.hidden = true;
});
