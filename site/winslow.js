const byId = (k) => document.getElementById(k);
let muted = false,
  ctx = null,
  knocks = [],
  pending,
  answer = "",
  speechId = 0;
function stopAudio() {
  clearTimeout(speechDelay);
  silenceVoice();
  for (const node of knocks) node.stop();
  knocks = [];
}
function toggleMute() {
  muted = !muted;
  if (muted) stopAudio();
  for (const key of ["roomMute", "demoMute"]) {
    byId(key).title = muted ? "Unmute" : "Mute";
    byId(key).setAttribute("aria-label", byId(key).title);
    byId(key).setAttribute("data-muted", String(muted));
  }
  byId("audioNote").textContent = muted ? "Sound muted." : "";
  byId("replay").hidden = muted || !answer;
}
byId("roomMute").onclick = byId("demoMute").onclick = toggleMute;
const recordings = {
  "Let me look at the camera.": "voice/camera.mp3",
  "It’s your mother.": "voice/mother.mp3",
  "The living room lights are still on.": "voice/lights-on.mp3",
  "The living room lights are off.": "voice/lights-off.mp3",
  "I see a small cardboard box to the left of the doormat.": "voice/porch.mp3",
  "It looks like your mother is at the door.": "voice/door.mp3",
};
let voiceNode = null;
function unlock() {
  if (!window.AudioContext) return;
  try {
    ctx = ctx || new AudioContext();
    if (ctx.state !== "running") ctx.resume().catch(() => {});
  } catch {}
}
function silenceVoice() {
  speechId++;
  if (voiceNode) {
    voiceNode.pause ? voiceNode.pause() : voiceNode.stop();
    voiceNode = null;
  }
}
async function say(text, demo = false) {
  if (muted) return;
  silenceVoice();
  const serial = speechId,
    note = byId(demo ? "audioNote" : "log"),
    src = recordings[text];
  if (demo) note.textContent = "";
  unlock();
  try {
    if (!src) throw Error();
    if (!ctx || ctx.state !== "running" || location.protocol === "file:") {
      voiceNode = new Audio(src);
      await voiceNode.play();
      return;
    }
    const bytes = await fetch(src).then((response) => response.arrayBuffer());
    const sound = await ctx.decodeAudioData(bytes);
    if (muted || serial !== speechId) return;
    const node = ctx.createBufferSource();
    node.buffer = sound;
    node.connect(ctx.destination);
    voiceNode = node;
    node.onended = () => {
      if (voiceNode === node) voiceNode = null;
    };
    node.start();
  } catch {
    if (serial === speechId)
      note.textContent = demo
        ? "Audio didn’t start. Tap Replay answer to try again."
        : "Could not play the alert. Check site audio permissions.";
  }
}
function knockSound() {
  if (muted || !window.AudioContext) return;
  try {
    ctx = ctx || new AudioContext();
    if (ctx.state === "suspended") ctx.resume().catch(() => {});
    const buf = ctx.createBuffer(1, ctx.sampleRate * 0.85, ctx.sampleRate),
      out = buf.getChannelData(0);
    for (const [start, strength, freq] of [
      [0, 0.82, 162],
      [0.185, 0.72, 158],
      [0.43, 0.92, 166],
    ]) {
      for (let i = 0; i < ctx.sampleRate * 0.31; i++) {
        const t = i / ctx.sampleRate,
          phase = 2 * Math.PI * freq * t;
        out[Math.round(start * ctx.sampleRate) + i] +=
          strength *
          (1 - Math.exp(-1800 * t)) *
          (0.52 * Math.sin(phase) * Math.exp(-27 * t) +
            0.3 * Math.sin(phase * 2.43) * Math.exp(-46 * t) +
            0.19 * Math.sin(phase * 4.71) * Math.exp(-70 * t) +
            0.35 * (Math.random() * 2 - 1) * Math.exp(-190 * t));
      }
    }
    const n = ctx.createBufferSource();
    n.buffer = buf;
    n.connect(ctx.destination);
    knocks.push(n);
    n.onended = () => {
      knocks = knocks.filter((v) => v !== n);
    };
    n.start();
  } catch {
    byId("log").textContent += " · Knock audio unavailable";
  }
}
const examples = [
  ["Let me look at the camera.", "It’s your mother."],
  [
    "Checking the lights…",
    () =>
      byId("light").checked ? "The living room lights are still on." : "The living room lights are off.",
  ],
  ["Checking the porch camera…", "I see a small cardboard box to the left of the doormat."],
];
function ask(i, question) {
  clearTimeout(pending);
  stopAudio();
  unlock();
  answer = "";
  byId("viewLights").hidden = true;
  byId("asked").hidden = false;
  byId("asked").textContent = question;
  byId("match").hidden = true;
  byId("reply").textContent = i === 0 ? examples[i][0] : "Thinking… " + examples[i][0];
  byId("replay").hidden = true;
  byId("audioNote").textContent = muted ? "Sound muted." : "";
  document.querySelector("#winslow .mobile").classList.add("waiting");
  if (i === 0) {
    say(examples[0][0], true);
    pending = setTimeout(() => {
      byId("reply").textContent = "Checking the porch camera…";
      pending = setTimeout(() => {
        byId("match").hidden = false;
        byId("reply").textContent = "Face recognized.";
        pending = setTimeout(finish, 950);
      }, 1050);
    }, 1850);
  } else pending = setTimeout(finish, 1300);
  function finish() {
    document.querySelector("#winslow .mobile").classList.remove("waiting");
    byId("viewLights").hidden = i !== 1;
    answer = i === 1 ? examples[1][1]() : examples[i][1];
    byId("reply").textContent = answer;
    byId("replay").hidden = muted;
    say(answer, true);
  }
}
document
  .querySelectorAll("#winslow .prompt")
  .forEach((btn, i) => (btn.onclick = () => ask(i, btn.textContent)));
function syncAnswer() {
  if (!byId("viewLights").hidden) {
    answer = examples[1][1]();
    byId("reply").textContent = answer;
  }
}
byId("light").addEventListener("change", syncAnswer);
byId("light").addEventListener("room-sync", syncAnswer);
byId("viewLights").onclick = (event) => {
  event.preventDefault();
  if (byId("reader").open) byId("reader").close();
  location.hash = "#room";
  view();
  rotate(-27);
  showPhone();
  shade(true);
  byId("alertSettings").open = true;
  requestAnimationFrame(() => {
    const light = byId("light");
    light.focus({ preventScroll: true });
    light.scrollIntoView({ block: "center", behavior: "instant" });
  });
  lamp.style.outline = "3px solid #91ffda";
  setTimeout(() => (lamp.style.outline = ""), 3000);
};
byId("replay").onclick = () => say(answer, true);
function resetWinslowAudio() {
  stopAudio();
  clearTimeout(pending);
  if (!answer) {
    document.querySelector("#winslow .mobile").classList.remove("waiting");
    byId("match").hidden = true;
    byId("asked").hidden = true;
    byId("reply").textContent = "What would you like to know about the house?";
  }
}
window.addEventListener("hashchange", () => {
  if (location.hash === "#room" || !location.hash) resetWinslowAudio();
});
