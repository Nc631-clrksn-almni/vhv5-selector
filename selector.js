"use strict";
const $ = (i) => document.getElementById(i);
const IC = {
  X: '<svg class="w" viewBox="0 0 78 32" aria-hidden="true"><g fill="currentColor"><rect x="52" y="4" width="2.4" height="24"/><rect x="52" y="25.6" width="24" height="2.4"/><rect x="56.8" y="4" width="2.4" height="2.4"/><rect x="61.6" y="4" width="2.4" height="2.4"/><rect x="66.4" y="4" width="2.4" height="2.4"/><rect x="71.2" y="4" width="2.4" height="2.4"/><rect x="73.6" y="6.4" width="2.4" height="2.4"/><rect x="73.6" y="11.2" width="2.4" height="2.4"/><rect x="73.6" y="16" width="2.4" height="2.4"/><rect x="73.6" y="20.8" width="2.4" height="2.4"/><rect x="56.8" y="8.8" width="4.8" height="2.4"/><rect x="64" y="8.8" width="2.4" height="4.8"/><rect x="68.8" y="11.2" width="2.4" height="2.4"/><rect x="54.4" y="13.6" width="2.4" height="4.8"/><rect x="59.2" y="16" width="4.8" height="2.4"/><rect x="66.4" y="16" width="2.4" height="4.8"/><rect x="56.8" y="20.8" width="2.4" height="2.4"/><rect x="61.6" y="20.8" width="2.4" height="2.4"/><rect x="68.8" y="20.8" width="4.8" height="2.4"/></g><g fill="currentColor"><rect x="4" y="4" width="3" height="24"/><rect x="9" y="4" width="1.5" height="24"/><rect x="13" y="4" width="4" height="24"/><rect x="19" y="4" width="1.5" height="24"/><rect x="22" y="4" width="3" height="24"/><rect x="27" y="4" width="1.5" height="24"/><rect x="31" y="4" width="4" height="24"/><rect x="37" y="4" width="1.5" height="24"/><rect x="41" y="4" width="3" height="24"/></g></svg>',
  V: '<svg viewBox="0 0 48 32" aria-hidden="true"><g fill="currentColor"><rect x="4" y="3" width="2.6" height="26"/><rect x="4" y="26.4" width="26" height="2.6"/><rect x="9" y="3" width="2.6" height="2.6"/><rect x="14" y="3" width="2.6" height="2.6"/><rect x="19" y="3" width="2.6" height="2.6"/><rect x="24" y="3" width="2.6" height="2.6"/><rect x="9" y="9" width="5" height="5"/><rect x="17" y="9" width="2.6" height="7"/><rect x="22" y="13" width="5" height="2.6"/><rect x="9" y="18" width="2.6" height="5"/><rect x="14" y="19" width="7" height="2.6"/><rect x="24" y="19" width="2.6" height="5"/></g><circle cx="37" cy="20" r="9" fill="currentColor"/><path d="M32.5 20l3 3 6-6" fill="none" style="stroke:var(--chipbg)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  O: '<svg class="w2" viewBox="0 0 100 32" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9V3h6M39 3h6v6M45 23v6h-6M9 29H3v-6"/><path d="M55 9V3h6M91 3h6v6M97 23v6h-6M61 29H55v-6"/></g><g text-anchor="middle" font-family="ui-monospace,Menlo,Consolas,monospace" font-size="10" font-weight="700" fill="currentColor"><text x="24" y="15">LOT</text><text x="24" y="25.5">CODE</text><text x="76" y="15">DATE</text><text x="76" y="25.5">CODE</text></g></svg>',
};
const RAYS =
  '<g stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M24 2v3M24 27v3M10 16h3M35 16h3M14 6l2 2M34 6l-2 2M14 26l2-2M34 26l-2-2"/></g>';
const IC2 = {
  lightR:
    '<svg viewBox="0 0 48 32" aria-hidden="true">' +
    RAYS +
    '<circle cx="24" cy="16" r="8" fill="#e0312b"/></svg>',
  lightW:
    '<svg viewBox="0 0 48 32" aria-hidden="true">' +
    RAYS +
    '<circle cx="24" cy="16" r="8" fill="#fff" stroke="currentColor" stroke-width="2"/></svg>',
  lightI:
    '<svg viewBox="0 0 48 32" aria-hidden="true"><g stroke="currentColor" stroke-width="2" stroke-dasharray="2 3" stroke-linecap="round" fill="none"><path d="M24 2v3M24 27v3M10 16h3M35 16h3M14 6l2 2M34 6l-2 2M14 26l2-2M34 26l-2-2"/><circle cx="24" cy="16" r="8"/></g><text x="24" y="19.5" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor" font-family="Manrope,sans-serif">IR</text></svg>',
  polN: '<svg viewBox="0 0 48 32" aria-hidden="true"><rect x="8" y="3" width="32" height="26" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 22l10-12M22 24l8-10" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity=".5"/></svg>',
  polY: '<svg viewBox="0 0 48 32" aria-hidden="true"><rect x="8" y="3" width="32" height="26" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><g stroke="currentColor" stroke-width="1.6"><path d="M14 7v18M19 7v18M24 7v18M29 7v18M34 7v18"/></g></svg>',
};
const APP = [
  ["X", "Barcode reading", ""],
  ["V", "Barcode verification", ""],
  ["O", "Character recognition", ""],
];
const LIGHT = [
  ["R", '<span class="nw">Red <small class="in">(default)</small></span>', ""],
  ["W", "White", ""],
];
// IR light hidden for now. To add it back, append to LIGHT: ['I','<span class="fade">IR (invisible)</span>','']
const POL = [
  ["N", "No", "(polarizer not needed)"],
  ["Y", "Yes", "(polarizer)"],
];
const LENS = { W: "Wide", M: "Medium", N: "Narrow", L: "Long range" },
  SENS = { "023M": "2.3 MP, 80 FPS", "050M": "5 MP, 40 FPS" };

