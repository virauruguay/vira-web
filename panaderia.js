// La panadería se da vuelta con el scroll. Un solo número (p, de 0 a 1) decide todo el cuadro,
// así que funciona igual para adelante, para atrás o saltando a un paso.
(() => {
  const sec = document.getElementById("que-hacemos");
  const $ = (id) => document.getElementById(id);

  // ---- La tienda del celular anda de verdad ----
  const tienda = sec.querySelector(".qh-tienda"), chat = tienda.querySelector(".qh-chat"), pedir = tienda.querySelector(".qh-pedir");
  const pedido = () => [...tienda.querySelectorAll("li")].map((li) => [+li.querySelector("output").textContent, li.dataset.n.toLowerCase()]).filter(([n]) => n);
  const refrescar = () => { pedir.textContent = pedido().length ? "Pedí por WhatsApp" : "Elegí algo rico"; };
  tienda.querySelectorAll("li").forEach((li) => {
    const o = li.querySelector("output");
    li.querySelector(".mas").onclick = () => { o.textContent = Math.min(12, +o.textContent + 1); refrescar(); };
    li.querySelector(".menos").onclick = () => { o.textContent = Math.max(0, +o.textContent - 1); refrescar(); };
  });
  pedir.onclick = () => {
    const ps = pedido();
    if (!ps.length) return;
    chat.querySelector(".yo").textContent = "¡Hola! Quiero:\n" + ps.map(([n, t]) => `${n} × ${t}`).join("\n");
    chat.classList.add("ver");
    chat.querySelector("button").focus({ preventScroll: true });
  };
  chat.querySelector("button").onclick = () => { chat.classList.remove("ver"); pedir.focus({ preventScroll: true }); };

  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  sec.classList.add("anda");

  const tramo = (p, a, b) => Math.min(Math.max((p - a) / (b - a), 0), 1);
  const suave = (x) => x < .5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2;
  const sale = (x) => 1 - (1 - x) ** 4;
  const rebote = (x) => x >= 1 ? 1 : 1 + 2.2 * (x - 1) ** 3 + 1.2 * (x - 1) ** 2;
  const mez = (a, b, k) => a + (b - a) * k;

  const cam = $("qh-cam"), cartel = $("qh-cartel"), viejo = $("qh-viejo"), nuevo = $("qh-nuevo"), ola = $("qh-ola-c"), cort = $("qh-cort");
  const toldo = $("qh-toldo"), noche = $("qh-noche"), luz = $("qh-luz"), sol = $("qh-sol"), piz = $("qh-piz");
  const campo = $("qh-campo"), amar = $("qh-amar"), tel = $("qh-tel"), gira = $("qh-gira"), dorso = gira.querySelector(".dorso");
  const afiches = [...sec.querySelectorAll(".afiche")], sueltos = [...sec.querySelectorAll(".suelto")], pubs = [...sec.querySelectorAll(".pub")];
  const pasos = [...sec.querySelectorAll(".qh-paso")], botones = [...sec.querySelectorAll(".qh-pasos button")];
  const CORTES = [.055, .29, .5, .7, .9], IR = [.285, .45, .65, .84];

  // Cámara: [momento, centro x, centro y, acercamiento, ancho que tiene que entrar sí o sí]
  const CAMARA = [[0, 800, 500, .86, 840], [.05, 800, 500, .86, 840], [.12, 800, 500, 1.36, 700], [.2, 800, 500, 1.36, 700], [.27, 800, 540, 1, 800], [.35, 1406, 506, 1.5, 440], [.47, 1406, 506, 1.56, 440], [.86, 830, 520, .84, 900], [1, 830, 520, .8, 900]];
  const escena = sec.querySelector(".qh-escena");
  let ancho = 1000;
  const camara = (p) => {
    let i = 0;
    while (i < CAMARA.length - 2 && p > CAMARA[i + 1][0]) i++;
    const a = CAMARA[i], b = CAMARA[i + 1], k = suave(tramo(p, a[0], b[0]));
    const z = (c) => Math.min(c[3], ancho / c[4]);
    return [mez(a[1], b[1], k), mez(a[2], b[2], k), mez(z(a), z(b), k)];
  };

  let paso = -1;
  const pintar = (p) => {
    const [cx, cy, z] = camara(p);
    cam.setAttribute("transform", `translate(800 500) scale(${z.toFixed(4)}) translate(${-cx.toFixed(1)} ${-cy.toFixed(1)})`);

    // 1. Marca: el cartel da una vuelta y media, y el color sale de ahí
    const v = suave(tramo(p, .1, .2)) * 3 * Math.PI, cos = Math.cos(v);
    cartel.setAttribute("transform", `scale(1 ${Math.max(.02, Math.abs(cos)).toFixed(3)})`);
    viejo.style.display = cos > 0 ? "" : "none";
    nuevo.style.display = cos > 0 ? "none" : "";
    ola.setAttribute("r", (suave(tramo(p, .17, .26)) * 900).toFixed(0));
    cort.setAttribute("transform", `scale(1 ${(1 - suave(tramo(p, .2, .27))).toFixed(3)})`);
    const t = sale(tramo(p, .23, .28));
    toldo.setAttribute("transform", `translate(0 540) scale(1 ${t.toFixed(3)})`);
    toldo.style.display = t ? "" : "none";
    const dia = suave(tramo(p, .2, .4));
    noche.setAttribute("opacity", (1 - dia).toFixed(3));
    luz.setAttribute("opacity", (tramo(p, .255, .285) * (1 - tramo(p, .38, .42))).toFixed(3));
    sol.setAttribute("cy", mez(420, 40, dia).toFixed(0));

    // 2. Carteles: pegatina va, pegatina viene
    afiches.forEach((a, i) => {
      const k = tramo(p, .33 + i * .025, .37 + i * .025), e = rebote(k), d = a.dataset;
      a.style.display = k ? "" : "none";
      a.setAttribute("transform", `translate(${+d.x + 84} ${+d.y + 118 + (1 - e) * 60}) rotate(${mez(+d.r + 16, +d.r, e).toFixed(2)}) scale(${mez(1.25, .84, e).toFixed(3)}) translate(-100 -140)`);
      a.setAttribute("opacity", Math.min(1, k * 4).toFixed(2));
    });
    const kp = rebote(tramo(p, .3, .34));
    piz.setAttribute("transform", `translate(1168 838) scale(1 ${Math.max(0, kp).toFixed(3)})`);

    // 3 y 4. Redes y web: campo de color, celular y panes sueltos
    const entra = suave(tramo(p, .485, .55)), va = suave(tramo(p, .89, .95));
    campo.style.transform = `translateY(${((1 - entra) * 101 + va * 101).toFixed(2)}%)`;
    campo.style.visibility = entra && va < 1 ? "visible" : "hidden";
    const te = sale(tramo(p, .52, .6));
    tel.style.transform = `translateY(${((1 - te) * 150 + suave(tramo(p, .885, .94)) * 150).toFixed(2)}%) rotate(${mez(14, 0, te).toFixed(2)}deg)`;
    tel.style.visibility = te && va < 1 ? "visible" : "hidden";
    pubs.forEach((el, i) => {
      const k = sale(tramo(p, .555 + i * .007, .595 + i * .007));
      el.style.opacity = Math.min(1, k * 2);
      el.style.transform = `scale(${mez(.7, 1, k).toFixed(3)})`;
    });
    const g = suave(tramo(p, .69, .76));
    gira.style.transform = `rotateY(${(g * 180).toFixed(1)}deg)`;
    dorso.inert = !(g === 1 && va === 0);
    amar.setAttribute("y", ((1 - g) * 1000).toFixed(0));
    sueltos.forEach((el, i) => {
      const d = el.dataset, m = (p - .68) * (i % 2 ? -520 : -820) - (g * (i % 3 - 1) * 40);
      el.setAttribute("transform", `translate(${d.x} ${(+d.y + m).toFixed(1)}) rotate(${(+d.r + (p - .6) * (i % 2 ? 260 : -200)).toFixed(1)}) scale(${d.s})`);
    });

    const n = CORTES.filter((c) => p >= c).length;
    if (n !== paso) {
      paso = n;
      sec.dataset.paso = n;
      pasos.forEach((el, i) => { el.classList.toggle("activo", i === n); el.classList.toggle("pasado", i < n); });
      botones.forEach((b, i) => b.setAttribute("aria-current", i + 1 === n));
      if (n !== 4) chat.classList.remove("ver");
    }
  };

  // El dibujo persigue al scroll con un poco de inercia; si no hay nada que mover, no gasta batería.
  let meta = 0, p = -1, pide = 0;
  const tamano = () => {
    const w = escena.clientWidth, h = escena.clientHeight;
    ancho = Math.min(1600, 1000 * w / Math.max(h, 1));
    p = -1;
    medir();
  };
  const medir = () => {
    const r = sec.getBoundingClientRect();
    meta = Math.min(Math.max(-r.top / (r.height - innerHeight), 0), 1);
    if (!pide) pide = requestAnimationFrame(cuadro);
  };
  const cuadro = () => {
    pide = 0;
    const d = meta - p;
    p = p < 0 || Math.abs(d) < .0004 || Math.abs(d) > .35 ? meta : p + d * .16;
    pintar(p);
    if (p !== meta) pide = requestAnimationFrame(cuadro);
  };
  addEventListener("scroll", medir, { passive: true });
  addEventListener("resize", tamano);
  tamano();
  botones.forEach((b, i) => b.addEventListener("click", () => {
    const r = sec.getBoundingClientRect();
    scrollTo({ top: scrollY + r.top + IR[i] * (r.height - innerHeight), behavior: "smooth" });
  }));
})();
