(() => {
  const st = document.createElement("style");
  st.textContent = `
.guia{position:relative;max-width:920px;margin-top:5vh;padding:clamp(22px,4vw,44px);border-radius:28px;background:#0d0f16;border:1px solid rgba(255,255,255,.08)}
.guia-barra{height:4px;border-radius:2px;background:rgba(255,255,255,.1);overflow:hidden;margin-bottom:clamp(22px,3vw,34px)}
.guia-barra span{display:block;height:100%;width:0;background:var(--mandarina);transition:width .45s cubic-bezier(.23,1,.32,1)}
.guia-paso{min-height:300px}
.guia-paso.entra{animation:guiaEntra .35s cubic-bezier(.23,1,.32,1)}
@keyframes guiaEntra{from{opacity:0;transform:translateX(18px)}to{opacity:1;transform:none}}
.guia fieldset{border:0;margin:0;padding:0;min-width:0}
.guia legend{padding:0;font-weight:800;font-size:clamp(26px,3vw,40px);line-height:1.02;letter-spacing:-.035em;outline:none}
.guia .sub{margin:10px 0 0;color:var(--claro);font-size:clamp(15px,1.3vw,17px)}
.guia-ops{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:24px}
.guia-ops.chicas{grid-template-columns:repeat(3,minmax(0,1fr))}
.guia-op{position:relative;display:block;cursor:pointer}
.guia-op input{position:absolute;opacity:0;width:1px;height:1px}
.guia-op span{display:block;height:100%;padding:18px 48px 18px 20px;border-radius:18px;border:1.5px solid rgba(255,255,255,.14);background:rgba(255,255,255,.03);transition:border-color .15s,background-color .15s,transform .15s cubic-bezier(.23,1,.32,1)}
.guia-op b{display:block;font-weight:800;font-size:clamp(19px,1.8vw,24px);letter-spacing:-.02em;line-height:1.1}
.guia-op small{display:block;margin-top:6px;color:#a5a8b6;font-size:14.5px;line-height:1.35}
.guia-ops.chicas .guia-op span{padding:14px 40px 14px 16px}.guia-ops.chicas .guia-op b{font-size:16px;font-weight:700;letter-spacing:0}
.guia-op span::after{content:"";position:absolute;top:18px;right:18px;width:20px;height:20px;border-radius:50%;border:1.5px solid rgba(255,255,255,.3);box-sizing:border-box}
.guia-ops.chicas .guia-op span::after{top:15px;right:14px}
.guia-op input[type=radio] + span::after{border-radius:50%}
.guia-op input:checked + span{border-color:var(--mandarina);background:rgba(255,122,61,.08)}
.guia-op input:checked + span::after{border-color:var(--mandarina);background:var(--mandarina) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M5.5 10.5l3 3 6-7' fill='none' stroke='%230B0B0F' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/100% no-repeat}
.guia-op:hover span{border-color:rgba(255,255,255,.32)}
.guia-op input:focus-visible + span{outline:3px solid #fff;outline-offset:3px}
.guia-op:active span{transform:scale(.985)}
.guia .extra{margin-top:28px}.guia .extra h4{margin:0;font-size:18px;font-weight:800}
.guia-campos{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:24px}
.guia-campos label{display:flex;flex-direction:column;gap:7px;font-weight:700;font-size:15px}
.guia-campos label small{font-weight:500;color:#8e91a0}
.guia-campos .ancho{grid-column:1/-1}
.guia-campos input,.guia-campos textarea,.guia-msj textarea{font:500 16px/1.4 Figtree,system-ui,sans-serif;color:#fff;background:rgba(255,255,255,.05);border:1.5px solid rgba(255,255,255,.14);border-radius:14px;padding:13px 15px;resize:vertical}
.guia-campos input:focus,.guia-campos textarea:focus,.guia-msj textarea:focus{outline:none;border-color:var(--mandarina)}
.guia-campos .mal{border-color:#ff5a5a}
.guia-msj{margin-top:22px;padding:16px;border-radius:22px;background:#e9e2d6}
.guia-msj textarea{width:100%;box-sizing:border-box;min-height:230px;background:#fff;color:#0B0B0F;border:0;border-radius:16px 16px 16px 4px;box-shadow:0 1px 1px rgba(0,0,0,.12)}
.guia-msj textarea:focus{box-shadow:0 0 0 2px var(--mandarina)}
.guia .nota{margin:12px 0 0;color:#8e91a0;font-size:14px}
.guia-nav{display:flex;align-items:center;gap:14px;margin-top:28px}
.guia-atras{all:unset;cursor:pointer;color:#a5a8b6;font-weight:700;padding:10px 4px}
.guia-atras:hover{color:#fff}.guia-atras[hidden]{display:none}
.guia-atras:focus-visible,.guia-seguir:focus-visible{outline:3px solid #fff;outline-offset:3px;border-radius:999px}
.guia-aviso{flex:1;color:#ffb38a;font-size:14.5px}
.guia-seguir{all:unset;cursor:pointer;display:inline-flex;align-items:center;min-height:54px;padding:0 30px;border-radius:999px;background:var(--mandarina);color:var(--negro);font-weight:800;font-size:17px;transition:transform .15s cubic-bezier(.23,1,.32,1),opacity .2s}
.guia-seguir:active{transform:scale(.97)}
@media (max-width:640px){.guia-nav{min-height:76px}.guia-aviso{flex:1 1 100%;min-height:22px;order:3}.guia-ops,.guia-ops.chicas{grid-template-columns:1fr}.guia-campos{grid-template-columns:1fr}.guia-paso{min-height:0}.guia-nav{flex-wrap:wrap}.guia-seguir{flex:1;justify-content:center}.guia-aviso{order:3;flex-basis:100%}.guia-aviso:empty{display:none}
.guia{padding:20px 16px 0}.guia-barra{margin-bottom:18px}.guia-ops{gap:8px;margin-top:16px}
.guia-op span{padding:12px 44px 12px 14px;border-radius:14px}.guia-op b{font-size:17px}.guia-op small{margin-top:3px;font-size:14px}.guia-op span::after{top:13px;right:13px}
.guia-ops.inicio{grid-template-columns:1fr 1fr}.guia-ops.inicio small{display:none}.guia-ops.inicio .guia-op span{display:flex;align-items:center;min-height:60px;padding:8px 40px 8px 14px;box-sizing:border-box}.guia-ops.inicio .guia-op b{font-size:16px}.guia-ops.inicio .guia-op span::after{top:50%;margin-top:-10px}.guia-ops.inicio .guia-op:last-child:nth-child(odd){grid-column:1/-1}
.guia-nav{position:sticky;bottom:0;z-index:2;min-height:0;gap:8px 14px;margin:16px -16px 0;padding:12px 16px max(12px,env(safe-area-inset-bottom));background:#0d0f16;border-top:1px solid rgba(255,255,255,.08);border-radius:0 0 28px 28px}}
`;
  document.head.append(st);
})();
{
  let mensaje2 = function() {
    const l = [`¡Hola VIRA! Soy ${r.nombre}, de ${r.negocio}.`, r.etapa ? r.etapa + "." : "", ""];
    const elegidos = SERVICIOS.filter((s) => r.que.includes(s.id));
    if (elegidos.length) {
      l.push("Lo que necesito:");
      for (const s of elegidos) {
        const d = r.det[s.id] || [];
        let t = `• ${s.t}: ` + (d.length ? d.join(", ").toLowerCase() : "todavía no sé qué en detalle");
        if (s.id === "redes" && r.frec && r.frec !== "No sé todavía") t += ` (${r.frec} publicaciones por semana)`;
        l.push(t + ".");
      }
    } else l.push("Todavía no sé bien qué necesito: quiero que me asesoren.");
    if (PRESUPUESTO && r.plata) l.push("", `Presupuesto: ${r.plata}.`);
    if (r.link) l.push("", `Mi Instagram o web: ${r.link}`);
    if (r.mas) l.push("", r.mas);
    return l.filter((x, k, a) => !(x === "" && a[k - 1] === "")).join("\n").trim();
  }, pintar2 = function(enfocar) {
    const ps = pasos(), p = ps[i];
    aviso.textContent = "";
    barra.style.width = (i + 1) / ps.length * 100 + "%";
    barra.parentNode.setAttribute("aria-valuenow", i + 1);
    barra.parentNode.setAttribute("aria-valuemax", ps.length);
    atras.hidden = i === 0;
    seguir.textContent = p === "mensaje" ? "Escribinos por WhatsApp" : "Seguir";
    let h = "";
    if (p === "que") h = `<fieldset><legend tabindex="-1">¿Qué necesitás?</legend><p class="sub">Elegí todo lo que te sirva. Después vemos el detalle.</p><div class="guia-ops inicio">${SERVICIOS.map((s) => op("checkbox", "que", s.id, s.t, s.d, r.que.includes(s.id))).join("")}${op("checkbox", "que", "nose", "No sé por dónde empezar", "Te ayudamos a ver qué te conviene.", r.que.includes("nose"))}</div></fieldset>`;
    else if (p === "etapa") h = `<fieldset><legend tabindex="-1">¿En qué momento está tu negocio?</legend><div class="guia-ops">${ETAPAS.map((e) => op("radio", "etapa", e, e, "", r.etapa === e)).join("")}</div></fieldset>`;
    else if (p === "plata") h = `<fieldset><legend tabindex="-1">¿Tenés un presupuesto pensado?</legend><p class="sub">Es para orientarnos: lo vemos juntos por WhatsApp.</p><div class="guia-ops">${RANGOS.map((e) => op("radio", "plata", e, e, "", r.plata === e)).join("")}</div></fieldset>`;
    else if (p === "datos") h = `<fieldset><legend tabindex="-1">Contanos de vos.</legend><div class="guia-campos">
      <label>Tu nombre<input name="nombre" autocomplete="given-name" value="${esc(r.nombre)}"></label>
      <label>Tu negocio<input name="negocio" autocomplete="organization" placeholder="Qué hacés y dónde" value="${esc(r.negocio)}"></label>
      <label class="ancho">Instagram o web <small>(si tenés)</small><input name="link" placeholder="@tunegocio" value="${esc(r.link)}"></label>
      <label class="ancho">Algo más <small>(si querés)</small><textarea name="mas" rows="3" placeholder="Fechas, ideas, lo que te parezca importante">${esc(r.mas)}</textarea></label></div></fieldset>`;
    else if (p === "mensaje") {
      r.msj = mensaje2();
      h = `<fieldset><legend tabindex="-1">Tu mensaje está listo.</legend><p class="sub">Revisalo y cambiá lo que quieras. Se abre WhatsApp con este texto para que lo mandes.</p><div class="guia-msj"><textarea name="msj" aria-label="Mensaje para WhatsApp">${esc(r.msj)}</textarea></div></fieldset>`;
    } else {
      const s = SERVICIOS.find((x) => x.id === p), d = r.det[s.id] || [];
      h = `<fieldset><legend tabindex="-1">${s.t}: ¿qué necesitás?</legend><p class="sub">${s.nota ? esc(s.nota) + " " : ""}Marcá lo que te interesa. Si no sabés, seguí igual.</p><div class="guia-ops">${s.det.map(([x, e]) => op("checkbox", "det", x, x, e, d.includes(x))).join("")}</div>` + (s.extra ? `<div class="extra"><h4>${s.extra.q}</h4><div class="guia-ops chicas">${s.extra.ops.map((x) => op("radio", "frec", x, x, "", r.frec === x)).join("")}</div></div>` : "") + "</fieldset>";
    }
    caja.innerHTML = h;
    caja.classList.remove("entra");
    void caja.offsetWidth;
    caja.classList.add("entra");
    if (enfocar) caja.querySelector("legend").focus({ preventScroll: true });
    caja.style.minHeight = angosto.matches ? "" : Math.max(parseFloat(caja.style.minHeight) || 0, caja.offsetHeight) + "px";
    if (enfocar) {
      const g = caja.closest(".guia").getBoundingClientRect();
      if (g.top < 70 || g.bottom > innerHeight - 10) caja.closest(".guia").scrollIntoView({ block: "center", behavior: "auto" });
    }
  }, guardar2 = function() {
    const p = pasos()[i], v = (n) => [...caja.querySelectorAll(`[name="${n}"]:checked`)].map((x) => x.value);
    if (p === "que") {
      r.que = v("que");
      if (r.que.includes("nose") && r.que.length > 1) r.que = r.que.filter((q) => q !== "nose");
    } else if (p === "etapa") r.etapa = v("etapa")[0] || "";
    else if (p === "plata") r.plata = v("plata")[0] || "";
    else if (p === "datos") for (const n of ["nombre", "negocio", "link", "mas"]) r[n] = caja.querySelector(`[name="${n}"]`).value.trim();
    else if (p === "mensaje") r.msj = caja.querySelector('[name="msj"]').value.trim();
    else if (SERVICIOS.some((s) => s.id === p)) {
      r.det[p] = v("det");
      if (p === "redes") r.frec = v("frec")[0] || "";
    }
  }, valido2 = function() {
    const p = pasos()[i];
    if (p === "que" && !r.que.length) return "Elegí al menos una opción.";
    if (p === "etapa" && !r.etapa) return "Elegí una opción.";
    if (p === "datos") {
      for (const n of ["nombre", "negocio"]) caja.querySelector(`[name="${n}"]`).classList.toggle("mal", !r[n]);
      if (!r.nombre || !r.negocio) {
        caja.querySelector(".mal").focus();
        return "Poné tu nombre y tu negocio.";
      }
    }
    if (p === "mensaje" && !r.msj) return "El mensaje quedó vacío.";
    return "";
  };
  var mensaje = mensaje2, pintar = pintar2, guardar = guardar2, valido = valido2;
  const PRESUPUESTO = false, RANGOS = ["Todavía no sé"];
  const SERVICIOS = [
    { id: "marca", t: "Marca", d: "Nombre, logo, colores y todo lo que hace que te reconozcan.", det: [["Logo", "El símbolo y la forma de escribir tu nombre."], ["Colores y tipografías", "La paleta y las letras que usa tu marca en todo."], ["Manual de marca", "Una guía con las reglas para usar tu marca siempre igual: logo, colores, letras y ejemplos."], ["Diseño del cartel o la fachada", "Cómo se ve tu local por fuera, listo para mandar a hacer."], ["Diseño de papelería", "Tarjetas, etiquetas, bolsas y lo que entregás en mano."], ["Diseño de packaging", "Cajas, envases o envoltorios de tus productos."]], nota: "Nosotros hacemos el diseño. La impresión o la fabricación quedan por tu cuenta." },
    { id: "carteles", t: "Carteles y folletos", d: "Que el barrio y la gente que buscás se entere.", det: [["Diseño de carteles o vía pública", "Afiches y carteles para la calle, listos para imprimir."], ["Diseño de folletos", "Para repartir o dejar en el mostrador."], ["Piezas de lanzamiento", "Un conjunto de diseños para abrir o presentar algo nuevo."]], nota: "Nosotros hacemos el diseño. La impresión queda por tu cuenta." },
    { id: "redes", t: "Redes", d: "El plan y el diseño para que tus redes se vean bien.", nota: "Nosotros planeamos y diseñamos. Publicar y responder queda por tu cuenta.", det: [["Plan de contenido", "Qué publicar y cuándo, para que no tengas que pensarlo cada semana."], ["Diseño de posteos", "Las publicaciones que quedan en tu perfil."], ["Diseño de historias", "Piezas para lo que se ve por 24 horas."], ["Diseño para reels", "Portadas, textos y gráficos para tus videos cortos."], ["Plantillas editables", "Diseños base para que armes tus publicaciones vos."]], extra: { q: "¿Cuántas publicaciones por semana te imaginás?", ops: ["1 o 2", "3 o 4", "5 o más", "No sé todavía"] } },
    { id: "web", t: "Web", d: "Que te encuentren y te escriban desde el celular.", det: [["Una página para presentar mi negocio", "Quiénes son, qué hacen y cómo escribirles."], ["Tienda online", "Para vender tus productos por internet."], ["Agenda o reservas", "Que tus clientes reserven un horario solos."], ["Renovar la web que ya tengo", "Le damos una vuelta al diseño de tu web actual."]] }
  ];
  const ETAPAS = ["Estoy por abrir mi negocio", "Tengo un negocio pero todavía no tengo marca", "Tengo marca y quiero renovarla", "Ya tengo todo armado y quiero crecer"];
  const angosto = matchMedia("(max-width:640px)");
  const $ = (id) => document.getElementById(id), caja = $("guia-paso"), barra = $("guia-avance"), atras = $("guia-atras"), seguir = $("guia-seguir"), aviso = $("guia-aviso");
  const r = { que: [], det: {}, frec: "", etapa: "", plata: "", nombre: "", negocio: "", link: "", mas: "", msj: "" };
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  let i = 0;
  const pasos = () => ["que", ...r.que.filter((q) => q !== "nose"), "etapa", ...PRESUPUESTO ? ["plata"] : [], "datos", "mensaje"];
  const op = (tipo, nombre, valor, titulo, desc, marcado) => `<label class="guia-op"><input type="${tipo}" name="${nombre}" value="${esc(valor)}"${marcado ? " checked" : ""}><span><b>${esc(titulo)}</b>${desc ? `<small>${esc(desc)}</small>` : ""}</span></label>`;
  seguir.addEventListener("click", () => {
    guardar2();
    const e = valido2();
    if (e) {
      aviso.textContent = e;
      return;
    }
    if (pasos()[i] === "mensaje") {
      aviso.textContent = "Abriendo WhatsApp…";
      window.VIRA.abrirWhatsApp(r.msj);
      return;
    }
    i = Math.min(i + 1, pasos().length - 1);
    pintar2(true);
  });
  atras.addEventListener("click", () => {
    guardar2();
    i = Math.max(0, i - 1);
    pintar2(true);
  });
  caja.addEventListener("change", () => {
    aviso.textContent = "";
  });
  caja.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.tagName === "INPUT" && e.target.type === "text" || e.key === "Enter" && e.target.tagName === "INPUT" && !e.target.type) {
      e.preventDefault();
      seguir.click();
    }
  });
  const medirTodo = () => {
    const gq = r.que, gi = i, gm = r.msj;
    let mx = 0;
    caja.style.minHeight = "";
    if (angosto.matches) return;
    for (const q of [[], ["marca"], ["carteles"], ["redes"], ["web"]]) {
      r.que = q;
      const n = pasos().length;
      for (let k = 0; k < n; k++) {
        i = k;
        pintar2(false);
        caja.style.minHeight = "";
        mx = Math.max(mx, caja.offsetHeight);
      }
    }
    r.que = gq;
    r.msj = gm;
    i = gi;
    pintar2(false);
    caja.style.minHeight = mx + "px";
  };
  pintar2(false);
  medirTodo();
  let anchoMedido = innerWidth;
  addEventListener("resize", () => {
    if (innerWidth !== anchoMedido) {
      anchoMedido = innerWidth;
      medirTodo();
    }
  });
}
