// ---------------------------------------------------------------
// RESEARCH FIGURES. To add a figure: put the image in images/web/
// and add a line ["file name", "caption"] to the right list.
// ---------------------------------------------------------------
const FIGURES = {
  lbl: [
    ["Analysis19.webp", "Exclusion limits on the axion-like particle to photon coupling, against particle mass"],
    ["Analysis18.webp", "Observed and expected limits on the axion-like particle cross section"],
    ["Analysis17.webp", "Diphoton mass, with two injected axion-like particle signals"],
    ["Analysis10.webp", "Light-by-light scattering: diphoton acoplanarity"],
    ["Analysis11.webp", "Light-by-light scattering: transverse momentum of the photon pair"],
    ["Analysis12.webp", "Light-by-light scattering: rapidity of the photon pair"],
    ["Analysis13.webp", "Light-by-light scattering: diphoton mass"],
    ["Analysis14.webp", "Light-by-light scattering: |cos θ*| of the photon pair"],
    ["Analysis15.webp", "Light-by-light cross section against diphoton rapidity"],
    ["Analysis16.webp", "Light-by-light cross section against diphoton mass"],
    ["Analysis1.webp", "Breit-Wheeler process: dielectron acoplanarity"],
    ["Analysis2.webp", "Breit-Wheeler process: transverse momentum of the electron pair"],
    ["Analysis3.webp", "Breit-Wheeler process: rapidity of the electron pair"],
    ["Analysis4.webp", "Breit-Wheeler process: dielectron mass"],
    ["Analysis5.webp", "Breit-Wheeler process: |cos θ*| of the electron pair"],
    ["Analysis6.webp", "Breit-Wheeler cross section against pair transverse momentum"],
    ["Analysis7.webp", "Breit-Wheeler cross section against pair rapidity"],
    ["Analysis8.webp", "Breit-Wheeler cross section against dielectron mass"],
    ["Analysis9.webp", "Breit-Wheeler cross section against |cos θ*|"]
  ],
  tau: [
    ["Analysis23.webp", "Electron+muon channel: scan of the cross section and the anomalous magnetic moment a<sub>τ</sub>"],
    ["Analysis22.webp", "Electron+muon channel: likelihood scan of a<sub>τ</sub>"],
    ["Analysis21.webp", "Electron+muon channel: muon transverse momentum"],
    ["Analysis24.webp", "Limits on a<sub>τ</sub> from each decay channel, next to earlier experiments"]
  ],
  xexe: [
    ["Analysis33.webp", "Instantaneous luminosity seen by three CMS luminometers"],
    ["Analysis31.webp", "Visible cross section for each colliding bunch and luminometer"],
    ["Analysis32.webp", "Ratios between luminometers, showing how well they agree"]
  ],
  malta: [
    ["MALTA13.webp", "Efficiency across the pixels after 3×10¹⁵ n<sub>eq</sub>/cm²"],
    ["MALTA12.webp", "Efficiency across the pixels after 2×10¹⁵ n<sub>eq</sub>/cm²"],
    ["MALTA11.webp", "Efficiency across the pixels after 1×10¹⁵ n<sub>eq</sub>/cm²"],
    ["MALTA10.webp", "Efficiency map of the sensor after 10¹⁵ n<sub>eq</sub>/cm²"],
    ["MALTA1.webp", "The test beam telescope, with the sensors under test in the middle"],
    ["MALTA8.webp", "Efficiency against substrate voltage at three radiation doses"],
    ["MALTA9.webp", "Cluster size against substrate voltage at three radiation doses"],
    ["MALTA2.webp", "Efficiency at different thresholds, 1×10¹⁵ n<sub>eq</sub>/cm²"],
    ["MALTA3.webp", "Efficiency at different thresholds, 2×10¹⁵ n<sub>eq</sub>/cm²"],
    ["MALTA4.webp", "Efficiency at different thresholds, 3×10¹⁵ n<sub>eq</sub>/cm²"],
    ["MALTA5.webp", "Cluster size at different thresholds, 1×10¹⁵ n<sub>eq</sub>/cm²"],
    ["MALTA6.webp", "Cluster size at different thresholds, 2×10¹⁵ n<sub>eq</sub>/cm²"],
    ["MALTA7.webp", "Cluster size at different thresholds, 3×10¹⁵ n<sub>eq</sub>/cm²"]
  ]
};
const IMG = "images/web/";