function family(app, light, polarized) {
  if (!app || !light || !polarized) return null;
  return {
    f: "S" + light + (app === "O" ? "X" : app),
    acc: polarized === "Y" ? ["VHV5-AF3", "Polarizer accessory"] : null,
  };
}

const R = {
  "023M-W":
    "55,68,43,2.1,2.6,3.6,4.6;75,88,55,2.7,3.3,4.6,5.9;100,111,70,3.4,4.3,5.9,7.5;150,159,99,4.9,6.1,8.4,10.7;200,207,129,6.4,7.9,10.9,13.9;250,254,159,7.8,9.8,13.5,17.1;300,302,189,9.3,11.6,16,20.3;350,350,219,10.8,13.5,18.5,23.6;400,398,249,12.2,15.3,21,26.8;450,445,278,13.7,17.1,23.6,30;500,493,308,15.2,19,26.1,33.2",
  "023M-M":
    "55,48,30,1.6,2,2.7,3.5;75,62,39,2,2.5,3.5,4.5;100,79,49,2.6,3.2,4.5,5.7;200,147,92,4.8,6,8.3,10.5;250,181,113,5.9,7.4,10.2,13;300,215,134,7,8.8,12.1,15.4;350,248,155,8.1,10.2,14,17.8;400,282,176,9.3,11.6,15.9,20.3;450,316,198,10.4,13,17.8,22.7;500,350,219,11.5,14.4,19.7,25.1",
  "023M-N":
    "100,50,31,1.6,2.1,2.8,3.6;150,73,46,2.4,3,4.1,5.3;200,96,60,3.2,3.9,5.4,6.9;250,119,75,3.9,4.9,6.7,8.6;300,142,89,4.7,5.8,8,10.2;350,165,103,5.4,6.8,9.3,11.9;400,188,118,6.2,7.7,10.6,13.5;450,212,132,6.9,8.7,11.9,15.2;500,235,147,7.7,9.6,13.2,16.8;600,281,175,9.2,11.5,15.8,20.1;700,327,204,10.7,13.4,18.4,23.4;800,373,233,12.2,15.3,21,26.8;900,419,262,13.7,17.2,23.6,30.1;1000,465,291,15.3,19.1,26.2,33.4",
  "023M-L":
    "100,29,18,1.2,1.3,1.8,2.3;150,42,27,1.7,1.9,2.6,3.3;200,56,35,2.2,2.5,3.4,4.3;250,69,43,2.8,3.1,4.2,5.4;300,83,52,3.3,3.6,5,6.4;350,96,60,3.8,4.2,5.8,7.4;400,109,68,4.3,4.8,6.6,8.5;450,123,77,4.9,5.4,7.5,9.5;500,136,85,5.4,6,8.3,10.5;600,163,102,6.5,7.2,9.9,12.6;700,190,118,7.5,8.4,11.5,14.7;800,216,135,8.6,9.6,13.1,16.7;900,243,152,9.7,10.7,14.8,18.8;1000,270,169,10.7,11.9,16.4,20.9;1100,297,185,11.8,13.1,18,22.9;1200,323,202,12.9,14.3,19.6,25;1300,350,219,13.9,15.5,21.3,27.1;1400,377,236,15,16.6,22.9,29.1;1500,404,252,16,17.8,24.5,31.2;1600,430,269,17.1,19,26.1,33.3;1700,457,286,18.2,20.2,27.8,35.3;1800,484,302,19.2,21.4,29.4,37.4;1900,511,319,20.3,22.5,31,39.5;2000,537,336,21.4,23.7,32.6,41.5",
  "050M-W":
    "55,81,67,1.9,2.4,3.3,4.2;75,104,86,2.4,3.1,4.2,5.4;100,133,110,3.1,3.9,5.4,6.8;150,189,157,4.5,5.6,7.7,9.8;200,246,204,5.8,7.3,10,12.7;250,303,251,7.2,8.9,12.3,15.6;300,360,298,8.5,10.6,14.6,18.6;350,416,345,9.8,12.3,16.9,21.5;400,473,392,11.2,14,19.2,24.5;450,530,439,12.5,15.7,21.5,27.4;500,587,486,13.9,17.3,23.8,30.3",
  "050M-M":
    "55,56,47,1.5,1.8,2.5,3.2;75,72,60,1.9,2.3,3.2,4.1;100,92,77,2.4,3,4.1,5.2;150,131,110,3.4,4.2,5.8,7.4;200,171,143,4.4,5.5,7.6,9.6;250,210,176,5.4,6.8,9.3,11.8;300,250,209,6.4,8,11,14.1;350,289,242,7.4,9.3,12.8,16.3;400,329,275,8.5,10.6,14.5,18.5;450,368,308,9.5,11.8,16.3,20.7;500,408,341,10.5,13.1,18,22.9",
  "050M-N":
    "100,58,49,1.5,1.9,2.6,3.3;150,85,71,2.2,2.7,3.8,4.8;200,112,94,2.9,3.6,5,6.3;250,139,116,3.6,4.5,6.1,7.8;300,166,139,4.3,5.3,7.3,9.3;350,193,161,5,6.2,8.5,10.8;400,219,184,5.6,7.1,9.7,12.4;450,246,206,6.3,7.9,10.9,13.9;500,273,229,7,8.8,12.1,15.4;600,327,273,8.4,10.5,14.5,18.4;700,380,318,9.8,12.2,16.8,21.4;800,434,363,11.2,14,19.2,24.4;900,488,408,12.6,15.7,21.6,27.5;1000,541,453,13.9,17.4,23.9,30.5",
  "050M-L":
    "100,34,28,1,1.2,1.6,2.1;150,49,41,1.5,1.7,2.4,3;200,65,54,2,2.3,3.1,3.9;250,80,67,2.5,2.8,3.8,4.9;300,96,79,3,3.3,4.6,5.8;350,111,92,3.5,3.9,5.3,6.8;400,127,105,3.9,4.4,6.1,7.7;450,142,118,4.4,5,6.8,8.7;500,158,131,4.9,5.5,7.5,9.6;600,189,156,5.9,6.6,9,11.5;700,220,182,6.8,7.6,10.5,13.4;800,251,208,7.8,8.7,12,15.3;900,282,234,8.7,9.8,13.5,17.2;1000,313,259,9.7,10.9,15,19;1100,344,285,10.7,12,16.4,20.9;1200,375,311,11.6,13,17.9,22.8;1300,406,336,12.6,14.1,19.4,24.7;1400,437,362,13.5,15.2,20.9,26.6;1500,468,388,14.5,16.3,22.4,28.5;1600,499,413,15.5,17.4,23.9,30.4;1700,530,439,16.4,18.4,25.3,32.3;1800,561,465,17.4,19.5,26.8,34.1;1900,592,491,18.4,20.6,28.3,36;2000,623,516,19.3,21.7,29.8,37.9",
};
const T = {};
for (const k in R) T[k] = R[k].split(";").map((r) => r.split(",").map(Number));
// verification sizing tables (VHV5-F manual Z476-E 8-2-1: 8 PPE 1D, 10 PPE 2D; wide lens not recommended)
const VR = {
  "023M-M":
    "100,79,49,13,16.2;150,113,71,18.5,23.1;200,147,92,24.1,30.1;250,181,113,29.6,37;300,215,134,35.2,44;350,248,155,40.7,50.9;400,282,176,46.3,57.9;450,316,198,51.9,64.8;500,350,219,57.4,71.8",
  "023M-N":
    "100,50,31,8.2,10.3;150,73,46,12,15;200,96,60,15.8,19.7;250,119,75,19.6,24.5;300,142,89,23.4,29.2;350,165,103,27.1,33.9;400,188,118,30.9,38.6;450,212,132,34.7,43.4;500,235,147,38.5,48.1;600,281,175,46,57.5;700,327,204,53.6,67;800,373,233,61.2,76.4;900,419,262,68.7,85.9;1000,465,291,76.3,95.3",
  "023M-L":
    "100,29,18,5.1,6.4;150,42,27,7.5,9.4;200,56,35,9.9,12.3;250,69,43,12.2,15.3;300,83,52,14.6,18.2;350,96,60,17,21.2;400,109,68,19.3,24.1;450,123,77,21.7,27.1;500,136,85,24,30.1;600,163,102,28.8,36;700,190,118,33.5,41.9;800,216,135,38.2,47.8;900,243,152,42.9,53.7;1000,270,169,47.7,59.6",
  "050M-M":
    "100,92,77,11.7,14.7;150,131,110,16.7,20.9;200,171,143,21.8,27.2;250,210,176,26.8,33.5;300,250,209,31.8,39.8;350,289,242,36.9,46.1;400,329,275,41.9,52.4;450,368,308,46.9,58.6;500,408,341,51.9,64.9",
  "050M-N":
    "100,58,49,7.5,9.3;150,85,71,10.9,13.6;200,112,94,14.3,17.9;250,139,116,17.7,22.1;300,166,139,21.1,26.4;350,193,161,24.5,30.7;400,219,184,28,35;450,246,206,31.4,39.2;500,273,229,34.8,43.5;600,327,273,41.6,52;700,380,318,48.5,60.6;800,434,363,55.3,69.1;900,488,408,62.1,77.7;1000,541,453,69,86.2",
  "050M-L":
    "100,34,28,4.7,5.8;150,49,41,6.8,8.5;200,65,54,8.9,11.2;250,80,67,11.1,13.8;300,96,79,13.2,16.5;350,111,92,15.3,19.2;400,127,105,17.5,21.8;450,142,118,19.6,24.5;500,158,131,21.7,27.2;600,189,156,26,32.5;700,220,182,30.3,37.9;800,251,208,34.6,43.2;900,282,234,38.8,48.5;1000,313,259,43.1,53.9",
};
const VT = {};
for (const k in VR)
  VT[k] = VR[k].split(";").map((r) => r.split(",").map(Number));
