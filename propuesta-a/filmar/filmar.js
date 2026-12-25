// Filma la ciudad 3D cuadro por cuadro. La web no usa nada de esta carpeta: solo los videos que salen de acá.
// Uso: node filmar.js ancha|alta <carpeta de salida> <segundos previos> <duración> [fps] [escala]
// Después: ver filmar.sh, que arma el bucle y los comprime.
const { chromium } = require("playwright"), http = require("http"), fs = require("fs"), path = require("path");
const [, , cual, sal, ini = "0", dur = "13", fps = "30", esc = "1"] = process.argv;
const [W, H] = cual === "alta" ? [720, 1560] : [1600, 900], RAIZ = path.join(__dirname, "../.."), BUCLE = 12;
const cambios = [
  // la pantalla gigante se mueve con períodos que entran justos en los 12 s del bucle
  ["sx = aspecto*0.58 + sin(t*0.07)*aspecto*0.22", cual === "alta" ? "sx = aspecto*0.54 + sin(t*0.5236)*aspecto*0.04" : "sx = aspecto*0.58 + sin(t*0.5236)*aspecto*0.08"],
  ["t*0.35", "t*0.5236"], ["t*0.6), cerca", "t*0.5236), cerca"],
  [/const movil = [^\n]*/, "const movil = false;"],
  ['"img/egeo.webp"', '"egeo.webp"'], ['"../modelos/"', '"../../modelos/"'],
  ["renderer.setPixelRatio(Math.min(devicePixelRatio, movil ? 1 : 1.6))", `renderer.setPixelRatio(${esc})`],
  ["    s.add(lluvia);", ""], // la lluvia va en vivo, arriba del video
  ['      if (h.tipo !== "camina") continue;', '      if (window.__poner || h.tipo !== "camina") continue;'],
  ['        poner(h, "idle");', '        poner(h, "idle"); h.pose = ["idle"];'],
  ['        poner(h, "walk", 0.3, v / 1.4);', '        poner(h, "walk", 0.3, v / 1.4); h.pose = ["walk", 0.3, v / 1.4];'],
  ["    composer.render();", "    window.__autos = autos; window.__gente = gente; window.__pose = poner; window.__cam = camera; if (window.__dibujar) { window.__poner?.(); composer.render(); }"],
  [/requestAnimationFrame\(frame\);\n    \}|requestAnimationFrame\(frame\);\n\}\s*$/, "window.__frame = frame;\n}"],
  ["    requestAnimationFrame(frame);\n  };", "  };"]
];
const tipos = { js: "text/javascript", html: "text/html", webp: "image/webp", woff2: "font/woff2", css: "text/css" };
const srv = http.createServer((q, r) => {
  const p = path.join(RAIZ, decodeURIComponent(q.url.split("?")[0]));
  if (q.url === "/propuesta-a/filmar/") {
    r.setHeader("content-type", "text/html");
    return r.end(`<style>@font-face{font-family:Figtree;src:url(../fuentes/figtree.woff2);font-weight:300 900}@font-face{font-family:Anton;src:url(../fuentes/anton.woff2)}body{margin:0}</style><script type="importmap">{"imports":{"three":"/lib/three-0.165.0/three.module.min.js","three/addons/":"/lib/three-0.165.0/jsm/"}}</script><section id="inicio"></section><div id="grano"></div><script type="module" src="ciudad.js"></script>`);
  }
  if (!fs.existsSync(p)) { r.writeHead(404); return r.end(); }
  r.setHeader("content-type", tipos[p.split(".").pop()] || "application/octet-stream");
  if (!p.endsWith("ciudad.js")) return r.end(fs.readFileSync(p));
  let s = fs.readFileSync(p, "utf8");
  for (const [a, b] of cambios) { const n = s.replace(a, b); if (n === s) throw Error("no encontré: " + a); s = n; }
  r.end(s);
}).listen(0, async () => {
  fs.mkdirSync(sal, { recursive: true });
  const nav = await chromium.launch({ args: ["--use-gl=swiftshader", "--enable-unsafe-swiftshader"] });
  const g = await nav.newPage({ viewport: { width: W, height: H } });
  g.setDefaultTimeout(180000);
  g.on("pageerror", (e) => console.log("ERR", e.message));
  // mismo azar siempre, para que la ciudad salga siempre igual
  await g.addInitScript(() => { let s = 11; Math.random = () => (s = s * 16807 % 2147483647) / 2147483647; });
  await g.goto(`http://localhost:${srv.address().port}/propuesta-a/filmar/`);
  await g.waitForFunction(() => window.__frame);
  await g.waitForTimeout(4000); // autos y personas
  await g.evaluate(([ini]) => { window.__t = performance.now() + 1000; __frame(__t); for (let i = 0; i < ini * 30; i++) __frame(__t += 1000 / 30); }, [+ini]);
  // Ensaya 4 minutos sin dibujar y elige los 12 s con más tránsito. Lo que se vea justo en el empalme
  // queda oculto en toda la toma: así nada aparece ni desaparece de golpe cuando el video vuelve a empezar.
  console.log(cual, await g.evaluate(([fps, B, n]) => {
    const paso = 1000 / fps, log = [], ve = [];
    const cae = (q) => { q.project(__cam); return q.z < 1 && Math.abs(q.x) < 1.08; };
    for (let i = 0; i < 240 * fps; i++) {
      __frame(__t += paso);
      const ojo = __cam.position, vistos = [];
      const autos = __autos.map((a) => {
        const p = a.g.position, r = a.g.rotation.y, d = p.distanceTo(ojo);
        // varios puntos a lo largo del vehículo, con las luces de adelante
        const cerca = a.g.visible && d < 95 && [-.6, -.3, 0, .3, .6, .9].some((m) => { const q = p.clone(); q.x += Math.cos(r) * a.L * m; q.z -= Math.sin(r) * a.L * m; return cae(q); });
        vistos.push(!cerca ? 0 : d > 48 ? .01 : a.camion ? 3 : d < 30 ? 2 : 1);
        return [a.g.visible, p.x, p.z, r, a.frenos.map((m) => m.brillo ? m.brillo.opacity : m.emissiveIntensity)];
      });
      const gente = __gente.map((h) => {
        const p = h.raiz.position;
        vistos.push(h.tipo === "camina" && cae(p.clone()) ? .5 : 0);
        return [p.toArray(), h.raiz.rotation.y, h.pose];
      });
      log.push([autos, gente]); ve.push(vistos);
    }
    let mejor = { p: -1 };
    for (let i = 0; i + n <= log.length; i++) {
      const fuera = ve[i].map((_, j) => { for (let k = 0; k < 8; k++) if (ve[i + k][j] || ve[i + B * fps + k][j]) return true; return false; });
      let p = 0;
      for (let k = 0; k < B * fps; k += 4) ve[i + k].forEach((v, j) => { if (!fuera[j]) p += v; });
      if (p > mejor.p) mejor = { p, i, fuera };
    }
    const { i: i0, fuera } = mejor, A = __autos.length;
    for (let e = log.length - i0; e % (24 * fps); e++) __frame(__t += paso); // mismos semáforos que en el ensayo
    let k = i0;
    window.__poner = () => {
      const [autos, gente] = log[k++];
      autos.forEach(([v, x, z, r, f], j) => {
        const a = __autos[j]; a.g.visible = v && !fuera[j]; a.g.position.set(x, 0, z); a.g.rotation.y = r;
        a.frenos.forEach((m, h) => m.brillo ? m.brillo.opacity = f[h] : m.emissiveIntensity = f[h]);
      });
      gente.forEach(([p, r, pose], j) => {
        const h = __gente[j]; if (h.tipo !== "camina") return;
        h.raiz.visible = !fuera[A + j]; h.raiz.position.fromArray(p); h.raiz.rotation.y = r; if (pose) __pose(h, ...pose);
      });
    };
    return `empieza en ${(i0 / fps).toFixed(1)} s, por segundo: ${ve.slice(i0, i0 + n).filter((_, j) => j % fps === 0).map((v) => v.reduce((s, x, j) => fuera[j] ? s : s + x, 0).toFixed(1)).join(" ")}`;
  }, [+fps, BUCLE, Math.round(dur * fps)]));
  const n = Math.round(dur * fps), t0 = Date.now();
  for (let i = 0; i < n; i++) {
    const b = await g.evaluate(([i, fps, B]) => {
      const a = i / fps / B * 2 * Math.PI; // vaivén de cámara que cierra justo en el bucle
      __fijar(21.2 + Math.sin(a) * 0.05, 1.88 + Math.sin(a * 2) * 0.02, 11.7 - Math.sin(a) * 0.025, -14.2 + Math.sin(a) * 0.35, innerHeight > innerWidth ? 12 : 9, -14.2);
      window.__dibujar = true; __frame(__t += 1000 / fps);
      return document.querySelector("canvas").toDataURL("image/jpeg", 0.96);
    }, [i, +fps, BUCLE]);
    fs.writeFileSync(path.join(sal, String(i).padStart(4, "0") + ".jpg"), Buffer.from(b.split(",")[1], "base64"));
  }
  console.log(cual, n, "cuadros", ((Date.now() - t0) / n | 0) + " ms c/u");
  await nav.close(); process.exit();
});