// Figure viewers
document.querySelectorAll(".viewer").forEach(v => {
  const figs = FIGURES[v.dataset.figures];
  const img = v.querySelector("img"), cap = v.querySelector("figcaption"), count = v.querySelector(".count");
  let i = 0;
  const show = n => {
    i = (n + figs.length) % figs.length;
    img.src = IMG + figs[i][0];
    cap.innerHTML = figs[i][1];
    img.alt = cap.textContent;
    count.textContent = (i + 1) + " of " + figs.length;
    new Image().src = IMG + figs[(i + 1) % figs.length][0]; // have the next one ready
  };
  v.querySelector(".prev").onclick = () => show(i - 1);
  v.querySelector(".next").onclick = () => show(i + 1);
  count.textContent = "1 of " + figs.length;
});

// Research topics: small boxes and arrows that open one topic at a time
const tabs = [...document.querySelectorAll(".topics button")];
const topicSteps = document.querySelector(".topic-steps");
let topic = 0;
function openTopic(n) {
  topic = (n + tabs.length) % tabs.length;
  tabs.forEach((t, k) => {
    t.setAttribute("aria-selected", k === topic);
    t.tabIndex = k === topic ? 0 : -1;
    document.getElementById(t.getAttribute("aria-controls")).classList.toggle("open", k === topic);
  });
  topicSteps.querySelector(".count").textContent = "Topic " + (topic + 1) + " of " + tabs.length;
  const row = tabs[topic].parentElement, t = tabs[topic]; // on phones, slide the row to the open box
  row.scrollLeft = t.offsetLeft - row.offsetLeft - (row.clientWidth - t.offsetWidth) / 2;
}
tabs.forEach((t, k) => {
  t.onclick = () => openTopic(k);
  t.onkeydown = e => {
    const move = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (move) { openTopic(topic + move); tabs[topic].focus(); }
  };
});
topicSteps.querySelector(".prev").onclick = () => openTopic(topic - 1);
topicSteps.querySelector(".next").onclick = () => openTopic(topic + 1);
openTopic(0);

// Enlarge any picture inside a .zoom button
const box = document.querySelector("dialog");
document.querySelectorAll(".zoom").forEach(b => b.onclick = () => {
  const from = b.querySelector("img"), to = box.querySelector("img");
  to.src = from.src; to.alt = from.alt;
  const cap = b.parentElement.querySelector("figcaption");
  box.querySelector("p").innerHTML = cap ? cap.innerHTML : from.alt;
  box.showModal();
});
box.onclick = e => { if (e.target === box) box.close(); };

// Paintings: one row that moves on by itself and loops for ever
const PAINTING_SECONDS = 3; // time between moves
const wall = document.querySelector(".wall"), track = wall.querySelector(".track");
const paintSteps = document.querySelector(".paint-steps");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
let paused = calm, resting = false, sliding = null;
function slide(dir) {
  if (sliding) return;
  const gap = parseFloat(getComputedStyle(track).columnGap);
  if (dir < 0) track.prepend(track.lastElementChild);
  const move = "translateX(" + -(track.firstElementChild.offsetWidth + gap) + "px)";
  sliding = track.animate(
    { transform: dir > 0 ? ["none", move] : [move, "none"] },
    { duration: calm ? 0 : 800, easing: "ease-in-out" }
  );
  sliding.onfinish = () => {
    if (dir > 0) track.append(track.firstElementChild);
    sliding = null;
  };
}
function setPaused(on) {
  paused = on;
  paintSteps.classList.toggle("paused", on);
  paintSteps.querySelector(".pause").setAttribute("aria-label", on ? "Play the paintings" : "Pause the paintings");
}
setPaused(paused);
paintSteps.querySelector(".prev").onclick = () => slide(-1);
paintSteps.querySelector(".next").onclick = () => slide(1);
paintSteps.querySelector(".pause").onclick = () => setPaused(!paused);
wall.onmouseenter = () => resting = true; // hold still while someone is looking
wall.onmouseleave = () => resting = false;
let touchX = 0;
wall.addEventListener("touchstart", e => touchX = e.touches[0].clientX, { passive: true });
wall.addEventListener("touchend", e => {
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 40) slide(dx < 0 ? 1 : -1);
});
setInterval(() => {
  if (!paused && !resting && !box.open && !document.hidden && !track.contains(document.activeElement)) slide(1);
}, PAINTING_SECONDS * 1000);

// Quotes
const quotes = [...document.querySelectorAll(".quote-slide")];
let q = 0;
quotes[0].classList.add("on");
document.querySelector(".another").onclick = () => {
  quotes[q].classList.remove("on");
  q = (q + 1) % quotes.length;
  quotes[q].classList.add("on");
};