let touched = false,
  manualWidth = false,
  current = null,
  lastBest = null,
  noFit = false,
  nextStep = -1;
function validate() {
  const min = S.app === "V" ? 100 : 55,
    max = S.app === "V" ? 1000 : 2000;
  $("dist").min = min;
  $("dist").max = max;
  const errors = {
    dist:
      !($("dist").valueAsNumber >= min && $("dist").valueAsNumber <= max) &&
      "Enter a mounting distance from " + min + " to " + max + " mm.",
    fov:
      !($("fov").valueAsNumber > 0) && "Enter a field width greater than zero.",
    chh:
      S.app === "O" &&
      !($("chh").valueAsNumber >= 0.1) &&
      "Enter a character height of at least 0.1 mm.",
    csize:
      S.app !== "O" &&
      !($("csize").valueAsNumber >= 0.5) &&
      "Enter an element size of at least 0.5 mils.",
  };
  for (const [id, error] of Object.entries(errors)) {
    $(id).setAttribute("aria-invalid", String(!!error));
    $(id).setAttribute("aria-describedby", "s4hint");
  }
  return Object.values(errors).find(Boolean) || "";
}
function syncLighting() {
  const light = $("vlt");
  if (S.app === "V" && $("ctype").value && $("cq").value && !light.value) {
    if ($("cq").value === "L")
      light.value =
        $("ctype").value === "1D" ? "LM150-625" : "LM150-625-151318-KIT";
    else if ($("ctype").value === "1D") light.value = "builtin";
  }
  if (light.value.startsWith("LM150") && $("pwr").value !== "24") {
    $("pwr").value = "24";
    $("iolen").value = "";
  }
}
function guide() {
  const st = [
    ...document.querySelectorAll(
      'section[aria-label="Selection steps"] > .step',
    ),
  ];
  const done = [
    !!S.app,
    !!S.light,
    !!S.pol,
    !!current,
    !!$("vlt").value,
    !!(
      $("pwr").value &&
      ($("pwr").value !== "24" || $("iolen").value) &&
      $("eth").value &&
      $("len").value &&
      $("mnt").value
    ),
  ];
  const g = (nextStep = done.indexOf(false)),
    s6 = !!(
      $("pwr").value ||
      $("eth").value ||
      $("len").value ||
      $("mnt").value
    );

  st.forEach((s, i) => {
    let a = s.querySelector(".startarrow");
    if (!a) {
      s.querySelector(".head h2").insertAdjacentHTML(
        "afterend",
        `<span class="startarrow" hidden><svg viewBox="0 0 34 20" aria-hidden="true"><path d="M32 10H6M13 2L4 10l9 8" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>Next</span>`,
      );
      a = s.querySelector(".startarrow");
    }
    a.hidden = i !== g || (i === 5 && s6) || (i === 3 && !!touched);
  });
  document.querySelectorAll(".sub4").forEach((x) => x.remove());
  if (g === 3 && touched) {
    const id = !$("ctype").value ? "lt" : !$("cq").value ? "lq" : "";
    if (id) {
      const sp = document.createElement("span");
      sp.className = "startarrow subarrow sub4";
      sp.innerHTML =
        '<svg viewBox="0 0 34 20" aria-hidden="true"><path d="M32 10H6M13 2L4 10l9 8" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      $(id).firstChild.after(sp);
    }
  }
  $("donemsg").hidden = g !== -1;
  document.body.classList.toggle("alldone", g === -1);
  $("printbtn").disabled = g !== -1;
  $("clearall").disabled = !(
    S.app ||
    S.light ||
    S.pol ||
    touched ||
    $("vlt").value ||
    $("pwr").value ||
    $("eth").value ||
    $("len").value ||
    $("mnt").value
  );
  $("defall").disabled = !!S.app;
  requestAnimationFrame(donePos);
}

