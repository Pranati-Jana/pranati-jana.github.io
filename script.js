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

// Quotes
const quotes = [...document.querySelectorAll(".quote-slide")];
let q = 0;
quotes[0].classList.add("on");
document.querySelector(".another").onclick = () => {
  quotes[q].classList.remove("on");
  q = (q + 1) % quotes.length;
  quotes[q].classList.add("on");
};

// Hero: four photons attached to the corners of the portrait
const hero = document.querySelector(".hero"), svg = document.querySelector(".photons");
function wave(x1, y1, x2, y2) {
  const len = Math.hypot(x2 - x1, y2 - y1), turns = Math.max(1, Math.round(len / 30));
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len, steps = turns * 16;
  let d = "";
  for (let s = 0; s <= steps; s++) {
    const t = s / steps, a = 8 * Math.sin(t * turns * 2 * Math.PI);
    d += (s ? "L" : "M") + (x1 + ux * len * t - uy * a).toFixed(1) + " " + (y1 + uy * len * t + ux * a).toFixed(1);
  }
  return d;
}
function photons(play) {
  const h = hero.getBoundingClientRect(), p = document.querySelector(".portrait").getBoundingClientRect();
  const l = p.left - h.left + 2, r = p.right - h.left - 2, t = p.top - h.top + 2, b = p.bottom - h.top - 2;
  const wide = innerWidth > 900, up = wide ? 48 : 14, W = h.width;
  const lines = [[-10, t - up, l, t, "in"], [-10, b + up, l, b, "in"], [r, t, W + 10, t - up, "out"], [r, b, W + 10, b + up, "out"]];
  svg.innerHTML = lines.map(c => `<path pathLength="1" class="${c[4]}" d="${wave(...c)}"/>`).join("");
  svg.classList.toggle("play", play);
}
photons(true);
let width = innerWidth;
addEventListener("resize", () => { if (innerWidth !== width) { width = innerWidth; photons(false); } });
document.fonts.ready.then(() => photons(true));