function fovFig(valid) {
  const el = $("fovfig"),
    d = +$("dist").value,
    w = +$("fov").value;
  if (!S.app || !valid || !d || !w || !touched) {
    el.classList.remove("ocr");
    el.hidden = true;
    return;
  }
  const b = lastBest || { s: "050M", l: "M" },
    r = look(b.s + "-" + b.l, d),
    k = r ? r[2] / r[1] : b.s === "023M" ? 0.625 : 0.837,
    h = Math.round(w * k),
    f = (n) => (Math.round(n * 10) / 10).toLocaleString();
  const L = 270,
    Lw = (L * w) / (w + h),
    Lh = (L * h) / (w + h),
    uw = [0.866, 0.5],
    uh = [0.94, -0.342],
    P = (p, u, l) => [p[0] + u[0] * l, p[1] + u[1] * l];
  const A = [50, 262 - 0],
    D = P(A, uw, Lw),
    C = P(D, uh, Lh),
    B = P(A, uh, Lh),
    X = [180, 66],
    q = (p) => p.map((v) => v.toFixed(1)).join(","),
    pts = (...a) => a.map(q).join(" ");
  const off = (p1, p2, n, o) => [P(p1, n, o), P(p2, n, o)],
    nw = [-0.5, 0.866],
    nh = [0.342, 0.94];
  const [w1, w2] = off(A, D, nw, 14),
    [h1, h2] = off(D, C, nh, 14),
    wm = P(P(A, uw, Lw / 2), nw, 30),
    hm = P(P(D, uh, Lh / 2), nh, 30);
  el.hidden = false;
  el.classList.toggle("ocr", S.app === "O");
  el.innerHTML = `${
    S.app === "O"
      ? (() => {
          let bp = 0;
          const hh = +$("chh").value || 0;
          for (const s of ["023M", "050M"])
            for (const l of ["W", "M", "N", "L"]) {
              const r = look(s + "-" + l, d);
              if (r && r[1] >= w)
                bp = Math.max(bp, (hh * (s === "023M" ? 1200 : 2048)) / r[2]);
            }
          const gr = !(current && current.px),
            n = gr ? Math.round(bp) : Math.round(current.px),
            k = Math.min(Math.max(n, 1), 60),
            st = 180 / k;
          let g = "";
          for (let i = 0; i <= k; i++) {
            const y = (20 + i * st).toFixed(2);
            g += `<line x1="10" y1="${y}" x2="150" y2="${y}"/>`;
          }
          for (let x = 10; x <= 150.01; x += st)
            g += `<line x1="${x.toFixed(2)}" y1="20" x2="${x.toFixed(2)}" y2="200"/>`;
          return `<svg class="ocrfig" viewBox="0 0 200 240"${gr ? ' style="color:#9aa0a6"' : ""} role="img" aria-label="${n ? n + " pixels" : "No pixel count"} across a ${f(+$("chh").value || 0)} mm character"><defs><marker id="ah2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="currentColor"/></marker></defs><g stroke="${gr ? "#9aa0a6" : "#0072bc"}" stroke-opacity=".25" stroke-width="${k > 30 ? 0.5 : 1}">${n ? g : ""}</g><rect x="10" y="20" width="140" height="180" fill="none" stroke="currentColor" stroke-opacity=".4"/><path d="M28 200L80 26L132 200M48 136H112" fill="none" stroke="currentColor" stroke-width="16" stroke-linejoin="round"/><line x1="166" y1="20" x2="166" y2="200" stroke="currentColor" stroke-width="1.6" marker-start="url(#ah2)" marker-end="url(#ah2)"/><text x="186" y="110" text-anchor="middle" transform="rotate(-90 186 110)" font-size="16" font-weight="700">${n ? n + " px" : "— px"}</text><text x="80" y="226" text-anchor="middle" font-size="15">${f(+$("chh").value || 0)} mm tall character</text></svg>`;
        })()
      : ""
  }<svg viewBox="-108 0 436 384" role="img" aria-label="Mounting distance ${f(d)} mm, field of view ${f(w)} by ${f(h)} mm">
 <defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="currentColor"/></marker></defs>
 <polygon points="${pts(X, A, B)}" fill="#fde5e0" opacity=".7"/><polygon points="${pts(X, A, D)}" fill="#f8c9c0"/><polygon points="${pts(X, D, C)}" fill="#fbd8d1"/>
 <polygon points="${pts(A, B, C, D)}" fill="#fbb45a" stroke="#f07a72" stroke-width="7" stroke-linejoin="round"/>
 <g stroke="currentColor" stroke-width="1" opacity=".55"><line x1="180" y1="66" x2="${A[0]}" y2="${A[1]}"/><line x1="180" y1="66" x2="${D[0]}" y2="${D[1]}"/><line x1="180" y1="66" x2="${C[0]}" y2="${C[1]}"/></g>
 <image href="./images/diagram.jpeg" x="149" y="7" width="80" height="59"/>
 <line x1="22" y1="62" x2="22" y2="${A[1]}" stroke="currentColor" stroke-width="1.6" marker-start="url(#ah)" marker-end="url(#ah)"/>
 <line x1="16" y1="62" x2="158" y2="62" stroke="currentColor" stroke-dasharray="4 3" opacity=".6"/><line x1="16" y1="${A[1]}" x2="${A[0] - 4}" y2="${A[1]}" stroke="currentColor" stroke-dasharray="4 3" opacity=".6"/>
 <text x="13" y="${(62 + A[1]) / 2}" text-anchor="middle" transform="rotate(-90 13 ${(62 + A[1]) / 2})" font-size="15" font-weight="700">${f(d)} mm</text>
 ${current && current.pn ? `<text x="-104" y="28" font-size="20" font-weight="700" font-family="ui-monospace,Menlo,Consolas,monospace">${current.pn}</text>` : ""}
 <text x="246" y="140" font-size="14">Field of</text><text x="246" y="157" font-size="14">view</text>
 <line x1="${w1[0]}" y1="${w1[1]}" x2="${w2[0]}" y2="${w2[1]}" stroke="currentColor" stroke-width="1.4" marker-start="url(#ah)" marker-end="url(#ah)"/>
 <line x1="${h1[0]}" y1="${h1[1]}" x2="${h2[0]}" y2="${h2[1]}" stroke="currentColor" stroke-width="1.4" marker-start="url(#ah)" marker-end="url(#ah)"/>
 <text x="${wm[0]}" y="${wm[1] + 5}" text-anchor="middle" transform="rotate(30 ${wm[0]} ${wm[1]})" font-size="15" font-weight="700">${f(w)} mm</text>
 <text x="${hm[0]}" y="${hm[1] + 5}" text-anchor="middle" transform="rotate(-20 ${hm[0]} ${hm[1]})" font-size="15">${f(h)} mm</text>
 </svg>${noFit ? '<p class="fovhint"><b>No model fits.</b> Try a shorter distance, a smaller field of view or a larger feature.</p>' : ""}`;
  requestAnimationFrame(fovAlign);
}
function fovAlign() {
  const el = $("fovfig");
  if (el.hidden) return;
  el.style.marginTop = "18px";
  const t =
    $("dist").closest(".step").getBoundingClientRect().top -
    el.getBoundingClientRect().top;
  if (t > 0) el.style.marginTop = 18 + t + "px";
}
addEventListener("resize", fovAlign);
function donePos() {
  const dm = $("donemsg"),
    m =
      (S.app === "V" && document.querySelector(".ag-cal .vimg")) ||
      document.querySelector(".ag-mnt .vimg"),
    rc = $("best").parentElement;
  dm.style.cssText = "";
  if (dm.hidden || !m || innerWidth <= 900) return;
  const op = dm.offsetParent || document.body,
    o = op.getBoundingClientRect(),
    r = m.getBoundingClientRect(),
    c = rc.getBoundingClientRect();
  dm.style.cssText = `position:absolute;margin:0;justify-content:flex-end;left:${c.left - o.left}px;width:${c.width}px`;
  dm.style.top = r.top + r.height / 2 - o.top - dm.offsetHeight / 2 + "px";
}
addEventListener("resize", donePos);
function look(key, d) {
  const t = (S.app === "V" && VT[key]) || T[key];
  if (!(d >= t[0][0] && d <= t[t.length - 1][0])) return null;
  for (let i = 0; i < t.length; i++) {
    if (t[i][0] === d) return t[i];
    if (t[i][0] > d) {
      const a = t[i - 1],
        b = t[i],
        f = (d - a[0]) / (b[0] - a[0]);
      return a.map((v, j) => v + (b[j] - v) * f);
    }
  }
}

let S = { app: "", light: "", pol: "" };

const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );

function chips(id, key, opts, dis) {
  $(id).innerHTML = opts
    .map(
      ([v, n, s]) =>
        `<button class="chip" data-k="${key}" data-v="${v}" aria-pressed="${S[key] === v}" ${dis(v) ? "disabled" : ""}>${n}${s ? `<small>${s}</small>` : ""}${(key === "app" ? IC[v] : IC2[key + v]) ? `<span class="ic">${key === "app" ? IC[v] : IC2[key + v]}</span>` : ""}</button>`,
    )
    .join("");
}

// Keep the original model preferences and interpolation for all valid inputs.
function chooseReader(familyCode) {
  const d = $("dist").valueAsNumber,
    width = $("fov").valueAsNumber,
    type = $("ctype").value,
    quality = $("cq").value;
  const ocr = S.app === "O",
    verifier = S.app === "V";
  const column = verifier
    ? type === "1D"
      ? 3
      : 4
    : (type === "1D" ? 3 : 5) + (quality === "D" ? 1 : 0);
  const fits = [];
  for (const key of Object.keys(verifier ? VT : T)) {
    const [s, l] = key.split("-"),
      row = look(key, d);
    if (!row || row[1] < width) continue;
    const px = ocr
      ? ($("chh").valueAsNumber * (s === "023M" ? 1200 : 2048)) / row[2]
      : 0;
    const margin = $("csize").valueAsNumber / row[column];
    if (ocr ? px < (quality === "D" ? 30 : 20) : margin < 1) continue;
    fits.push({
      pn: "VHV5-F000" + l + s + "-" + familyCode,
      l,
      s,
      fw: row[1],
      fh: row[2],
      px,
      margin,
    });
  }
  const preferred = ocr ? "050M" : "023M";
  return (
    fits.sort(
      (a, b) =>
        (b.s === preferred) - (a.s === preferred) ||
        (ocr ? a.fw - b.fw : b.margin - a.margin),
    )[0] || null
  );
}

function accParts(fm, measurementOnly) {
  const p = [],
    len = $("len").value;

  if (!measurementOnly)
    $("s-vlt").innerHTML =
      '<div class="chips">' +
      [
        ["builtin", "Built-in lighting", ""],
        [
          "LM150-625",
          "Single bar light",
          S.app !== "V" ? "" : "1D label verification",
        ],
        [
          "LM150-625-151318-KIT",
          'Quad bar light kit<sup style="font-size:.6em">*</sup>',
          (S.app !== "V" ? "" : "2D label / DPM verification<br>") +
            '<span style="font-size:.8em">*includes mounting and cables</span>',
        ],
      ]
        .map(
          ([v, n, s]) =>
            `<button class="chip" data-acc="vlt" data-v="${v}" aria-pressed="${$("vlt").value === v}" ${v === "LM150-625" && S.app === "V" && $("ctype").value === "2D" && $("cq").value === "D" ? "disabled" : ""}>${n}<small>${s}</small></button>`,
        )
        .join("") +
      "</div>" +
      (() => {
        const m = {
          builtin:
            S.app === "V"
              ? [
                  "./images/verification.jpeg",
                  "VHV5 mounted at an angle using its built-in lighting for DPM verification",
                ]
              : ["./images/builtin.jpeg", "VHV5 with its built-in lights on"],
          "LM150-625": [
            "./images/single.jpeg",
            "Single bar light mounted beside the VHV5",
          ],
          "LM150-625-151318-KIT": [
            "./images/quad.jpeg",
            "Quad bar light kit: four bar lights on a square frame",
          ],
        }[$("vlt").value];
        return m ? `<img class="vimg" src="${m[0]}" alt="${m[1]}">` : "";
      })();

  if (fm && S.app === "O")
    p.push([
      "LIC-0801-010",
      "Smart OCR upgrade license (.LIC file), requires VHV5 firmware V1.3",
    ]);
  if (fm) {
    const v = $("vlt").value;
    if (v === "LM150-625")
      p.push([
        "LM150-625",
        "Single bar light, 45° (ISO 15416 1D label verification)",
      ]);
    if (v === "LM150-625-151318-KIT")
      p.push([
        "LM150-625-151318-KIT",
        "Quad bar light kit, 45° (ISO 15415 2D label / DPM verification)",
      ]);
  }
  if ($("pwr").value === "24" && $("iolen").value)
    p.push([
      `V430-W8-${$("iolen").value}`,
      `M12 to flying leads cable: 24 V power, IO, RS-232, ${$("iolen").value.replace("M", " m")}`,
    ]);
  if ($("eth").value && len)
    p.push([
      `${$("eth").value.replace(/-/g, "")}${len}`,
      "X-Code to RJ45 Ethernet cable, " + len.replace("M", " m"),
    ]);
  if ($("mnt").value && $("mnt").value !== "none")
    p.push([$("mnt").value, $("mnt").selectedOptions[0].text]);

  if (S.app === "V" && $("cal").value)
    p.push([
      $("cal").value,
      $("cal").value === "98-000265-01"
        ? "Calibration card kit, NIST-certified (for ISO verification)"
        : "Calibration card kit, standard (for ISO verification)",
    ]);
  if (fm?.acc && S.app !== "V") p.splice(S.app === "O" ? 1 : 0, 0, fm.acc);
  return p;
}

const accessoryPhotos = {
  24: ["./images/power.jpeg", "24 VDC and IO flying lead cable"],

  "FHV-VNB2": ["./images/straight.jpeg", "Straight Ethernet cable"],
  "FHV-VNLB2": ["./images/angled.jpeg", "Right-angle Ethernet cable"],

  "98-000265-01": ["./images/nist.jpeg", "NIST-certified calibration card"],
  "98-000265-02": ["./images/standard.jpeg", "Standard calibration card"],

  "VHV5-AM0": ["./images/bracket.jpeg", "L-bracket mounting kit"],
  "VHV5-AM1": ["./images/mount.jpeg", "Universal mounting block"],
  none: ["./images/reader-only.jpeg", "VHV5 reader only"],
};
function render(measurementOnly = false) {
  const focused = document.activeElement?.dataset;
  const ocr = S.app === "O",
    verifier = S.app === "V";
  const fm = family(S.app, S.light, S.pol);
  const error = validate();
  const ready = fm && !error && $("ctype").value && $("cq").value;
  current = ready ? chooseReader(fm.f) : null;
  noFit = !!ready && !current;
  if (current) lastBest = current;
  syncLighting();
  guide();
  if (!measurementOnly) {
    chips("s-app", "app", APP, () => false);
    chips(
      "s-light",
      "light",
      verifier ? [["R", "Red", ""], LIGHT[1]] : LIGHT,
      () => false,
    );
    chips(
      "s-pol",
      "pol",
      verifier ? [["N", "No", "Verification requires no polarizer"]] : POL,
      () => false,
    );
    $("s-pol").style.gridTemplateColumns = verifier ? "1fr" : "";
    $("quality").textContent = ocr ? "Character contrast" : "Label / DPM";
    $("cq").options[1].textContent = ocr ? "High contrast" : "Label";
    $("cq").options[2].textContent = ocr ? "Low contrast" : "DPM";

    for (const id of ["lt", "ls", "sizeimg"])
      $(id).style.display = ocr ? "none" : "";
    $("lch").style.display = ocr ? "" : "none";
  }
  const hint = ocr
    ? "High contrast requires 20 pixels of character height. Low contrast requires 30."
    : "";
  $("s4hint").textContent =
    error ||
    (noFit
      ? "No model fits. Check distance, field width and " +
        (ocr ? "character height." : "element size.")
      : hint);
  fovFig(!error);
  const accNow = accParts(fm, measurementOnly);
  const B = $("best");
  B.className = current ? "best" : "best none";
  if (!current) {
    B.innerHTML =
      "<p><b>" +
      (noFit ? "No model fits" : "Recommended part numbers") +
      "</b></p><p>" +
      esc(
        error ||
          (noFit
            ? "Adjust the measurements in step 4."
            : "Complete steps 1 through 4 to see a reader."),
      ) +
      "</p>";
  } else {
    const b = current;

    B.innerHTML = `<p><b>Recommended part numbers</b></p><div class="prow" style="margin-top:8px"><div><b>${b.pn}</b><span>VHV5-F reader: ${LENS[b.l]} lens, ${SENS[b.s]}. Field of view ≈ ${Math.round(b.fw)} × ${Math.round(b.fh)} mm at ${$("dist").value} mm.</span></div></div>`;
  }

  if (!measurementOnly) {
    const AG = [
      [
        "pwr",
        "Power",
        [
          [
            "24",
            "24 VDC &amp; IO<small>" +
              (/^LM150/.test($("vlt").value)
                ? "necessary for lighting connection"
                : "flying lead cable") +
              "</small>",
          ],
          ...(/^LM150/.test($("vlt").value)
            ? []
            : [["poe", "PoE<small>Ethernet powered</small>"]]),
        ],
      ],
      [
        "iolen",
        "Power cable length",
        [
          ["3M", "3 m"],
          ["5M", "5 m"],
          ["10M", "10 m"],
        ],
      ],
      [
        "eth",
        "Ethernet cable",
        [
          ["FHV-VNB2", "Straight"],
          ["FHV-VNLB2", "Right-angle"],
        ],
      ],
      [
        "len",
        "Ethernet cable length",
        [
          ["2M", "2 m"],
          ["3M", "3 m"],
          ["5M", "5 m"],
          ["10M", "10 m"],
          ["20M", "20 m"],
        ],
      ],
      [
        "mnt",
        "Mounting",
        [
          ["VHV5-AM1", "Universal mounting block"],
          ["VHV5-AM0", "L-bracket"],
          ["none", "VHV5 only"],
        ],
      ],
      [
        "cal",
        "Calibration card",
        [
          ["98-000265-02", "Standard"],
          ["98-000265-01", "NIST-certified"],
        ],
      ],
    ];
    $("s-acc").innerHTML = AG.filter(
      ([id]) =>
        (id !== "iolen" || $("pwr").value !== "poe") &&
        (id !== "cal" || S.app === "V"),
    )
      .map(
        ([id, t, o]) =>
          `<div class="ag ag-${id}"><h3>${t}</h3><div class="chips">${o.map(([v, n]) => `<button class="chip" data-acc="${id}" data-v="${v}" aria-pressed="${$(id).value === v}" ${(id === "len" && !$("eth").value) || (id === "iolen" && $("pwr").value !== "24") || (id === "pwr" && v === "poe" && /^LM150/.test($("vlt").value)) ? "disabled" : ""}>${n}</button>`).join("")}</div></div>`,
      )
      .join("");
    for (const id of ["pwr", "eth", "cal", "mnt"]) {
      const group = document.querySelector(".ag-" + id);
      const photo = accessoryPhotos[$(id).value];
      if (!group || !photo) continue;
      const image = new Image();
      image.src = photo[0];
      image.alt = photo[1];
      image.className = "vimg";
      group.classList.add("agimg");
      group.append(image);
    }
  }
  document.querySelectorAll("#s-acc .subarrow").forEach((el) => el.remove());
  {
    const pw = $("pwr").value,
      s6 = pw || $("eth").value || $("len").value || $("mnt").value;
    const nx = [
      ["iolen", pw === "24" && !$("iolen").value],
      ["len", !!$("eth").value && !$("len").value],
      ["pwr", !pw],
      ["eth", !$("eth").value],
      ["mnt", !$("mnt").value],
    ].find((o) => o[1]);
    if (nextStep === 5 && s6 && nx) {
      const g = [...document.querySelectorAll("#s-acc .ag")].find((x) =>
        x.querySelector(`[data-acc="${nx[0]}"]`),
      );
      if (g)
        g.querySelector("h3").insertAdjacentHTML(
          "beforeend",
          `<span class="startarrow subarrow"><svg viewBox="0 0 34 20" aria-hidden="true"><path d="M32 10H6M13 2L4 10l9 8" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>`,
        );
    }
  }

  if (current) {
    B.insertAdjacentHTML(
      "beforeend",
      '<div class="plist">' +
        accNow
          .map(
            ([p, d]) =>
              `<div class="prow"><div><b>${esc(p)}</b><span>${esc(d)}</span></div></div>`,
          )
          .join("") +
        '<div class="bar" style="justify-content:flex-end;align-items:center"><span class="chk">*Missing selections</span><button ' +
        (nextStep === -1 ? "" : "disabled") +
        ' class="cp" style="padding:8px 14px" data-pn="' +
        esc([current.pn].concat(accNow.map((a) => a[0])).join("\n")) +
        '">Copy parts list</button></div></div>',
    );
  }
  if (focused?.v) {
    const attr = focused.acc ? "acc" : "k";
    document
      .querySelector(
        "[data-" +
          attr +
          '="' +
          focused[attr] +
          '"][data-v="' +
          focused.v +
          '"]',
      )
      ?.focus({ preventScroll: true });
  }
}

async function copy(txt, el, label) {
  try {
    await navigator.clipboard.writeText(txt);
    el.textContent = label;
  } catch (e) {
    el.textContent = "Copy blocked. Select the part numbers to copy them.";
  }
  setTimeout(() => (el.textContent = ""), 2500);
}
document.addEventListener("click", (e) => {
  const c = e.target.closest(".chip");
  if (c && c.dataset.acc) {
    const s = $(c.dataset.acc),
      v = c.dataset.v;
    if (
      s.value === v &&
      (/len$/.test(s.id) ||
        s.id === "cal" ||
        (s.id === "pwr" && $("vlt").value.startsWith("LM150")))
    )
      return;
    s.value = s.value === v ? "" : v;
    if (s.id === "pwr") $("iolen").value = "";
    if (s.id === "eth" && !s.value) $("len").value = "";
    render();
    return;
  }
  if (c) {
    const k = c.dataset.k,
      v = c.dataset.v;
    if (S[k] === v) return;
    S[k] = v;
    if (k === "app") {
      lastBest = null;
      manualWidth = false;
      touched = false;
    }
    if (S.app === "O" && S.light && (k === "light" || k === "app") && !S.pol)
      S.pol = "Y";
    if (k === "app") $("vlt").value = "";
    if (k === "app" && v === "V") {
      S.light = "R";
      S.pol = "N";
      $("dist").value = "100";
      $("fov").value = "80";
      $("csize").value = "15";
      $("dist").classList.add("pre");
      $("fov").classList.add("pre");
      $("ctype").value = "";
      $("cq").value = "";
    } else if (k === "app") {
      $("csize").value = "10";
      $("chh").value = "3";
      $("chh").classList.add("pre");
      $("dist").value = "250";
      $("fov").value = "200";
      $("dist").classList.add("pre");
      $("fov").classList.add("pre");
      $("ctype").value = v === "X" ? "" : "1D";
      $("cq").value = "";
    }
    render();
    return;
  }
  const b = e.target.closest(".cp[data-pn]");
  if (b && document.body.classList.contains("alldone"))
    copy(b.dataset.pn, $("msg"), "Parts list copied");
});

for (const id of ["dist", "fov", "chh", "csize"]) {
  $(id).addEventListener("input", () => {
    touched = true;
    $(id).classList.remove("pre");
    if (id === "fov") manualWidth = true;
    if (id === "dist" && !manualWidth) {
      const b = lastBest || { s: "050M", l: "M" };
      const row = look(b.s + "-" + b.l, $("dist").valueAsNumber);
      if (row) $("fov").value = Math.floor(row[1]);
    }
    render(true);
  });
}
for (const id of ["ctype", "cq"])
  $(id).addEventListener("change", () => {
    touched = true;
    if (S.app === "V") $("vlt").value = "";
    render();
  });

const reset = (def) => {
  lastBest = null;
  manualWidth = false;
  touched = def;
  for (const i of ["dist", "fov", "chh"]) $(i).classList.toggle("pre", !def);
  S = def
    ? { app: "X", light: "R", pol: "N" }
    : { app: "", light: "", pol: "" };
  const D = {
    dist: "250",
    fov: "200",
    ctype: "2D",
    cq: "L",
    csize: "10",
    pwr: "24",
    eth: "FHV-VNB2",
    len: "3M",
    iolen: "3M",
    mnt: "VHV5-AM1",
    chh: "3",
    cal: "98-000265-02",
  };
  for (const i in D) $(i).value = D[i];
  $("vlt").value = def ? "builtin" : "";
  if (!def)
    for (const i of ["pwr", "eth", "mnt", "len", "iolen", "ctype", "cq"])
      $(i).value = "";
  render();
  $("msg").textContent = def
    ? "Example barcode reading BOM loaded"
    : "Selections cleared";
  setTimeout(() => ($("msg").textContent = ""), 2500);
};
$("clearall").addEventListener("click", () => reset(false));
$("defall").addEventListener("click", () => reset(true));

render();
