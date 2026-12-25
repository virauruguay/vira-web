import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { Reflector } from "three/addons/objects/Reflector.js";
import { RectAreaLightUniformsLib } from "three/addons/lights/RectAreaLightUniformsLib.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import * as SkeletonUtils from "three/addons/utils/SkeletonUtils.js";
import { SVGLoader } from "three/addons/loaders/SVGLoader.js";
{
  let lienzo = function(w, h, f) {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    f(c.getContext("2d"), w, h);
    const t2 = new THREE.CanvasTexture(c);
    t2.colorSpace = THREE.SRGBColorSpace;
    t2.anisotropy = 8;
    t2.userData.c = c;
    return t2;
  }, dibujarSimbolo = function(x, cx, cy, alto, color) {
    x.save();
    const k = alto / SH;
    x.translate(cx - SW * k / 2, cy - SH * k / 2);
    x.scale(k, k);
    x.fillStyle = color;
    x.fill(simbolo);
    x.restore();
  }, sombra = function(w, d, padre) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), sombraMat);
    m.rotation.x = -Math.PI / 2;
    m.renderOrder = 1;
    padre.add(m);
    return m;
  }, vereda = function(sx, sz) {
    const F = 80, pl = new THREE.Shape(), V = (x, z) => [x, -z];
    pl.moveTo(...V(sx * F, sz * CALLE));
    pl.lineTo(...V(sx * (CALLE + RC), sz * CALLE));
    pl.quadraticCurveTo(...V(sx * CALLE, sz * CALLE), ...V(sx * CALLE, sz * (CALLE + RC)));
    pl.lineTo(...V(sx * CALLE, sz * F));
    pl.lineTo(...V(sx * F, sz * F));
    pl.closePath();
    const g = new THREE.ExtrudeGeometry(pl, { depth: ALTO_V, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.04, bevelSegments: 2, curveSegments: 20 });
    g.rotateX(-Math.PI / 2);
    const tx = baldosa.clone();
    tx.needsUpdate = true;
    tx.repeat.set(0.5, 0.5);
    const rl = relieve.clone();
    rl.needsUpdate = true;
    rl.repeat.set(0.5, 0.5);
    const cd = pinturaCordon.clone();
    cd.needsUpdate = true;
    cd.wrapS = cd.wrapT = THREE.RepeatWrapping;
    cd.repeat.set(0.25, 1 / ALTO_V);
    const m = new THREE.Mesh(g, [new THREE.MeshStandardMaterial({ map: tx, bumpMap: rl, bumpScale: 3, roughness: 0.32, metalness: 0.08, envMapIntensity: 1.2 }), new THREE.MeshStandardMaterial({ map: cd, roughness: 0.45, metalness: 0.05 })]);
    s.add(m);
  }, raya = function(x, z, w, d) {
    const r = new THREE.Mesh(new THREE.PlaneGeometry(w, d), pintura);
    r.rotation.x = -Math.PI / 2;
    r.position.set(x, 0.03, z);
    s.add(r);
  }, fachada = function(tipo) {
    const W = 512, H = 1024, cols = 4, filas = 6, cw = W / cols, ch = H / filas;
    const base = { piedra: ["#8a8273", "#9a9183"], ladrillo: ["#5e3328", "#6e3d30"], vidrio: ["#1a2130", "#222b3d"], oscura: ["#2a2c33", "#33353d"] }[tipo];
    const luces = [];
    const map = lienzo(W, H, (x) => {
      x.fillStyle = base[0];
      x.fillRect(0, 0, W, H);
      if (tipo === "ladrillo") {
        x.strokeStyle = "rgba(30,14,10,.35)";
        x.lineWidth = 1;
        for (let y = 0; y < H; y += 6) {
          x.beginPath();
          x.moveTo(0, y);
          x.lineTo(W, y);
          x.stroke();
          for (let k = y / 6 % 2 ? 0 : 10; k < W; k += 20) {
            x.beginPath();
            x.moveTo(k, y);
            x.lineTo(k, y + 6);
            x.stroke();
          }
        }
      }
      for (let i = 0; i < 2500; i++) {
        x.fillStyle = `rgba(${Math.random() < 0.5 ? "0,0,0" : "255,255,255"},${Math.random() * 0.05})`;
        x.fillRect(Math.random() * W, Math.random() * H, 3, 3);
      }
      for (let j = 0; j < filas; j++) {
        const y0 = j * ch;
        if (tipo === "vidrio") {
          x.fillStyle = "#2c3446";
          x.fillRect(0, y0 + ch * 0.78, W, ch * 0.22);
          for (let i = 0; i < cols; i++) {
            const gx = i * cw;
            const g = x.createLinearGradient(0, y0, 0, y0 + ch * 0.78);
            g.addColorStop(0, "#26324a");
            g.addColorStop(1, "#121826");
            x.fillStyle = g;
            x.fillRect(gx + 2, y0 + 2, cw - 4, ch * 0.78 - 2);
            x.fillStyle = "#4a5265";
            x.fillRect(gx, y0, 3, ch);
            x.fillRect(gx + cw / 2 - 1, y0, 2, ch * 0.78);
            luces.push([gx + 4, y0 + 4, cw - 8, ch * 0.74]);
          }
        } else {
          x.fillStyle = "rgba(0,0,0,.18)";
          x.fillRect(0, y0 + ch - 10, W, 4);
          for (let i = 0; i < cols; i++) {
            const wx = i * cw + cw * 0.24, wy = y0 + ch * 0.2, ww = cw * 0.52, wh = ch * 0.56;
            x.fillStyle = "rgba(0,0,0,.35)";
            x.fillRect(wx - 6, wy - 6, ww + 12, wh + 14);
            x.fillStyle = tipo === "ladrillo" ? "#d9d4c8" : "#5a5650";
            x.fillRect(wx - 4, wy - 4, ww + 8, wh + 8);
            x.fillStyle = "#0f1218";
            x.fillRect(wx, wy, ww, wh);
            x.fillStyle = tipo === "ladrillo" ? "#d9d4c8" : "#5a5650";
            x.fillRect(wx + ww / 2 - 2, wy, 4, wh);
            x.fillRect(wx, wy + wh * 0.38, ww, 3);
            x.fillStyle = "rgba(255,255,255,.18)";
            x.fillRect(wx - 8, wy + wh + 4, ww + 16, 6);
            x.fillStyle = "rgba(0,0,0,.25)";
            x.fillRect(wx - 8, wy - 14, ww + 16, 8);
            luces.push([wx, wy, ww, wh]);
          }
        }
      }
    });
    const prob = { piedra: 0.035, ladrillo: 0.04, vidrio: 0.03, oscura: 0.02 }[tipo];
    const em = lienzo(W, H, (x) => {
      x.fillStyle = "#000";
      x.fillRect(0, 0, W, H);
      for (const [wx, wy, ww, wh] of luces) {
        if (azar() > prob) continue;
        const calida = tipo === "vidrio" ? azar() < 0.35 : azar() < 0.8, k = 0.45 + azar() * 0.55;
        const c = calida ? [255, 196 + azar() * 30 | 0, 130 + azar() * 40 | 0] : [190, 214, 255];
        const g = x.createLinearGradient(0, wy, 0, wy + wh);
        g.addColorStop(0, `rgba(${c},${k * 0.55})`);
        g.addColorStop(1, `rgba(${c},${k})`);
        x.fillStyle = g;
        x.fillRect(wx, wy, ww, wh);
        if (azar() < 0.4) {
          x.fillStyle = "rgba(0,0,0,.55)";
          for (let y = wy; y < wy + wh * 0.5; y += 5) x.fillRect(wx, y, ww, 2);
        }
        if (azar() < 0.3) {
          x.fillStyle = "rgba(0,0,0,.5)";
          x.fillRect(wx + ww * azar() * 0.6, wy + wh * 0.45, ww * 0.25, wh * 0.55);
        }
        if (tipo !== "vidrio") {
          x.fillStyle = "#000";
          x.fillRect(wx + ww / 2 - 2, wy, 4, wh);
          x.fillRect(wx, wy + wh * 0.38, ww, 3);
        }
      }
    });
    return { map, em, rough: tipo === "vidrio" ? 0.12 : 0.85, metal: tipo === "vidrio" ? 0.7 : 0.02 };
  }, matFachada = function(tipo, dx = 0) {
    const f = FAC[tipo], rep = (t2) => {
      const c = t2.clone();
      c.needsUpdate = true;
      c.wrapS = c.wrapT = THREE.RepeatWrapping;
      c.repeat.set(1 / PANO_W, -1 / PANO_H);
      c.offset.set(dx, 0);
      return c;
    };
    return new THREE.MeshStandardMaterial({ map: rep(f.map), emissive: "#ffffff", emissiveMap: rep(f.em), emissiveIntensity: 1.25, roughness: f.rough, metalness: f.metal, envMapIntensity: tipo === "vidrio" ? 1.6 : 0.6 });
  }, extruir = function(shape, h, mats, y = 0) {
    const g = new THREE.ExtrudeGeometry(shape, { depth: h, bevelEnabled: false, curveSegments: 24 });
    g.rotateX(-Math.PI / 2);
    g.translate(0, y, 0);
    const m = new THREE.Mesh(g, mats);
    s.add(m);
    return m;
  }, torre = function(x0, z0, x1, z1, alto, tipo, retiros = []) {
    extruir(rect(x0, z0, x1, z1), alto, [techo, matFachada(tipo, azar())]);
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, w = Math.abs(x1 - x0), d = Math.abs(z1 - z0);
    if (tipo !== "vidrio") {
      for (const y2 of [4.6, alto - 0.2]) {
        const c = new THREE.Mesh(new THREE.BoxGeometry(w + 0.6, y2 > 5 ? 0.9 : 0.45, d + 0.6), corniza);
        c.position.set(cx, y2, cz);
        s.add(c);
      }
    }
    let y = alto, ww = w, dd = d;
    for (const [k, h, t2] of retiros) {
      ww *= k;
      dd *= k;
      extruir(rect(cx - ww / 2, cz - dd / 2, cx + ww / 2, cz + dd / 2), h, [techo, matFachada(t2 || tipo, azar())], y);
      y += h;
    }
    return y;
  }, plantaEsquina = function(sx, sz, b = ESQ + 46) {
    const a = ESQ + 0.2, pl = new THREE.Shape();
    pl.moveTo(sx * b, -sz * a);
    pl.lineTo(sx * (a + R), -sz * a);
    pl.quadraticCurveTo(sx * a, -sz * a, sx * a, -sz * (a + R));
    pl.lineTo(sx * a, -sz * b);
    pl.lineTo(sx * b, -sz * b);
    pl.closePath();
    return pl;
  }, fachadaTorre = function(bays, pisos, prob, ladrillo) {
    const pm = 26, W = bays * 3 * pm, H = pisos * 3.6 * pm;
    const ventanas = [];
    const map = lienzo(W, H, (x) => {
      x.fillStyle = ladrillo ? "#5b3a2e" : "#a39a8a";
      x.fillRect(0, 0, W, H);
      for (let i = 0; i < W * H / 90; i++) {
        x.fillStyle = `rgba(${azar() < 0.5 ? "0,0,0" : "255,255,255"},${azar() * 0.06})`;
        x.fillRect(azar() * W, azar() * H, 2 + azar() * 3, 2 + azar() * 3);
      }
      for (let j = 0; j < pisos; j++) for (let i = 0; i < bays; i++) {
        const bx = i * 3 * pm, by = j * 3.6 * pm, ww = 3 * pm * 0.62, wh = 3.6 * pm * 0.66, wx = bx + (3 * pm - ww) / 2, wy = by + 3.6 * pm * 0.14;
        x.fillStyle = ladrillo ? "#4a2e24" : "#7d766a";
        x.fillRect(wx - 3, wy + wh, ww + 6, 3.6 * pm * 0.2);
        const g = x.createLinearGradient(wx, wy, wx + ww, wy + wh);
        const r = 18 + azar() * 14;
        g.addColorStop(0, `rgb(${r},${r + 6},${r + 16})`);
        g.addColorStop(1, `rgb(${r * 0.5},${r * 0.55},${r * 0.7})`);
        x.fillStyle = g;
        x.fillRect(wx, wy, ww, wh);
        x.fillStyle = "#2a2b2f";
        x.fillRect(wx + ww / 2 - 1.5, wy, 3, wh);
        x.fillRect(wx, wy + wh * 0.22, ww, 2.5);
        x.fillStyle = "rgba(0,0,0,.45)";
        x.fillRect(wx - 3, wy - 3, ww + 6, 4);
        ventanas.push([wx, wy, ww, wh, j]);
      }
    });
    const em = lienzo(W, H, (x) => {
      x.fillStyle = "#000";
      x.fillRect(0, 0, W, H);
      const pisoOn = Array.from({ length: pisos }, () => azar() < 0.03);
      for (const [wx, wy, ww, wh, j] of ventanas) {
        const p = pisoOn[j] ? 0.75 : prob;
        if (azar() > p) continue;
        const fria = pisoOn[j] && azar() < 0.7, k = 0.35 + azar() * 0.5, c = fria ? [205, 222, 255] : [255, 205 + azar() * 25 | 0, 150 + azar() * 30 | 0];
        const g = x.createLinearGradient(0, wy, 0, wy + wh);
        g.addColorStop(0, `rgba(${c},${k})`);
        g.addColorStop(1, `rgba(${c},${k * 0.6})`);
        x.fillStyle = g;
        x.fillRect(wx, wy, ww, wh);
        if (fria) {
          x.fillStyle = `rgba(255,255,255,${k * 0.5})`;
          x.fillRect(wx, wy + 2, ww, 3);
        } else if (azar() < 0.5) {
          x.fillStyle = "rgba(0,0,0,.6)";
          for (let y = wy; y < wy + wh * azar(); y += 4) x.fillRect(wx, y, ww, 2);
        }
        x.fillStyle = "#000";
        x.fillRect(wx + ww / 2 - 1.5, wy, 3, wh);
        x.fillRect(wx, wy + wh * 0.22, ww, 2.5);
      }
    });
    return { map, em, W: bays * 3, H: pisos * 3.6 };
  }, torreReal = function(x0, z0, x1, z1, y0, pisos, opc = {}) {
    const alto = pisos * 3.6, f = fachadaTorre(Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(z1 - z0)) / 3), pisos, opc.prob ?? 0.18, opc.ladrillo);
    const rep = (t2) => {
      const c = t2.clone();
      c.needsUpdate = true;
      c.wrapS = c.wrapT = THREE.RepeatWrapping;
      c.repeat.set(1 / f.W, -1 / f.H);
      c.offset.set(0, 1 / f.H);
      return c;
    };
    extruir(rect(x0, z0, x1, z1), alto, [techo, new THREE.MeshStandardMaterial({ map: rep(f.map), emissive: "#ffffff", emissiveMap: rep(f.em), emissiveIntensity: 1.3, roughness: 0.75, metalness: 0.1, envMapIntensity: 0.5 })], y0);
    const sx = Math.sign(x1 - x0), sz = Math.sign(z1 - z0), caras = [{ eje: "x", fijo: z1, desde: x0, hasta: x1, n: [0, sz] }, { eje: "z", fijo: x1, desde: z0, hasta: z1, n: [sx, 0] }];
    const mat = opc.ladrillo ? piedraOsc : piedraClara;
    for (const c of caras) {
      const L = Math.abs(c.hasta - c.desde), dir = Math.sign(c.hasta - c.desde), n = Math.round(L / 3);
      const pil = new THREE.InstancedMesh(new THREE.BoxGeometry(0.5, alto, 0.4), mat, n + 1), m4 = new THREE.Matrix4();
      for (let i = 0; i <= n; i++) {
        const u = c.desde + dir * i * 3;
        const ancho = i === n ? 1.4 : 1;
        m4.makeScale(c.eje === "x" ? ancho : 1, 1, c.eje === "z" ? ancho : 1).setPosition(c.eje === "x" ? u : c.fijo + c.n[0] * 0.2, y0 + alto / 2, c.eje === "x" ? c.fijo + c.n[1] * 0.2 : u);
        pil.setMatrixAt(i, m4);
      }
      s.add(pil);
      const banda = new THREE.InstancedMesh(new THREE.BoxGeometry(c.eje === "x" ? L + 0.6 : 0.3, 0.22, c.eje === "z" ? L + 0.6 : 0.3), mat, pisos);
      for (let j = 0; j < pisos; j++) {
        m4.makeTranslation(c.eje === "x" ? (c.desde + c.hasta) / 2 : c.fijo + c.n[0] * 0.15, y0 + j * 3.6 + 0.6, c.eje === "x" ? c.fijo + c.n[1] * 0.15 : (c.desde + c.hasta) / 2);
        banda.setMatrixAt(j, m4);
      }
      s.add(banda);
      for (const [yy, hh, dd] of [[y0 + 0.6, 1.2, 0.9], [y0 + alto - 0.4, 1.4, 1.1], ...(opc.cornisas || []).map((k) => [y0 + k * 3.6, 0.8, 0.7])]) {
        const cr = new THREE.Mesh(new THREE.BoxGeometry(c.eje === "x" ? L + 1.2 : dd, hh, c.eje === "z" ? L + 1.2 : dd), mat);
        cr.position.set(c.eje === "x" ? (c.desde + c.hasta) / 2 : c.fijo + c.n[0] * dd / 2, yy, c.eje === "x" ? c.fijo + c.n[1] * dd / 2 : (c.desde + c.hasta) / 2);
        s.add(cr);
      }
    }
    return y0 + alto;
  }, cortina = function(x, x0, y0, w, h) {
    const g = x.createLinearGradient(0, y0, 0, y0 + h);
    g.addColorStop(0, "#4a4d55");
    g.addColorStop(1, "#2c2e34");
    x.fillStyle = g;
    x.fillRect(x0, y0, w, h);
    x.fillStyle = "rgba(0,0,0,.35)";
    for (let y = y0; y < y0 + h; y += 7) x.fillRect(x0, y, w, 2);
    x.fillStyle = "rgba(255,255,255,.06)";
    for (let y = y0 + 3; y < y0 + h; y += 7) x.fillRect(x0, y, w, 1);
  }, chorreados = function(x, x0, x1, y, color, n) {
    x.strokeStyle = color;
    x.lineCap = "round";
    for (let i = 0; i < n; i++) {
      const px = x0 + azar() * (x1 - x0), l = 8 + azar() * 40;
      x.lineWidth = 2 + azar() * 3;
      x.beginPath();
      x.moveTo(px, y);
      x.lineTo(px, y + l);
      x.stroke();
      x.beginPath();
      x.arc(px, y + l, x.lineWidth * 0.7, 0, 7);
      x.fillStyle = color;
      x.fill();
    }
  }, grafiti = function(x, cx, cy, alto, tipo) {
    x.save();
    x.globalAlpha = 0.92;
    if (tipo === "simbolo") {
      const k = alto / SH, w = SW * k;
      x.translate(cx - w / 2, cy - alto / 2);
      x.scale(k, k);
      x.lineJoin = "round";
      x.strokeStyle = "#0B0B0F";
      x.lineWidth = 34;
      x.stroke(simbolo);
      x.fillStyle = "#2E43E0";
      x.fill(simbolo);
      x.strokeStyle = "#ffffff";
      x.lineWidth = 9;
      x.stroke(simbolo);
      x.setTransform(1, 0, 0, 1, 0, 0);
      chorreados(x, cx - w * 0.35, cx + w * 0.3, cy + alto * 0.38, "#2E43E0", 5);
    } else if (tipo === "pieza" && GRAF.length) {
      const g = GRAF[grafProximo++ % GRAF.length], W0 = x.canvas.width;
      let h = alto * 1.8, w = h * g.width / g.height;
      if (w > W0 * 0.86) {
        w = W0 * 0.86;
        h = w * g.height / g.width;
      }
      const px = Math.min(Math.max(cx, w / 2 + 8), W0 - w / 2 - 8);
      x.globalAlpha = 0.95;
      x.drawImage(g, px - w / 2, cy - h / 2, w, h);
    } else if (logoBlanco) {
      const w = alto * 900 / 247;
      for (let i = 6; i > 0; i--) x.drawImage(logoAzul || logoBlanco, cx - w / 2 + i, cy - alto / 2 + i, w, alto);
      x.drawImage(logoBlanco, cx - w / 2, cy - alto / 2, w, alto);
      chorreados(x, cx - w * 0.4, cx + w * 0.4, cy + alto * 0.42, "#ffffff", 6);
    }
    x.restore();
  }, cartelNegocio = function(ng, ancho) {
    return lienzo(Math.round(220 * ancho / 0.95), 220, (x, W, H) => {
      x.fillStyle = ng.f;
      x.fillRect(0, 0, W, H);
      x.fillStyle = "rgba(255,255,255,.07)";
      x.fillRect(0, 0, W, H * 0.18);
      x.fillStyle = "rgba(0,0,0,.25)";
      x.fillRect(0, H * 0.86, W, H * 0.14);
      const s2 = H * 0.62;
      ng.logo(x, H * 0.55, H / 2, s2);
      x.fillStyle = ng.l;
      x.textBaseline = "middle";
      const tam = ng.n.length > 12 ? 70 : 92;
      x.font = (ng.fuente || "800 {}px Figtree, sans-serif").replace("{}", tam);
      x.fillText(ng.n, H * 1.05, ng.r ? H * 0.43 : H * 0.5);
      if (ng.r) {
        x.globalAlpha = 0.75;
        x.font = "700 34px Figtree, sans-serif";
        x.fillText(ng.r, H * 1.07, H * 0.76);
        x.globalAlpha = 1;
      }
    });
  }, frenteCerrado = function(ng, conVira, ancho) {
    return lienzo(Math.round(640 * ancho / 3.6), 640, (x, W, H) => {
      x.fillStyle = "#6d6a63";
      x.fillRect(0, 0, W, H);
      for (let i = 0; i < 1500; i++) {
        x.fillStyle = `rgba(0,0,0,${azar() * 0.12})`;
        x.fillRect(azar() * W, azar() * H, 3, 3);
      }
      const m0 = W * 0.05, m1 = W * 0.95;
      x.fillStyle = "#1b1c20";
      x.fillRect(m0 - 8, 0, m1 - m0 + 16, H);
      const g = x.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, "#5a5d65");
      g.addColorStop(1, "#34363d");
      x.fillStyle = g;
      x.fillRect(m0, 0, m1 - m0, H - 14);
      x.fillStyle = "rgba(0,0,0,.35)";
      for (let y = 0; y < H; y += 12) x.fillRect(m0, y, m1 - m0, 3);
      x.fillStyle = "rgba(255,255,255,.07)";
      for (let y = 5; y < H; y += 12) x.fillRect(m0, y, m1 - m0, 2);
      x.fillStyle = "#2a2b30";
      x.fillRect(m0, H - 26, m1 - m0, 12);
      x.fillStyle = "#9a9ca3";
      x.fillRect(W / 2 - 30, H - 34, 60, 10);
      if (!conVira && GRAF.length && azar() < 0.8) grafiti(x, W * (0.3 + azar() * 0.4), H * 0.6, H * 0.2, "pieza");
      if (conVira) grafiti(x, W * (0.35 + azar() * 0.3), H * 0.45, H * (conVira === "simbolo" ? 0.5 : 0.24), conVira);
      x.fillStyle = "rgba(255,255,255,.55)";
      x.font = "700 22px Figtree, sans-serif";
      x.fillText("Lun a sáb · 8 a 20", m1 - 220, H * 0.12);
    });
  }, locales = function(x0, z0, x1, z1, nx, nz) {
    const L = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(L / 9)), ry = Math.atan2(nx, nz), tx = (x1 - x0) / L, tz = (z1 - z0) / L;
    for (let i = 0; i < n; i++) {
      const ng = NEGOCIOS[proximoNegocio++ % NEGOCIOS.length], w = L / n, u = (i + 0.5) * w;
      const cx = x0 + tx * u, cz = z0 + tz * u, vira = azar() < 0.75 ? azar() < 0.2 ? "simbolo" : "pieza" : null;
      const fr = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.1, 3.6), new THREE.MeshStandardMaterial({ map: frenteCerrado(ng, vira, w - 0.1), roughness: 0.5, metalness: 0.35 }));
      fr.position.set(cx + nx * 0.05, ALTO_V + 1.8, cz + nz * 0.05);
      fr.rotation.y = ry;
      s.add(fr);
      const ct = cartelNegocio(ng, w - 0.5), prendido = azar() < 0.35;
      const caja2 = new THREE.Mesh(new THREE.BoxGeometry(w - 0.5, 0.95, 0.26), [metal, metal, metal, metal, new THREE.MeshStandardMaterial({ map: ct, emissive: "#ffffff", emissiveMap: ct, emissiveIntensity: prendido ? 0.28 : 0.02, roughness: 0.55 }), metal]);
      caja2.position.set(cx + nx * 0.16, ALTO_V + 4.1, cz + nz * 0.16);
      caja2.rotation.y = ry;
      s.add(caja2);
      const rollo = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, w - 0.7, 10), new THREE.MeshStandardMaterial({ color: ng.f, roughness: 0.85 }));
      rollo.rotation.z = Math.PI / 2;
      rollo.rotation.y = ry;
      rollo.position.set(cx + nx * 0.32, ALTO_V + 3.52, cz + nz * 0.32);
      s.add(rollo);
      for (const k of [-1, 1]) {
        const l = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.1, 0.22), new THREE.MeshBasicMaterial({ color: "#ffe6c2" }));
        l.rotation.y = ry;
        l.position.set(cx + tx * k * (w / 2 - 0.6) + nx * 0.2, ALTO_V + 3.35, cz + tz * k * (w / 2 - 0.6) + nz * 0.2);
        s.add(l);
      }
    }
  }, franja = function(y0, y1, off) {
    const pos = [], nor = [], uv = [], idx = [];
    P.forEach((p) => {
      for (const y of [y0, y1]) {
        pos.push(p.x + p.nx * off, y, p.z + p.nz * off);
        nor.push(p.nx, 0, p.nz);
        uv.push(p.L / largo, (y - y0) / (y1 - y0));
      }
    });
    for (let i = 0; i < P.length - 1; i++) {
      const a = i * 2;
      idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    return g;
  }, franjaH = function(y, o0, o1) {
    const pos = [], idx = [];
    P.forEach((p) => {
      pos.push(p.x + p.nx * o0, y, p.z + p.nz * o0, p.x + p.nx * o1, y, p.z + p.nz * o1);
    });
    for (let i = 0; i < P.length - 1; i++) {
      const a = i * 2;
      idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  }, brilloAzul = function() {
    return lienzo(128, 128, (x, w, h) => {
      const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
      g.addColorStop(0, "rgba(70,95,255,.9)");
      g.addColorStop(1, "rgba(70,95,255,0)");
      x.fillStyle = g;
      x.fillRect(0, 0, w, h);
    });
  }, enLaCurva = function(L, off) {
    let i = 1;
    while (i < P.length - 1 && P[i].L < L) i++;
    const a = P[i - 1], b = P[i], u = (L - a.L) / Math.max(1e-6, b.L - a.L);
    const nx = a.nx + (b.nx - a.nx) * u, nz = a.nz + (b.nz - a.nz) * u, l = Math.hypot(nx, nz);
    return { x: a.x + (b.x - a.x) * u + nx / l * off, z: a.z + (b.z - a.z) * u + nz / l * off, nx: nx / l, nz: nz / l };
  }, tubo = function(puntos, r = 0.07, mat = neon) {
    const c = new THREE.CatmullRomCurve3(puntos, false, "centripetal");
    const m = new THREE.Mesh(new THREE.TubeGeometry(c, Math.max(24, puntos.length * 6), r, 10, false), mat);
    s.add(m);
    return m;
  }, pantallaPlana = function(w, h, x, y, z, ry, dibujar, cuadros = 1, fps = 0) {
    const c = document.createElement("canvas"), k = 120;
    c.width = w * k | 0;
    c.height = h * k | 0;
    const ctx = c.getContext("2d");
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
    m.material.color.setScalar(0.85);
    m.position.set(x, y, z);
    m.rotation.y = ry;
    s.add(m);
    const fr = new THREE.Mesh(new THREE.BoxGeometry(w + 0.5, h + 0.5, 0.35), metal);
    fr.position.copy(m.position);
    fr.rotation.y = ry;
    fr.translateZ(-0.2);
    s.add(fr);
    const a = { ctx, tex, W: c.width, H: c.height, dibujar, ultimo: -1 };
    a.dibujar(ctx, c.width, c.height, 0);
    tex.needsUpdate = true;
    anuncios.push(a);
    return a;
  }, semaforo = function(px, pz, ang, eje) {
    const g = new THREE.Group();
    g.position.set(px, ALTO_V, pz);
    g.rotation.y = ang;
    s.add(g);
    const poste = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.15, 6.4, 14), metal);
    poste.position.y = 3.2;
    g.add(poste);
    const brazo = new THREE.Mesh(new THREE.BoxGeometry(5, 0.12, 0.12), metal);
    brazo.position.set(-2.5, 6.2, 0);
    g.add(brazo);
    const caja2 = new THREE.Mesh(new THREE.BoxGeometry(0.5, 1.45, 0.4), metal);
    caja2.position.set(-4.6, 5.6, 0);
    g.add(caja2);
    const luces = ["#ff2a1a", "#ffb000", "#1aff6a"].map((c, i) => {
      const on = luzSem(c), off = new THREE.MeshBasicMaterial({ color: "#15161a" });
      const l = new THREE.Mesh(new THREE.CircleGeometry(0.15, 20), off);
      l.position.set(-4.6, 6.05 - i * 0.44, 0.21);
      g.add(l);
      const vis = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.05, 0.22), metal);
      vis.position.set(-4.6, 6.22 - i * 0.44, 0.31);
      g.add(vis);
      return { l, on, off };
    });
    const pt = lienzo(128, 128, () => {
    }), pctx = pt.userData.c.getContext("2d");
    const peat = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.36), new THREE.MeshBasicMaterial({ map: pt, toneMapped: false }));
    const cajaP = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, 0.3), metal);
    cajaP.position.set(0, 2.9, 0.22);
    g.add(cajaP);
    peat.position.set(0, 2.9, 0.38);
    g.add(peat);
    const boton = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.18, 0.08), new THREE.MeshStandardMaterial({ color: "#c9a43a", metalness: 0.6, roughness: 0.4 }));
    boton.position.set(0.13, 1.1, 0.12);
    g.add(boton);
    sem.push({ eje, luces, pt, px: pctx, ultimo: -1 });
  }, senalPeatonal = function(sm, cruzar) {
    if (sm.ultimo === cruzar) return;
    sm.ultimo = cruzar;
    const x = sm.px;
    x.fillStyle = "#08090b";
    x.fillRect(0, 0, 128, 128);
    if (cruzar) {
      x.fillStyle = "#f4f6ff";
      x.beginPath();
      x.arc(64, 26, 11, 0, 7);
      x.fill();
      x.fillRect(56, 40, 16, 40);
      x.save();
      x.translate(60, 78);
      x.rotate(0.35);
      x.fillRect(0, 0, 9, 38);
      x.restore();
      x.save();
      x.translate(68, 78);
      x.rotate(-0.35);
      x.fillRect(-9, 0, 9, 38);
      x.restore();
    } else {
      x.fillStyle = "#ff7a1a";
      x.beginPath();
      x.roundRect(40, 44, 48, 60, 12);
      x.fill();
      for (let i = 0; i < 4; i++) {
        x.beginPath();
        x.roundRect(40 + i * 12, 16 + (i % 3 ? 0 : 8), 10, 40, 5);
        x.fill();
      }
      x.beginPath();
      x.roundRect(78, 58, 26, 12, 6);
      x.fill();
    }
    sm.pt.needsUpdate = true;
  }, cartelCalle = function(x, z, ry, txt) {
    const g = new THREE.Group();
    g.position.set(x, ALTO_V, z);
    g.rotation.y = ry;
    s.add(g);
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 3.4, 10), metal);
    p.position.y = 1.7;
    g.add(p);
    const t2 = lienzo(512, 96, (c, w, h) => {
      c.fillStyle = "#e8eaf0";
      c.fillRect(0, 0, w, h);
      c.fillStyle = "#16181f";
      c.fillRect(6, 6, w - 12, h - 12);
      c.fillStyle = "#fff";
      c.font = "700 52px Figtree, system-ui, sans-serif";
      c.textBaseline = "middle";
      c.fillText(txt, 26, h / 2 + 2);
    });
    const m = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.34, 0.04), [metal, metal, metal, metal, new THREE.MeshStandardMaterial({ map: t2, roughness: 0.5 }), new THREE.MeshStandardMaterial({ map: t2, roughness: 0.5 })]);
    m.position.y = 3.25;
    g.add(m);
  }, hidrante = function(x, z) {
    const g = new THREE.Group();
    g.position.set(x, ALTO_V, z);
    s.add(g);
    const c = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.62, 14), rojoHid);
    c.position.y = 0.31;
    g.add(c);
    const t2 = new THREE.Mesh(new THREE.SphereGeometry(0.17, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), rojoHid);
    t2.position.y = 0.62;
    g.add(t2);
    for (const k of [-1, 1]) {
      const b = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.16, 8), rojoHid);
      b.rotation.z = Math.PI / 2;
      b.position.set(k * 0.22, 0.42, 0);
      g.add(b);
    }
    sombra(0.8, 0.8, g).position.y = 0.01;
  }, papelera = function(x, z) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.26, 0.95, 16, 1, true), verde);
    m.position.set(x, ALTO_V + 0.48, z);
    s.add(m);
    const f = new THREE.Mesh(new THREE.CircleGeometry(0.26, 16), metal);
    f.rotation.x = -Math.PI / 2;
    f.position.set(x, ALTO_V + 0.05, z);
    s.add(f);
  }, pinturaAuto = function(c) {
    return new THREE.MeshPhysicalMaterial({ color: c, metalness: 0.6, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.4 });
  }, armarAuto = function(gltf, largoAuto, opc) {
    const raiz = new THREE.Group(), modelo = gltf.scene.clone(true);
    modelo.updateMatrixWorld(true);
    const caja2 = new THREE.Box3().setFromObject(modelo), tam = caja2.getSize(new THREE.Vector3()), cen = caja2.getCenter(new THREE.Vector3());
    const ejeLargoZ = tam.z > tam.x, k = largoAuto / (ejeLargoZ ? tam.z : tam.x);
    let frente = 1;
    modelo.traverse((o) => {
      if (o.isMesh && /headlight|projector|^Lights$/i.test(o.material?.name || "")) {
        const c = new THREE.Box3().setFromObject(o).getCenter(new THREE.Vector3());
        frente = Math.sign(ejeLargoZ ? c.z - cen.z : c.x - cen.x) || 1;
      }
    });
    const ajuste = new THREE.Group();
    ajuste.add(modelo);
    modelo.position.set(-cen.x, -caja2.min.y, -cen.z);
    ajuste.scale.setScalar(k);
    ajuste.rotation.y = ejeLargoZ ? frente > 0 ? Math.PI / 2 : -Math.PI / 2 : frente > 0 ? 0 : Math.PI;
    raiz.add(ajuste);
    const frenos = [], ruedas = [];
    modelo.traverse((o) => {
      if (!o.isMesh) return;
      o.frustumCulled = true;
      const n = o.material?.name || "";
      if (/^(Body_Color|Paint 1)/.test(n)) o.material = opc.pintura;
      else if (/^Paint 2/.test(n)) o.material = opc.pintura2 || opc.pintura;
      else if (/taillight|brakelight/i.test(n)) {
        o.material = o.material.clone();
        o.material.emissive = new THREE.Color("#ff1a0a");
        o.material.emissiveIntensity = 1.2;
        frenos.push(o.material);
      } else if (/^Screen$/.test(n)) {
        o.material = new THREE.MeshPhysicalMaterial({ color: "#05070c", metalness: 0.9, roughness: 0.08, envMapIntensity: 1.4 });
      } else if (/^Bright/.test(n)) o.userData.luz = true;
      else if (/headlight|projector|turn_signal|signallight|^Lights$/i.test(n)) {
        o.material = o.material.clone();
        o.material.emissive = new THREE.Color("#fff4e0");
        o.material.emissiveIntensity = 3;
      }
    });
    raiz.updateMatrixWorld(true);
    modelo.traverse((o) => {
      if (!o.userData.luz) return;
      const g = o.geometry.clone(), pos = g.attributes.position, col = new Float32Array(pos.count * 3), v = new THREE.Vector3();
      for (let i = 0; i < pos.count; i++) {
        v.fromBufferAttribute(pos, i).applyMatrix4(o.matrixWorld);
        const c = v.x < 0 ? [1, 0.06, 0.03] : [1, 0.94, 0.82];
        col.set(c, i * 3);
      }
      g.setAttribute("color", new THREE.BufferAttribute(col, 3));
      o.geometry = g;
      o.material = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
      o.material.color.setScalar(1.3);
    });
    const lateral = new THREE.Vector3(0, 0, 1), qRaiz = new THREE.Quaternion();
    const esRueda = (o) => {
      if (ruedaNombre.test(o.name)) return true;
      if (!opc.ejes || !/^Cylinder/.test(o.name)) return false;
      const t2 = new THREE.Box3().setFromObject(o).getSize(new THREE.Vector3());
      const lat = ejeLargoZ ? t2.x : t2.z, alt = t2.y, lar = ejeLargoZ ? t2.z : t2.x;
      return lat > alt * 1.6 && Math.abs(alt - lar) / alt < 0.2;
    };
    const candidatas = [];
    modelo.traverse((o) => {
      if (o.parent && esRueda(o)) candidatas.push(o);
    });
    for (const o of candidatas) {
      const padre = o.parent, b = new THREE.Box3().setFromObject(o), cw = b.getCenter(new THREE.Vector3()), radio = b.getSize(new THREE.Vector3()).y / 2;
      const piv = new THREE.Group();
      padre.add(piv);
      piv.position.copy(padre.worldToLocal(cw.clone()));
      piv.updateMatrixWorld(true);
      piv.attach(o);
      const qp = padre.getWorldQuaternion(new THREE.Quaternion()).invert(), eje = lateral.clone().applyQuaternion(raiz.getWorldQuaternion(qRaiz)).applyQuaternion(qp).normalize();
      ruedas.push({ piv, eje, radio });
    }
    const L = largoAuto, h = sombra(2.4, L * 1.05, raiz);
    h.position.y = 0.025;
    const fa = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 10), hazMat);
    fa.rotation.set(-Math.PI / 2, 0, Math.PI / 2);
    fa.position.set(L / 2 + 5, 0.04, 0);
    raiz.add(fa);
    const tr = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.6), new THREE.MeshBasicMaterial({ map: brilloRojo, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.6 }));
    tr.rotation.x = -Math.PI / 2;
    tr.position.set(-L / 2 - 0.7, 0.04, 0);
    raiz.add(tr);
    frenos.push({ brillo: tr.material });
    if (opc.taxi) {
      const t2 = lienzo(256, 96, (x, w, h2) => {
        x.fillStyle = "#2E43E0";
        x.fillRect(0, 0, w, h2);
        x.fillStyle = "#fff";
        x.font = "800 62px Figtree, sans-serif";
        x.textAlign = "center";
        x.textBaseline = "middle";
        x.fillText("vira", w / 2, h2 / 2 + 3);
      });
      const tm = new THREE.MeshBasicMaterial({ map: t2, toneMapped: false });
      tm.color.setScalar(0.8);
      const tope = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.36, 0.26), [metal, metal, metal, metal, tm, tm]);
      tope.rotation.y = Math.PI / 2;
      tope.position.set(-0.2, tam.y * k + 0.2, 0);
      raiz.add(tope);
    }
    return { g: raiz, L, frenos, ruedas, alto: tam.y * k, ancho: (ejeLargoZ ? tam.x : tam.z) * k };
  }, camion = function() {
    const g = new THREE.Group(), A2 = 2.6;
    const lado = lienzo(1600, 512, (x, w, h) => {
      x.fillStyle = "#eef0f5";
      x.fillRect(0, 0, w, h);
      x.fillStyle = "rgba(0,0,0,.06)";
      for (let i = 0; i < 40; i++) x.fillRect(i * 40, 0, 2, h);
      dibujarSimbolo(x, w * 0.5, h * 0.5, h * 0.62, "#2E43E0");
    });
    const bl = new THREE.MeshStandardMaterial({ color: "#e9ebf0", roughness: 0.45, metalness: 0.2 }), cs = new THREE.MeshStandardMaterial({ map: lado, roughness: 0.45, metalness: 0.15 });
    const caja2 = new THREE.Mesh(new THREE.BoxGeometry(11, 3.4, A2), [bl, bl, bl, bl, cs, cs]);
    caja2.position.set(-1.6, 2.6, 0);
    g.add(caja2);
    const cab = new THREE.Mesh(new THREE.BoxGeometry(2.3, 2.9, A2), bl);
    cab.position.set(5.2, 2, 0);
    g.add(cab);
    const vid2 = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1, A2 - 0.2), new THREE.MeshPhysicalMaterial({ color: "#05070d", metalness: 0.9, roughness: 0.05 }));
    vid2.position.set(6.36, 2.7, 0);
    g.add(vid2);
    const ch = new THREE.Mesh(new THREE.BoxGeometry(13, 0.35, A2 * 0.9), new THREE.MeshStandardMaterial({ color: "#0b0b0d" }));
    ch.position.set(-0.6, 0.75, 0);
    g.add(ch);
    const ruedas = [];
    const ge = new THREE.CylinderGeometry(0.52, 0.52, 0.34, 24);
    ge.rotateX(Math.PI / 2);
    const goma = new THREE.MeshStandardMaterial({ color: "#0b0b0d", roughness: 0.85 }), lla = new THREE.MeshStandardMaterial({ color: "#8a8d96", metalness: 0.9, roughness: 0.3 });
    for (const x of [-6, -4.9, 2.6, 5.3]) for (const z of [A2 / 2 - 0.15, -A2 / 2 + 0.15]) {
      const piv = new THREE.Group();
      piv.position.set(x, 0.52, z);
      g.add(piv);
      piv.add(new THREE.Mesh(ge, goma));
      const r = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.12, 0.36), lla);
      piv.add(r);
      const r2 = r.clone();
      r2.rotation.z = Math.PI / 2;
      piv.add(r2);
      ruedas.push({ piv, eje: new THREE.Vector3(0, 0, 1), radio: 0.52 });
    }
    const frenos = [];
    for (const z of [A2 / 2 - 0.3, -A2 / 2 + 0.3]) {
      const f = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.2, 0.4), new THREE.MeshBasicMaterial({ color: "#fff", toneMapped: false }));
      f.position.set(6.38, 1.1, z);
      g.add(f);
      const t2 = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.2, 0.4), new THREE.MeshStandardMaterial({ color: "#300", emissive: "#ff1a0a", emissiveIntensity: 1.2 }));
      t2.position.set(-7.12, 1.1, z);
      g.add(t2);
      frenos.push(t2.material);
    }
    sombra(3, 14.5, g).position.y = 0.025;
    const fa = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 11), hazMat);
    fa.rotation.set(-Math.PI / 2, 0, Math.PI / 2);
    fa.position.set(12, 0.04, 0);
    g.add(fa);
    return { g, L: 14.2, frenos, ruedas };
  }, carrilDerecha = function(cr) {
    const [dx, dz] = rumbo(cr), nd = [-dz, dx];
    return carriles.findIndex((c) => {
      const [x, z] = rumbo(c);
      return x === nd[0] && z === nd[1] && Math.abs(c.o) > 3;
    });
  }, planGiro = function(a) {
    const A2 = carriles[a.c], bi = carrilDerecha(A2), B = carriles[bi], r = 4.2;
    const I = A2.eje === "x" ? [B.o, A2.o] : [A2.o, B.o], [ax, az] = rumbo(A2), [bx, bz] = rumbo(B);
    const S = [I[0] - ax * r, I[1] - az * r], E = [I[0] + bx * r, I[1] + bz * r];
    const pS = A2.eje === "x" ? S[0] / A2.dir : S[1] / A2.dir, pE = B.eje === "x" ? E[0] / B.dir : E[1] / B.dir;
    let len = 0, prev2 = S;
    for (let i = 1; i <= 12; i++) {
      const u = i / 12, q = bez(S, I, E, u);
      len += Math.hypot(q[0] - prev2[0], q[1] - prev2[1]);
      prev2 = q;
    }
    return { S, I, E, pS, pE, bi, len, u: 0, activo: false };
  }, reingresar = function(a, inicio) {
    const libres = carriles.map((c, i) => i).filter((i) => !autos.some((b) => b !== a && b.c === i && !b.espera && b.p < -LARGO + 25 + (inicio ? 999 : 0)));
    const opciones = libres.length ? libres : carriles.map((c, i) => i);
    a.c = opciones[Math.random() * opciones.length | 0];
    a.vmax = a.camion ? al(7.5, 10) : al(9, 17.5);
    a.v = a.vmax * 0.8;
    a.lat = al(-0.18, 0.18);
    a.p = inicio ? al(-LARGO + 10, LARGO - 20) : -LARGO - al(0, 6);
    a.giro = !a.camion && Math.abs(carriles[a.c].o) > 3 && Math.random() < 0.38 ? planGiro(a) : null;
    if (a.giro && a.p > a.giro.pS) a.giro = null;
    a.espera = inicio ? 0 : al(0.5, 7) + (Math.random() < 0.35 ? al(6, 16) : 0);
    a.g.visible = !a.espera;
  }, sumarAuto = function(a, c, v, i) {
    s.add(a.g);
    const au = { ...a, camion: a.L > 10, c, vmax: v, v, p: 0, espera: 0 };
    autos.push(au);
    reingresar(au, true);
  }, delPaquete = function(gltf, nombre) {
    const n = gltf.scene.getObjectByName(nombre);
    if (!n) return null;
    gltf.scene.updateMatrixWorld(true);
    const c = n.clone(true);
    n.matrixWorld.decompose(c.position, c.quaternion, c.scale);
    const g = new THREE.Group();
    g.add(c);
    return { scene: g };
  }, adaptarClip = function(clip, ratio) {
    const c = clip.clone();
    for (const tr of c.tracks) {
      if (/Hips\.quaternion$/.test(tr.name)) {
        const q = new THREE.Quaternion(), v = tr.values;
        for (let i = 0; i < v.length; i += 4) {
          q.fromArray(v, i).premultiply(RX);
          q.toArray(v, i);
        }
      } else if (/Hips\.position$/.test(tr.name)) {
        const v = tr.values;
        for (let i = 0; i < v.length; i += 3) {
          v[i] *= ratio;
          v[i + 1] *= -ratio;
          v[i + 2] *= -ratio;
        }
      }
    }
    return c;
  }, crearPersona = function(base, clips, giro) {
    const obj = SkeletonUtils.clone(base.scene);
    obj.traverse((o) => {
      if (o.isSkinnedMesh) {
        o.frustumCulled = false;
      }
    });
    const raiz = new THREE.Group();
    raiz.add(obj);
    obj.rotation.y = giro;
    s.add(raiz);
    const sb = sombra(0.95, 0.95, raiz);
    sb.position.y = 0.012;
    const mixer = new THREE.AnimationMixer(obj), acc = {};
    for (const [k, c] of Object.entries(clips)) if (c) {
      acc[k] = mixer.clipAction(c);
    }
    return { raiz, mixer, acc, actual: null };
  }, poner = function(h, nombre, fundido = 0.35, escala = 1) {
    if (nombre === "idle" || nombre === "quieto") {
      const a2 = h.acc.walk;
      if (!a2) return;
      if (!a2.isRunning()) a2.play();
      a2.timeScale = 0;
      a2.time = h.quieto ?? 0;
      h.actual = "quieto";
      return;
    }
    const a = h.acc[nombre];
    if (!a) return;
    if (!a.isRunning()) a.play();
    a.timeScale = escala;
    h.actual = nombre;
  }, brazoPunto = function(sx, sz, eje, d, carril) {
    return eje === "x" ? new THREE.Vector3(sx * d, 0, sz * (W8 + carril)) : new THREE.Vector3(sx * (W8 + carril), 0, sz * d);
  }, nuevaRuta = function(h, primera) {
    const sx = azar() < 0.5 ? 1 : -1, sz = azar() < 0.5 ? 1 : -1, eje = azar() < 0.5 ? "x" : "z", carril = (azar() - 0.5) * 1.4;
    const lejos = 55 + azar() * 10, pasos = [{ p: brazoPunto(sx, sz, eje, lejos, carril) }];
    pasos.push({ p: brazoPunto(sx, sz, eje, W8 + 1.2, carril) });
    let cx = sx, cz = sz;
    if (azar() < 0.45) {
      const cruzaX = azar() < 0.5;
      if (cruzaX) {
        const xs = sx * SENDA + (azar() - 0.5) * 1.6;
        pasos.push({ p: new THREE.Vector3(xs, 0, sz * (CALLE + 0.5)) });
        pasos.push({ p: new THREE.Vector3(xs, 0, -sz * (CALLE + 0.5)), cruce: "x" });
        cz = -sz;
      } else {
        const zs = sz * SENDA + (azar() - 0.5) * 1.6;
        pasos.push({ p: new THREE.Vector3(sx * (CALLE + 0.5), 0, zs) });
        pasos.push({ p: new THREE.Vector3(-sx * (CALLE + 0.5), 0, zs), cruce: "z" });
        cx = -sx;
      }
    }
    const sale = azar() < 0.5 ? "x" : "z";
    pasos.push({ p: brazoPunto(cx, cz, sale, W8 + 1.2, carril) });
    pasos.push({ p: brazoPunto(cx, cz, sale, 55 + azar() * 10, carril), fin: true });
    h.pasos = pasos;
    h.i = 1;
    h.raiz.position.copy(pasos[0].p);
    if (primera) {
      const k = 1 + azar() * (pasos.length - 2) | 0;
      h.i = k;
      h.raiz.position.lerpVectors(pasos[k - 1].p, pasos[k].p, azar());
    }
    h.v = 1.2 + azar() * 0.35;
  }, puedeCruzar = function(cruce, t2) {
    const otro = cruce === "x" ? "z" : "x";
    const fase = otro === "x" ? t2 % 24 : (t2 + 12) % 24;
    return fase < 4;
  }, variantesRopa = function(base, n) {
    let mapa = null;
    base.scene.traverse((o) => {
      if (o.isSkinnedMesh && o.material.map && !mapa) mapa = o.material.map;
    });
    if (!mapa) return [null];
    const img = mapa.image, W = img.width, H = img.height, c0 = document.createElement("canvas");
    c0.width = W;
    c0.height = H;
    const x0 = c0.getContext("2d");
    x0.drawImage(img, 0, 0);
    const orig = x0.getImageData(0, 0, W, H), out = [mapa], col = new THREE.Color();
    for (let k = 1; k < n; k++) {
      const d = new ImageData(new Uint8ClampedArray(orig.data), W, H), p = d.data, giro = k / n, osc = k % 3 === 0 ? 0.45 : 1;
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        if (x < W * 0.43 && y > H * 0.76) continue;
        const i = (y * W + x) * 4;
        col.setRGB(p[i] / 255, p[i + 1] / 255, p[i + 2] / 255);
        const hsl = col.getHSL({});
        if (hsl.s < 0.25) continue;
        col.setHSL((hsl.h + giro) % 1, hsl.s * 0.8, hsl.l * osc);
        p[i] = col.r * 255;
        p[i + 1] = col.g * 255;
        p[i + 2] = col.b * 255;
      }
      const c = document.createElement("canvas");
      c.width = W;
      c.height = H;
      c.getContext("2d").putImageData(d, 0, 0);
      const t2 = new THREE.CanvasTexture(c);
      t2.colorSpace = THREE.SRGBColorSpace;
      t2.flipY = mapa.flipY;
      t2.magFilter = mapa.magFilter;
      out.push(t2);
    }
    return out;
  }, moverGente = function(dt, t2) {
    for (const h of gente) {
      h.mixer.update(dt);
      if (h.tipo !== "camina") continue;
      const paso = h.pasos[h.i], pos = h.raiz.position, dif = paso.p.clone().sub(pos);
      dif.y = 0;
      let esperando = false;
      if (paso.cruce && !h.cruzando) {
        if (puedeCruzar(paso.cruce, t2)) h.cruzando = true;
        else esperando = true;
      }
      if (esperando) {
        poner(h, "idle");
      } else {
        const v = h.cruzando ? Math.max(1.55, h.v * 1.2) : h.v, d = dif.length();
        if (d < 0.15) {
          h.cruzando = false;
          if (paso.fin) nuevaRuta(h, false);
          else h.i++;
        } else {
          dif.multiplyScalar(Math.min(1, v * dt / d));
          pos.add(dif);
          const ang = Math.atan2(dif.x, dif.z);
          let da = ang - h.raiz.rotation.y;
          da = Math.atan2(Math.sin(da), Math.cos(da));
          h.raiz.rotation.y += da * Math.min(1, dt * 8);
        }
        poner(h, "walk", 0.3, v / 1.4);
      }
      pos.y += (sueloY(pos.x, pos.z) - pos.y) * Math.min(1, dt * 12);
    }
  }, encuadre = function() {
    renderer.setSize(innerWidth, innerHeight);
    composer.setSize(innerWidth, innerHeight);
    if (movil) bloom.resolution.set(innerWidth / 2, innerHeight / 2);
    camera.aspect = innerWidth / innerHeight;
    camera.fov = camera.aspect < 0.8 ? 66 : camera.aspect < 1.3 ? 52 : 42;
    camera.updateProjectionMatrix();
  }, estado = function(eje, t2) {
    const c = t2 % 24, x = eje === "x";
    const fase = x ? c : (c + 12) % 24;
    return fase < 9 ? 2 : fase < 11 ? 1 : 0;
  }, frame = function(now) {
    if (pausa || !enVista || movil && now - ultCuadro < 30) {
      if (pausa || !enVista) prev = now;
      requestAnimationFrame(frame);
      return;
    }
    ultCuadro = now;
    const dt = Math.min((now - prev) / 1e3, 0.05);
    prev = now;
    if (!quieto) t += dt;
    for (const sm of sem) {
      const e = estado(sm.eje, t);
      sm.luces.forEach((l, i) => l.l.material = i === e ? l.on : l.off);
      senalPeatonal(sm, estado(sm.eje, t) === 0 && estado(sm.eje === "x" ? "z" : "x", t) === 2);
    }
    for (const a of autos) {
      if (a.espera) {
        a.espera = Math.max(0, a.espera - dt);
        if (!a.espera) {
          if (autos.some((b) => b !== a && !b.espera && b.c === a.c && b.p < -LARGO + 12)) a.espera = 1.5;
          else a.g.visible = true;
        }
        continue;
      }
      const cr = carriles[a.c], frente = a.p + a.L / 2, e = estado(cr.eje, t), G = a.giro;
      let meta = a.vmax;
      if (G && !G.activo) meta = Math.min(meta, 7.5);
      if (!(G && G.activo) && e !== 2 && frente < -PARE + 0.5 && frente > -PARE - 30) meta = Math.min(meta, Math.max(0, (-PARE - frente) * 0.9));
      for (const b of autos) if (b !== a && !b.espera && b.c === a.c && b.p > a.p) {
        const hueco = b.p - b.L / 2 - frente;
        meta = Math.min(meta, Math.max(0, (hueco - 2.2) * 1.1));
      }
      if (G && G.activo) {
        for (const b of autos) if (b !== a && !b.espera && b.c === G.bi && b.p > G.pE - 3 && b.p < G.pE + b.L / 2 + 4) meta = Math.min(meta, 0);
      }
      a.v += Math.max(-14 * dt, Math.min(5 * dt, meta - a.v));
      const avance = a.v * dt;
      for (const r of a.ruedas) r.piv.rotateOnAxis(r.eje, -avance / Math.max(0.2, r.radio));
      let x, z, hx, hz;
      if (G && G.activo) {
        G.u = Math.min(1, G.u + avance / G.len);
        a.p = G.pS + G.u * G.len;
        [x, z] = bez(G.S, G.I, G.E, G.u);
        [hx, hz] = bezD(G.S, G.I, G.E, G.u);
        if (G.u >= 1) {
          a.c = G.bi;
          a.p = G.pE;
          a.giro = null;
        }
      } else {
        a.p += avance;
        if (G && a.p >= G.pS) {
          G.activo = true;
          a.p = G.pS;
        }
        if (a.p > LARGO) {
          reingresar(a, false);
          continue;
        }
        [x, z] = punto(cr, a.p);
        [hx, hz] = rumbo(cr);
      }
      const l = Math.hypot(hx, hz) || 1;
      hx /= l;
      hz /= l;
      a.g.position.set(x + hz * a.lat, 0, z - hx * a.lat);
      a.g.rotation.y = Math.atan2(-hz, hx);
      const frena = a.v < meta - 0.5 || a.v < 0.5;
      for (const m of a.frenos) {
        if (m.brillo) m.brillo.opacity = frena ? 0.95 : 0.45;
        else m.emissiveIntensity = frena ? 5 : 1.2;
      }
    }
    moverGente(quieto ? 0 : dt, t);
    for (const vp of vapor) {
      const f = (vp.f + t * 0.11) % 1;
      vp.sp.position.set(vp.x0 + Math.sin(f * 6 + vp.f * 20) * 0.4 + f * 3, 2.6 + f * 9, vp.z0 + Math.cos(f * 5 + vp.f * 13) * 0.4);
      vp.sp.scale.setScalar(1 + f * 6);
      vp.sp.material.opacity = 0.42 * (1 - f) * Math.min(1, f * 8);
    }
    for (const b of balizas) b.material.color.setScalar(Math.sin(t * 2.2) > 0.4 ? 1 : 0.15);
    for (const a of anuncios) {
      const q = Math.floor(t * 12);
      if (q !== a.ultimo) {
        a.ultimo = q;
        a.dibujar(a.ctx, a.W, a.H, t);
        a.tex.needsUpdate = true;
      }
    }
    cintaTex.offset.x = -(t * 0.018) % 1;
    LL.t.value = t;
    for (const sp of salpicadas) {
      const f = (sp.f + t * 1.6) % 1;
      if (f < sp.ult) {
        sp.m.position.set(-30 + Math.random() * 45, 0.04, -30 + Math.random() * 36);
        if (enVereda(sp.m.position.x, sp.m.position.z)) sp.m.position.y = ALTO_V + 0.02;
      }
      sp.ult = f;
      sp.m.scale.setScalar(0.1 + f * 0.45);
      sp.m.material.opacity = 0.5 * (1 - f);
    }
    PU.t.value = t;
    ptrS.lerp(ptr, 0.03);
    const vert = camera.aspect < 0.8;
    const tb = Math.sin(t * 1.3) * 0.025 + Math.sin(t * 2.9) * 0.012, tc = Math.sin(t * 0.9 + 1) * 0.02;
    camera.position.set(ESQ + 11 + tb + ptrS.x * 0.8, 1.7 + ALTO_V + tc + ptrS.y * 0.3, ESQ + 1.5 - tb * 0.5);
    camera.lookAt(-ESQ - 4 + Math.sin(t * 0.06) * 1.2, vert ? 12 : 9, -ESQ - 4);
    if (frame.cam) {
      camera.position.set(...frame.cam.slice(0, 3));
      camera.lookAt(...frame.cam.slice(3));
    }
    composer.render();
    if (!frame.viva) {
      frame.viva = true;
      requestAnimationFrame(() => requestAnimationFrame(() => portada.classList.add("viva")));
    }
    requestAnimationFrame(frame);
  };
  const D = "M208.4 0.4C215.1 -0.2 217.8 -0.1 222.9 0C228 0.1 231.6 0 238.9 1.1C246.2 2.1 258.6 4.2 266.9 6.3C275.2 8.5 282.6 11.4 288.9 14C295.2 16.6 300.4 19.7 304.9 22.2C309.4 24.7 310.6 24.9 315.9 29.2C321.2 33.4 331 41.6 336.9 47.7C342.8 53.7 346.8 59.1 351 65.4C355.2 71.7 358.8 77.6 362.1 85.4C365.5 93.3 369.2 105.1 371.3 112.4C373.3 119.8 373.6 122.8 374.3 129.4C374.9 136.1 375.2 145.4 375 152.4C374.8 159.4 374.4 163.6 373 171.4C371.6 179.3 368.8 191.3 366.3 199.4C363.9 207.6 362.3 210.9 358.1 220.4C354 229.9 350.5 237.4 341.3 256.4C332 275.4 310.4 317.8 302.4 334.4C294.4 351.1 295.9 349.6 293.5 356.4C291.2 363.3 289.7 368.9 288.5 375.4C287.4 381.9 287 390.8 286.8 395.4C286.6 400.1 286.8 400.3 287.4 403.4C288 406.6 289.4 411.6 290.4 414.4C291.4 417.3 292.1 418.4 293.4 420.4C294.7 422.4 296.4 424.7 298.3 426.4C300.3 428.2 302.8 429.7 304.9 430.8C307 431.9 308.4 432.5 310.9 432.9C313.4 433.4 316.7 433.9 319.9 433.7C323.1 433.5 326.6 433 329.9 431.9C333.2 430.9 336.7 429.2 339.9 427.5C343.1 425.8 345.7 424.3 348.9 421.8C352.1 419.3 356.4 415.3 359.3 412.4C362.1 409.5 363.2 408.4 366.1 404.4C369.1 400.4 374.5 392.6 377.1 388.4C379.8 384.3 379.8 384.3 382 379.4C384.2 374.6 387.7 367.1 390.3 359.4C392.8 351.8 395.2 342.9 397.3 333.4C399.3 323.9 400.2 318.9 402.4 302.4C404.6 285.9 408.4 249.3 410.5 234.4C412.5 219.6 412.9 220.6 414.5 213.4C416.2 206.3 418.1 198.8 420.5 191.4C422.8 184.1 425.2 177.1 428.5 169.4C431.9 161.8 436.8 152.3 440.8 145.4C444.8 138.6 447.6 134.6 452.6 128.4C457.7 122.3 464.5 114.4 470.9 108.3C477.3 102.3 483.9 96.9 490.9 92.1C497.9 87.2 507.2 82.2 512.9 79.2C518.6 76.2 520.6 75.7 524.9 74.2C529.2 72.7 532.9 71.2 538.9 70.1C544.9 69 554.1 67.8 560.9 67.7C567.7 67.5 574.9 68.5 579.9 69.2C584.9 69.9 586.9 70.7 590.9 72C594.9 73.3 598.7 74.4 603.9 77.2C609.1 80 617.4 85.6 621.9 89C626.4 92.4 628 94.4 630.9 97.7C633.8 100.9 636.9 105.1 639.1 108.4C641.4 111.7 642.8 114.3 644.3 117.4C645.7 120.6 646.9 122.4 648 127.4C649.1 132.4 650.9 140.6 651.1 147.4C651.4 154.3 650.8 161.8 649.4 168.4C648 175.1 645.7 181.3 643 187.4C640.3 193.6 637.7 199.1 633.1 205.4C628.6 211.8 621.3 220.1 615.9 225.5C610.5 230.9 606.9 233.8 600.9 237.9C594.9 241.9 586.9 246.6 579.9 249.8C572.9 252.9 566.1 255.1 558.9 256.8C551.7 258.5 542.9 259.5 536.9 259.9C530.9 260.4 527.4 260 522.9 259.7C518.4 259.3 515.2 259.2 509.9 257.8C504.6 256.4 490.2 253.4 491 251.4C491.9 249.5 508.4 247.9 514.9 245.9C521.4 244 524.7 242.7 529.9 239.8C535.1 236.9 541.5 232.6 545.9 228.7C550.3 224.8 553.3 221 556.1 216.4C559 211.9 561.6 205.6 563.1 201.4C564.7 197.3 564.9 194.4 565.3 191.4C565.6 188.4 565.5 185.8 565.4 183.4C565.3 181.1 565.2 180.1 564.4 177.4C563.6 174.8 562.3 170.5 560.4 167.4C558.5 164.4 555.3 161 552.9 158.9C550.5 156.9 548.2 156.1 545.9 155.1C543.6 154.1 542.4 153.4 538.9 153.1C535.4 152.7 528.1 152.8 524.9 152.9C521.7 153.1 522.2 153.3 519.9 153.9C517.6 154.6 514.7 155.1 510.9 156.9C507.1 158.8 501.7 161.3 496.9 165.1C492.1 168.8 486.1 175.2 482.3 179.4C478.6 183.7 477 186.4 474.5 190.4C472.1 194.4 469.9 198.4 467.5 203.4C465.2 208.4 462.7 214.8 460.6 220.4C458.6 226.1 456.9 231.6 455.4 237.4C453.9 243.3 453.9 239.9 451.4 255.4C448.9 270.9 442.9 313.8 440.3 330.4C437.6 347.1 437.3 346.8 435.3 355.4C433.4 364.1 431 373.8 428.3 382.4C425.7 391.1 422.8 399.1 419.3 407.4C415.7 415.8 410.9 425.4 407.3 432.4C403.6 439.4 400.7 444.1 397.1 449.4C393.6 454.8 391.3 458.4 386.1 464.4C381 470.4 372.1 479.9 366.5 485.4C361 491 358.7 493.2 352.9 497.5C347.1 501.9 338.1 508 331.9 511.7C325.7 515.4 321.7 517.4 315.9 519.9C310.1 522.4 303.1 525 296.9 526.8C290.7 528.6 286.4 529.9 278.9 530.8C271.4 531.6 259.4 532.2 251.9 531.9C244.4 531.5 239.6 530.3 233.9 528.8C228.2 527.3 223.2 525.4 217.9 522.7C212.6 520 206.4 516.1 201.9 512.5C197.4 509 193.7 505 190.7 501.4C187.6 497.9 185.6 494.8 183.5 491.4C181.5 488.1 180.3 486.4 178.5 481.4C176.6 476.4 173.7 466.4 172.5 461.4C171.4 456.4 171.6 455.8 171.4 451.4C171.2 447.1 170.8 442.3 171.5 435.4C172.1 428.6 173.8 417.9 175.5 410.4C177.1 402.9 178.9 397.4 181.5 390.4C184 383.4 182.3 385.4 190.8 368.4C199.3 351.4 220.8 311.8 232.4 288.4C244 265.1 254.1 242.8 260.3 228.4C266.4 214.1 267.2 209.6 269.4 202.4C271.6 195.3 272.3 191.1 273.3 185.4C274.2 179.8 274.9 173.8 275.3 168.4C275.6 163.1 275.6 158.9 275.1 153.4C274.6 147.9 273.6 140.8 272.3 135.4C270.9 130.1 269.1 125.8 267.1 121.4C265.2 117.1 262.9 113.1 260.3 109.4C257.8 105.8 254.9 102.5 251.7 99.4C248.4 96.4 244.7 93.3 240.9 90.9C237.1 88.5 232.7 86.6 228.9 85.1C225.1 83.6 222.7 82.8 217.9 82.1C213.1 81.4 204.9 80.8 199.9 80.9C194.9 81.1 191.6 82.1 187.9 82.9C184.2 83.8 182.1 84.1 177.9 85.9C173.7 87.8 167.9 90.5 162.9 93.9C157.9 97.4 151.9 102.7 147.9 106.8C143.9 110.9 141.2 114.7 138.7 118.4C136.1 122.2 134.5 125.1 132.7 129.4C130.8 133.8 128.6 138.9 127.4 144.4C126.2 149.9 125.7 157.4 125.7 162.4C125.7 167.4 126.5 170.9 127.4 174.4C128.3 177.9 129.6 180.9 130.8 183.4C132 185.9 132.7 187.4 134.4 189.4C136.1 191.5 138.8 194.3 140.9 195.9C143 197.6 144.6 198.5 146.9 199.5C149.2 200.5 151.9 201.5 154.9 201.9C157.9 202.3 162.4 202.1 164.9 201.9C167.4 201.7 167.7 201.5 169.9 200.7C172.1 199.9 175.7 198.2 177.9 196.9C180.1 195.7 180.2 196.3 182.9 193C185.7 189.8 190.7 184 194.4 177.4C198.1 170.9 203 157.5 204.9 153.6C206.8 149.7 205.4 150 205.9 153.9C206.4 157.9 207.6 170.2 208 177.4C208.4 184.7 208.4 191.8 208.3 197.4C208.1 203.1 207.8 206.3 207 211.4C206.2 216.6 204.9 222.8 203.3 228.4C201.7 234.1 199.5 240.3 197.3 245.4C195.2 250.6 193 254.9 190.3 259.4C187.6 263.9 184.7 268 181.2 272.4C177.6 276.8 174.1 281.2 168.9 285.8C163.7 290.4 155.9 296.2 149.9 299.9C143.9 303.5 139.7 305.5 132.9 307.8C126.1 310.1 116.7 312.7 108.9 313.7C101.1 314.7 91.9 314.3 85.9 313.9C79.9 313.6 76.6 312.5 72.9 311.7C69.2 310.8 68.2 310.7 63.9 308.9C59.6 307 52.6 304.3 46.9 300.5C41.2 296.8 34.8 291.8 29.5 286.4C24.3 281.1 19 273.8 15.5 268.4C12.1 263.1 10.6 259.1 8.6 254.4C6.7 249.8 4.8 244.3 3.6 240.4C2.5 236.6 2.3 236.1 1.6 231.4C1 226.8 0.2 218.8 0 212.4C-0.2 206.1 -0.3 200.8 0.6 193.4C1.6 186.1 3.2 176.9 5.5 168.4C7.9 159.9 11.3 150.4 14.6 142.4C18 134.4 21.8 127.3 25.6 120.4C29.5 113.6 33.3 107.6 37.6 101.4C42 95.3 46.3 89.6 51.6 83.4C57 77.2 62.4 71.1 69.9 64.2C77.4 57.3 89.1 47.9 96.9 42.1C104.7 36.2 109.9 33.1 116.9 29.1C123.9 25.1 131.9 21.2 138.9 18.1C145.9 14.9 151.6 12.5 158.9 10.2C166.2 7.8 174.7 5.6 182.9 4C191.2 2.4 201.7 1.1 208.4 0.4Z", SW = 651.1, SH = 531.9;
  const LOGO = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 247" width="900" height="247"><path fill="#ffffff" fill-rule="evenodd" d="M404.50 72.50 403.75 72.50 403.25 73 402.50 73.25 402 73.75 399.50 75.25 397.75 76.75 396.75 77.25 393.25 80 392.25 80.50 385.50 85.75 384.50 86.25 381.50 88.75 380.50 89.25 379.75 90 379.50 90 378.75 90.75 378.50 90.75 377.75 91.50 377.50 91.50 376.75 92.25 375.50 93 374.50 94 373.25 94.75 371.25 96.50 370.25 97 368.25 98.75 368 98.75 365.50 100.75 364.50 101.25 360.25 104.75 360 104.75 359.25 105.50 359 105.50 358.25 106.25 357 107 354.75 109 354.50 109 352.75 110.50 352.50 110.50 350.75 112.25 350.50 112.25 349.50 113.25 349.25 113.25 344.25 118.25 344 118.25 344 118.50 340 122.75 340 123 339 124 339 124.25 337.50 126 337 127 336.25 127.75 336.25 128 335.25 129.25 335 130 333.75 131.50 333.50 132.25 332.25 134 331.75 135.25 331.25 135.75 330.50 137.50 330 138 330 138.50 329 140.25 329 140.75 327 144.75 327 145.50 326.25 146.75 326 148.25 325.25 149.50 325 151.25 324.25 152.75 323.75 155.50 323.50 155.75 323.25 157.25 323 157.50 322.75 159.75 322.50 160 322.50 160.75 322.25 161 322 164.50 321.75 164.75 321.75 166 321.50 166.25 321.50 167.50 321.25 167.75 321.25 181.50 321.50 181.75 321.50 183 321.75 183.25 321.75 184.50 322 184.75 322 186.75 322.25 187 322.50 189.50 322.75 189.75 322.75 190.50 323 190.75 323.25 193 324 194.75 324.25 196.75 325 198.25 325 199 325.25 199.25 325.50 200.50 326 201.25 326.25 202.75 327 204 327 204.50 328 206.25 328 206.75 331 212.75 332 214 332.25 214.75 332.75 215.25 334.25 217.75 336.75 220.75 336.75 221 338 222.25 338 222.50 339.50 224 339.50 224.25 344.50 229.25 344.75 229.25 348.25 232.25 352.50 235 353.25 235.75 356.75 237.50 357.25 238 360.75 239.75 361.75 240 362.75 240.75 363.50 240.75 364.75 241.50 366.75 242 367.50 242.50 368.50 242.50 370 243.25 370.75 243.25 371 243.50 372.25 243.50 372.50 243.75 373.25 243.75 374.25 244.25 377.25 244.50 377.50 244.75 378.50 244.75 378.75 245 380.50 245 380.75 245.25 387.50 245.25 387.75 245.50 388.50 245.50 388.75 245.25 390.50 245.25 390.75 245.50 404.25 245.50 404.75 244.75 404.75 73ZM682.75 40 682.75 40.25 679.25 43.75 679.25 44 677.75 45.50 677.75 45.75 676 47.50 676 47.75 674 50 674 50.25 671.75 53 671.25 54 670.50 54.75 670 55.75 669 56.75 668.75 57.50 668.25 58 667.75 59 667 59.75 666.75 60.50 665.75 61.75 664.50 64.25 663.25 66 662.50 67.75 662 68.25 662 68.75 661.25 69.75 659 74.25 659 74.75 657.75 77 657.75 77.50 657.25 78 657 79.25 656 81 655.75 82.25 655 83.50 654.75 85 654.25 85.50 654 87.25 653.25 88.50 653.25 89.75 652.50 91.25 652.25 93 651.75 94 651.75 94.75 651.50 95 651.50 96.25 650.75 98 650.50 100.50 650.25 100.75 650.25 101.50 650 101.75 650 102.50 649.75 102.75 649.50 106 649.25 106.25 649 108.75 648.75 109 648.50 113.50 648.25 113.75 648.25 116.25 648 116.50 648 122 647.75 122.25 647.75 126.25 648 126.50 648 131.75 648.25 132 648.25 134.50 648.50 134.75 648.75 140 649 140.25 649 142 649.25 142.25 649.25 143 649.50 143.25 649.50 144.50 649.75 144.75 649.75 146.50 650 146.75 650 147.75 650.50 148.75 650.75 151.25 651 151.50 651 152.25 651.50 153.25 651.75 155 652.25 156 652.50 158 653.25 159.50 653.25 160.50 654 162 654.25 163.75 655 165 655.25 166.25 656 167.50 656 168 657 170 657 170.50 659 174.25 659.25 175.25 660 176.25 660 176.75 660.50 177.25 661.25 179 661.75 179.50 662 180.50 662.50 181 664 184.25 664.50 184.75 665 186 666 187.25 667 189.25 667.75 190 671 195 672 196 672 196.25 672.75 197 672.75 197.25 673.50 198 674.25 199.25 675.25 200.25 675.25 200.50 679.25 205 679.25 205.25 688.75 214.75 689 214.75 690.75 216.50 691 216.50 692.25 217.75 693.50 218.50 695.75 220.50 696 220.50 698.50 222.50 699.25 222.75 701.50 224.50 702.25 224.75 703.50 225.75 704.25 226 706.25 227.50 707 227.75 709.50 229.50 716.50 233 717 233.50 718 233.75 719 234.25 719.50 234.75 720 234.75 721 235.50 721.50 235.50 723.75 236.75 724.25 236.75 725 237.25 726.75 237.75 728.50 238.75 730 239 731.25 239.75 732 239.75 734.25 240.75 735.25 240.75 737.50 241.75 739 241.75 740.25 242.50 742 242.50 742.25 242.75 743 242.75 743.25 243 744.75 243.25 745 243.50 747 243.50 747.25 243.75 748.25 243.75 748.50 244 749.25 244 749.50 244.25 751.75 244.25 752 244.50 756 244.75 756.25 245 759 245 759.25 245.25 772.25 245.25 772.50 245 774.50 245 774.75 244.75 778.25 244.50 778.50 244.25 780.75 244.25 781 244 783 243.75 783.25 243.50 785 243.50 785.25 243.25 786 243.25 786.25 243 787.75 242.75 788 242.50 789.50 242.50 790.75 241.75 792 241.75 794.25 240.75 795.25 240.75 795.50 240.50 796 240.50 796.50 240 798 239.75 799.25 239 799.75 239 800 238.75 801.25 238.50 802.50 237.75 803 237.75 808.50 235 809 235 812 233.50 812.50 233 813.50 232.75 814 232.25 820 229.25 819.75 228.25 818.50 227 818.50 226.75 816.25 224.25 816.25 224 814 221.25 814 221 813 219.75 812.75 219 811.75 217.75 810.50 215 810 214.50 809.75 213.50 809 212.25 808.75 211 808 209.75 807.75 208.50 807.25 207.75 807.25 207 806.50 205.50 806.25 203.75 805.50 202 805.50 200.75 805.25 200.50 805.25 200 804.50 198.25 804.50 196.25 804.25 196 804.25 195.25 804 195 804 194.25 803.75 194 803.75 192.75 803.50 192.50 803.50 189.75 803.25 189.50 803.25 187 803 186.75 803 183 802.75 182.75 802.75 153 803 152.75 802.75 152.25 802.25 152 796.25 158.25 796 158.25 793.25 160.75 793 160.75 791 162.25 790.25 162.50 789.75 163 788.75 163.25 788.25 163.75 787.25 164 785.50 165 784.75 165 783.50 165.75 781.50 166 780 166.75 777.75 166.75 777.50 167 776.25 167 776 167.25 769.50 167.25 769.25 167 767.25 167 767 166.75 764.75 166.75 764.50 166.50 763.75 166.50 762.75 166 761.50 166 761.25 165.75 760.50 165.75 759.25 165 758 165 757.75 164.75 757.25 164.75 756.75 164.25 755.25 164 753.50 163 753 163 752.50 162.50 751.50 162.25 750.50 161.75 750 161.25 748.75 160.75 745.50 158.25 745.25 158.25 744 157 743.75 157 739.75 153 739.75 152.75 737.50 150.25 737.50 150 736 148 734.50 145 734 144.50 733.75 143.50 732.75 141.75 732.75 141 732 139.75 731.75 138 731 136.50 731 135 730.75 134.75 730.75 134 730.50 133.75 730.50 133.25 730.25 133 730.25 132 730 131.75 730 129 729.75 128.75 729.75 127.25 729.50 127 729.50 120 729.75 119.75 729.75 118 730 117.75 730 115.25 730.25 115 730.25 114 730.50 113.75 730.75 112.25 731 112 731 110.75 731.75 109.25 731.75 108.25 732.75 106.25 732.75 105.75 733.75 104 733.75 103.50 736.50 99 739 96 739 95.75 745.25 89.75 745.50 89.75 749.75 86.75 753.75 84.75 755 84.50 756.25 83.75 757 83.75 759.25 82.75 760.50 82.75 762.25 82 763.25 82 763.50 81.75 765.25 81.75 765.50 81.50 766.25 81.50 766.50 81.25 767.75 81.25 768 81 776.25 81 776.50 81.25 777.50 81.25 777.75 81.50 778.50 81.50 778.75 81.75 781 81.75 781.25 82 782.25 82 783.75 82.75 785 82.75 786.50 83.50 788 83.75 789.25 84.50 790.50 84.75 791 85.25 793 86 793.50 86.50 794.75 87 796.75 88.50 797.50 88.75 798.50 89.75 799.50 90.25 802.25 92.75 802.50 92.75 805.50 95.75 805.50 96 807 97.50 807.75 98.75 808.75 99.75 810 101.75 810.75 102.50 812 105 812.50 105.50 814 108.50 814 109 815 110.75 815 111.50 815.25 111.75 815.25 112.25 815.75 112.75 815.75 113.25 816 113.50 816 114.50 817 116.75 817 118.25 817.75 120 818 124.25 818.25 124.50 818.25 125.75 818.50 126 818.50 129.50 818.75 129.75 818.75 179.25 819 179.50 819 182.50 819.25 182.75 819.25 184.75 819.50 185 819.50 186.50 819.75 186.75 819.75 189 820 189.25 820 190.25 820.25 190.50 820.25 191.25 820.50 191.50 820.50 192.25 820.75 192.50 820.75 193.75 821 194 821 194.75 821.50 195.75 821.75 197.50 822.50 199 822.75 200.50 823.75 202.50 824 203.75 828.25 212.25 828.75 212.75 830.25 215.25 831.75 217 832.25 218 833.50 219.25 833.50 219.50 836 222.25 836 222.50 842.25 228.75 842.50 228.75 843.75 230 844 230 846.75 232.25 847 232.25 849 233.75 849.75 234 851.75 235.50 852.50 235.75 853 236.25 855.25 237.25 855.75 237.75 857.75 238.75 858.25 238.75 860 239.75 861.25 240 862.25 240.75 863 240.75 864.50 241.50 866 241.75 867.25 242.50 868.75 242.50 869 242.75 869.50 242.75 871.25 243.50 872.75 243.50 873 243.75 873.75 243.75 874 244 874.75 244 875 244.25 876.75 244.25 877 244.50 878.75 244.50 879 244.75 880.75 244.75 881 245 883.25 245 883.50 245.25 890.50 245.25 890.75 245.50 891.25 245.25 892.25 245.25 892.50 245.50 896 245.50 896.25 245.25 897 245.25 897.25 245.50 897.75 245.50 898.75 244.75 898.75 176 899 175.75 899 163.75 898.75 163.50 898.75 134.25 898.50 134 898.50 125 898.25 124.75 898.25 120 898 119.75 898 117.50 897.75 117.25 897.75 115.75 897.50 115.50 897.25 111.50 897 111.25 897 110.25 896.75 110 896.75 109 896.50 108.75 896.50 107 896.25 106.75 896.25 106 895.75 105 895.75 104 895.50 103.75 895.50 102 894.75 100.50 894.75 99 894.50 98.75 894.50 98 893.75 96.75 893.75 95.25 893 94 892.75 92 892 90.75 891.75 89.25 891.25 88.50 890.50 85.75 890 85 889.75 83.75 888.75 82 888.75 81.50 888 80.25 888 79.75 887 78 886.75 76.75 886.25 76.25 886 75.25 885.50 74.25 885 73.75 885 73.25 882.50 68.25 882 67.75 881.50 66.50 881 66 879.50 63 876 58 875.75 57.25 875 56.50 873.50 54 872.75 53.25 872.75 53 872 52.25 872 52 871.25 51.25 871.25 51 870.50 50.25 869.75 49 868.25 47.50 868.25 47.25 866.75 45.75 866.75 45.50 858.75 37 858.50 37 851 30 850.75 30 849.75 29 849.50 29 847.75 27.25 847.50 27.25 846.75 26.50 846.50 26.50 845.75 25.75 845.50 25.75 844.75 25 843.50 24.25 842.50 23.25 841.75 23 841.25 22.50 838.75 21 838 20.25 837.25 20 834.50 18 831.50 16.50 831 16 825 13 824.50 13 823 12 822.50 12 818.50 10 817.25 9.75 814.25 8.25 812.25 7.75 811.50 7.25 809.50 6.75 808.75 6.25 807.25 6 805.75 5.25 803.75 5 802.50 4.25 801 4.25 799.25 3.50 796.75 3.25 796.50 3 796 3 795.75 2.75 794.75 2.75 794.50 2.50 792.50 2.50 792.25 2.25 791.25 2.25 791 2 790 2 789.75 1.75 784.25 1.50 784 1.25 782 1.25 781.75 1 775 1 774.75 0.75 770.75 0.75 770.50 1 764 1 763.75 1.25 761 1.25 760.75 1.50 758.75 1.50 758.50 1.75 755.75 1.75 755.50 2 754.50 2 754.25 2.25 753.25 2.25 753 2.50 751.25 2.50 751 2.75 750.25 2.75 750 3 749.25 3 749 3.25 746.25 3.50 744.50 4.25 743 4.25 741.50 5 739.50 5.25 738.25 6 737.25 6 735.75 6.75 735.25 6.75 734.25 7.25 733.50 7.25 732.25 8 731 8.25 729.75 9 728.50 9.25 727.25 10 726 10.25 725.50 10.75 724.25 11 722.50 12 722 12 721 12.75 720.50 12.75 719.50 13.25 719 13.75 718.50 13.75 713.50 16.25 713 16.75 711.75 17.25 711.25 17.75 710 18.25 709.50 18.75 708.75 19 706.75 20.50 706 20.75 705.50 21.25 702.25 23.25 701.50 24 699.75 25 699 25.75 698.75 25.75 698 26.50 696.75 27.25 695.75 28.25 695.50 28.25 694 29.75 693.75 29.75 690.50 32.75 690.25 32.75ZM405.50 1 405 0.75 322.75 0.75 322.25 1 322 1.50 322 2.25 322.25 2.50 322.25 3.25 322 3.50 322 108.75 322.50 109.25 323.25 109 327 105.75 327.25 105.75 328 105 329.25 104.25 330.75 102.75 331 102.75 331.75 102 332.50 101.75 334.75 99.75 335 99.75 335.75 99 336 99 336.75 98.25 338 97.50 339.25 96.25 341.25 95 342.50 93.75 342.75 93.75 343.50 93 344.25 92.75 345.25 91.75 347 90.75 349 89 349.25 89 351.75 87 352 87 353.50 85.50 355.25 84.50 356.25 83.50 358.25 82.25 359 81.50 359.25 81.50 360 80.75 361.25 80 362.25 79 363.25 78.50 364.25 77.50 364.50 77.50 365.50 76.50 366.75 75.75 370.25 72.75 370.50 72.75 371.25 72 372 71.75 374.50 69.50 374.75 69.50 375.50 68.75 376.75 68 378 66.75 378.25 66.75 379.25 65.75 379.50 65.75 380.50 64.75 380.75 64.75 382.50 63 382.75 63 390 55.75 390 55.50 392 53.25 392.75 52 393.75 51 394.50 49.50 395.25 48.75 397 45.25 397.50 44.75 397.75 43.75 398.75 42 398.75 41.50 399.75 39.75 399.75 39 400.75 37.25 400.75 36.25 401.50 35 401.75 33.25 402.75 31 402.75 29.75 403 29.50 403 28.75 403.75 27 403.75 25 404 24.75 404 24.25 404.50 23.25 404.50 22.50 404.75 22.25 404.75 18.50 405 18.25 405 16.50 405.25 16.25 405.25 14.50 405.50 14.25 405.50 8.50 405.75 8.25 405.75 3.25 405.50 3 405.75 1.50ZM0.75 1.50 1.75 3.25 2 4.50 3.25 6.75 3.25 7.25 4.25 9 4.25 9.50 4.75 10 5 11 5.50 12 6 12.50 6 13 9.25 19.25 9.25 19.75 10 20.75 10 21.25 12 25 12 25.50 12.75 26.50 13 27.50 14.75 30.75 14.75 31.25 16 33.50 16 34 20 41.75 20 42.25 22.25 46.50 22.25 47 23 48 23 48.50 23.50 49.50 24 50 24 50.50 25.25 52.75 25.25 53.25 25.75 53.75 26 54.75 26.75 55.75 26.75 56.25 27.25 57.25 27.75 57.75 27.75 58.25 31 64.50 31 65 31.75 66 31.75 66.50 35 72.75 35 73.25 36.25 75.50 36.25 76 37 77 37.25 78.25 37.75 78.75 38.25 79.75 38.25 80.25 38.75 80.75 39.25 81.75 39.25 82.25 39.75 82.75 40 83.75 43 89.50 43 90 44 91.50 44 92 46 95.75 46 96.25 47.25 98.50 47.25 99 47.75 99.50 47.75 100 49.25 102.75 49.25 103.25 56 116.75 56 117.25 57 119 57 119.50 58 121 58 121.50 59 123.25 59 123.75 59.50 124.25 59.75 125.25 62 129.50 62 130 66.25 138.25 66.25 138.75 67.25 140.50 67.25 141 68.25 142.75 68.25 143.25 69 144.25 69 144.75 70 146.50 70 147 70.75 148 71 149 78 163 78 163.50 78.75 164.50 78.75 165 80 167.25 80 167.75 82 171.50 82 172 87.25 182.50 87.25 183 88.25 184.75 88.25 185.25 88.75 185.75 89 186.75 90 188.50 90 189 91 190.50 91 191 93.75 196.50 93.75 197 94.25 198 94.75 198.50 95 199.50 95.50 200 97.25 203.75 97.75 204.25 98.25 205.50 98.75 206 99.25 207.25 100.25 208.50 100.50 209.25 102.50 211.75 103 212.75 104.25 214 104.25 214.25 111.50 221.50 111.75 221.50 112.75 222.50 114 223.25 115 224.25 115.25 224.25 118 226.25 121.50 228 122 228.50 123 228.75 126.50 230.50 127.25 230.50 128.75 231.25 129.50 231.25 131.25 232 132.50 232 132.75 232.25 133.50 232.25 133.75 232.50 135.25 232.75 135.50 233 137.75 233 138 233.25 139.25 233.25 139.50 233.50 141.75 233.50 142 233.75 147.75 233.75 148 233.50 150 233.50 150.25 233.25 151.75 233.25 152 233 154.50 233 154.75 232.75 155.50 232.75 156.50 232.25 157.75 232.25 158 232 159 232 160.75 231.25 161.75 231.25 162.50 230.75 164 230.50 165.50 229.75 166 229.75 167.75 228.75 168.25 228.75 171.25 227.25 171.75 226.75 173 226.25 173.50 225.75 174.25 225.50 174.75 225 177.25 223.50 178 222.75 179.25 222 181.25 220 181.50 220 187 214.25 187 214 187.75 213.25 187.75 213 188.50 212.25 188.50 212 190 210 190.25 209.25 191.50 207.50 192 206.25 192.50 205.75 193 204.50 193.50 204 195 200.75 195.75 199.75 196 198.75 196.50 198.25 196.50 197.75 199.75 191.50 199.75 191 200.50 190 200.50 189.50 202.25 186.25 202.25 185.75 204 182.50 204 182 207 176.25 207 175.75 207.50 175.25 208 174.25 208 173.75 208.50 173.25 209 172.25 209 171.75 209.75 170.75 209.75 170.25 213.75 162.50 213.75 162 214.50 161 214.50 160.50 222.75 144.25 222.75 143.75 223.25 142.75 223.75 142.25 223.75 141.75 224.75 140 224.75 139.50 225.50 138.50 225.75 137.50 226.50 136.50 226.75 135.50 227.50 134.50 227.75 133.50 228.50 132.50 228.75 131.50 229.50 130.50 229.75 129.50 230.50 128.50 230.75 127.50 231.50 126.50 231.75 125.50 232.75 124 232.75 123.50 234.50 120.25 234.50 119.75 236 117 236 116.50 242.75 103.25 243 102.25 243.75 101.25 244 100.25 244.75 99.25 245 98.25 245.75 97.25 245.75 96.75 249 90.50 249 90 249.75 89 252 84.50 252 84 255 78.25 255 77.75 255.50 77.25 256 76.25 256.25 75.25 256.75 74.75 256.75 74.25 260.75 66.50 260.75 66 261.75 64.50 261.75 64 265.50 56.75 265.50 56.25 269 49.25 269 48.75 269.50 48.25 269.75 47.25 272.25 42.25 272.75 41.75 272.75 41.25 274.25 38.25 274.75 37.75 274.75 37.25 275.25 36.25 275.75 35.75 275.75 35.25 277.75 31.50 277.75 31 278.50 30 278.50 29.50 281.25 24.25 281.25 23.75 285.75 14.75 285.75 14.25 287 12 287 11.50 287.75 10.50 288 9.25 288.50 8.75 288.75 7.75 289.75 6 289.75 5.50 290.75 3.75 290.75 3.25 291.75 1.75 291.75 1 291.50 0.75 280.75 0.75 280.50 1 246.50 1 246.25 1.25 244.25 1.25 244 1.50 242.25 1.50 242 1.75 240 1.75 238.25 2.50 236.75 2.50 235 3.25 234 3.25 233.75 3.50 233.25 3.50 232.50 4 230.75 4.25 229.50 5 228.25 5.25 227.25 6 226 6.25 224.75 7 224.25 7 221.75 8.25 221.25 8.75 216.50 11 215.75 11.75 214.50 12.25 214 12.75 213.25 13 212.50 13.75 211.25 14.25 208 16.75 207.75 16.75 207 17.50 206.75 17.50 202.75 21 202.50 21 199.50 24 199.25 24 198.50 25 198.25 25 198.25 25.25 193.50 30.25 193.50 30.50 192.50 31.50 192.50 31.75 191.50 32.75 190.25 34.75 189.50 35.50 189.50 35.75 188.50 37 188.25 37.75 187.25 39 185.75 42 185.25 42.50 179 55 179 55.50 178.25 56.50 178.25 57 177 59.25 177 59.75 174.75 64.25 174.75 64.75 173.75 66.50 173.75 67 173.25 67.50 173 68.50 169 76.50 169 77 168 78.50 168 79 167 80.75 167 81.25 166 82.75 166 83.25 165 85 165 85.50 164 87.25 164 87.75 162 91.50 162 92 161.25 93 161.25 93.50 156 103.75 156 104.25 155 105.75 155 106.25 152 112 152 112.50 151.25 113.50 151.25 114 150.25 115.75 150.25 116.25 149.25 118 149.25 118.50 148 120.75 148 121.25 145.75 125.50 144.75 125.50 144 124.25 144 123.75 142.25 120.25 142.25 119.75 141.50 118.50 141.50 118 140.75 116.75 140.75 116.25 140 115 140 114.50 139 112.75 139 112.25 136.75 107.75 136.50 106.50 135.75 105.50 135.50 104.25 134.75 103.25 134.75 102.75 133.75 101 133.50 100 133 99.50 133 99 131.75 96.75 131.75 96.25 130.75 94.50 130.75 94 129.75 92.50 129.75 92 128.75 90.25 128.50 89.25 128 88.75 128 88.25 126.75 86 126.75 85.50 125.75 83.75 125.75 83.25 124.75 81.50 124.75 81 123.75 79.25 123.75 78.75 119.75 70.75 119.75 70.25 118.50 68 118.50 67.50 117.75 66.50 117.75 66 116.75 64.25 116.75 63.75 115.75 62.25 115.75 61.75 114.75 60 114.75 59.50 113.75 57.75 113.75 57.25 112.75 55.50 112.75 55 108 45.50 107.50 45 106.75 43.25 106.25 42.75 104.75 39.75 103 37.50 102.75 36.75 102 36 102 35.75 100 33.25 100 33 97 29.50 97 29.25 95.25 27.50 95.25 27.25 88.50 20.50 88.25 20.50 86.75 19 85.50 18.25 82 15.25 81.75 15.25 79 13.25 78.25 13 77 12 76.25 11.75 75.75 11.25 72.75 9.75 72.25 9.25 71.25 9 70.75 8.50 69.75 8 69.25 8 68.75 7.50 67.75 7 67.25 7 66 6.25 64.75 6 63.75 5.25 63 5.25 61 4.25 60 4.25 58.50 3.50 56.50 3.25 56.25 3 54.75 2.75 54.50 2.50 53.25 2.50 53 2.25 52 2.25 51.75 2 51 2 50.75 1.75 46.75 1.50 46.50 1.25 45 1.25 44.75 1 42.25 1 42 0.75 1.50 0.75 1 1ZM640 0.50 631.75 0.50 631.50 0.75 622 0.75 621.75 1 617.75 1 617.50 1.25 615 1.25 614.75 1.50 608.75 1.75 608.50 2 607.25 2 607 2.25 606 2.25 605.75 2.50 603.25 2.50 603 2.75 602 2.75 601.75 3 601 3 600.75 3.25 599 3.25 598.75 3.50 597.75 3.50 597.50 3.75 596 4 595.75 4.25 594 4.25 592.50 5 590.50 5.25 589 6 587.25 6.25 586 7 585 7 583.50 7.75 582 8 581.75 8.25 578.25 9.25 577 10 575.50 10.25 574.50 11 573.75 11 572 12 571.25 12 570.75 12.50 569.75 13 569.25 13 568 13.75 566.75 14 565.75 14.75 565.25 14.75 562.50 16.25 562 16.25 559 17.75 558.50 18.25 556.25 19.25 555.75 19.75 554 20.50 553.50 21 552.25 21.50 550.50 22.75 549.25 23.25 547 25 546.25 25.25 545.50 26 543 27.50 541.25 29 539.25 30.25 538.25 31.25 538 31.25 537 32.25 536.75 32.25 534.50 34.25 534.25 34.25 532.75 35.75 532.50 35.75 531.50 36.75 531.25 36.75 529.75 38.25 529.50 38.25 523.25 44.25 523.25 44.50 516.25 51.75 516.25 52 513.75 54.75 513.75 55 512.75 56 512.75 56.25 510.50 59 509.50 60.75 507.25 63.50 506.75 64.50 505 66.75 504.75 67.50 504 68.25 503.75 69 502.25 71 501 73.50 499.25 76 497.75 79.25 497.25 79.75 494 86.25 494 86.75 492.50 89.50 492.25 90.75 491.75 91.50 491.75 92 490.75 94 490.75 94.50 490 96 489.75 97.25 489 98.50 488.75 100 488 101.25 488 102.25 487.75 102.50 487.75 103 487 104.25 487 105 486 107.25 486 108.25 485.75 108.50 485.75 109.25 485 110.75 484.75 112.75 484 114.25 483.75 116.75 483 118.50 483 120 482.75 120.25 482.75 121 482.25 121.75 482.25 122.50 482 122.75 482 125.25 481.75 125.50 481.75 126.25 481.50 126.50 481.50 127 481.25 127.25 481.25 128.25 481 128.50 481 131.25 480.75 131.50 480.75 132.75 480.50 133 480.50 134 480.25 134.25 480 140.50 479.75 140.75 479.75 142.75 479.50 143 479.50 144.75 479.25 145 479.25 155.75 479 156 479 244.50 479.50 245.25 494.25 245.25 494.50 245 496.75 245 497 244.75 498.50 244.75 498.75 244.50 500.25 244.50 500.50 244.25 502.50 244.25 502.75 244 503.50 244 503.75 243.75 504.50 243.75 504.75 243.50 506.25 243.50 506.50 243.25 507.25 243.25 507.50 243 509 242.75 509.25 242.50 510.50 242.50 512 241.75 513 241.75 515 240.75 516.50 240.50 517 240 518.25 239.75 519.50 239 520.75 238.75 521.75 238 523.25 237.50 523.75 237 525.50 236.25 527.25 235 528.50 234.50 529 234 531.50 232.50 532.25 231.75 533 231.50 536.25 228.75 536.50 228.75 538.75 226.50 539 226.50 544.75 220.50 544.75 220.25 545.75 219.25 545.75 219 547.25 217.25 547.25 217 549.25 214.25 549.75 213 550.25 212.50 550.75 211.25 551.25 210.75 552.25 208.50 552.75 208 553 207 555 203 555.25 201.75 556 200.25 556.25 198.75 557 197.25 557 196 557.75 194.50 558 192 558.75 190.25 558.75 188 559 187.75 559 186.25 559.25 186 559.25 185 559.50 184.75 559.50 183.75 559.75 183.50 559.75 176 560 175.75 560 150.25 559.75 150 560 149.50 560 139.50 560.25 139.25 560.25 136.75 560.50 136.50 560.50 134.50 560.75 134.25 560.75 130.75 561 130.50 561 129.25 561.25 129 561.25 128.25 561.50 128 561.75 125 562.25 124 562.50 122 562.75 121.75 562.75 121.25 563.50 119.50 563.50 118.75 563.75 118.50 564 117.25 564.50 116.50 564.75 115.25 566.75 111.25 566.75 110.75 567.50 109.75 567.50 109.25 568 108.75 568.75 107 569.25 106.50 569.75 105.25 570.75 104 571 103.25 571.75 102.50 571.75 102.25 572.50 101.50 573.25 100.25 574.50 99 574.50 98.75 581 92.25 581.25 92.25 582.50 91 582.75 91 586.50 88 586.75 88 590.25 85.50 592.75 84.25 593.25 83.75 593.75 83.75 594.75 83.25 595.25 82.75 595.75 82.75 599.50 80.75 600 80.75 606 77.75 606.50 77.25 607.25 77 608.50 76 609.25 75.75 610 75 610.75 74.75 612.50 73.25 613.50 72.75 616.75 70 617 70 618.25 68.75 618.50 68.75 623.50 63.75 623.50 63.50 625.25 61.50 625.25 61.25 627.50 58.50 628 57.50 628.75 56.75 629 56 631.25 52.75 632 51 632.50 50.50 634 47.50 634 47 634.75 45.75 634.75 45.25 635.75 43.50 636 42 636.75 40.75 636.75 40 637.75 37.75 638 35.75 638.50 35 638.50 34.25 638.75 34 638.75 32.75 639 32.50 639 31.50 639.25 31.25 639.50 29.25 639.75 29 639.75 26.50 640 26.25 640 24.25 640.25 24 640.25 22.25 640.50 22 640.50 14.75 640.75 14.50 640.75 1.25Z"/></svg>';
  const EGEO = "img/egeo.webp";
  const MODELOS = "../modelos/";
  const movil = innerWidth < 760 || matchMedia("(pointer:coarse)").matches;
  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
  {
    const c = document.createElement("canvas");
    c.width = c.height = 160;
    const x = c.getContext("2d"), d = x.createImageData(160, 160);
    for (let i = 0; i < d.data.length; i += 4) {
      const v = Math.random() * 255;
      d.data[i] = d.data[i + 1] = d.data[i + 2] = v;
      d.data[i + 3] = 255;
    }
    x.putImageData(d, 0, 0);
    document.getElementById("grano").style.background = `url(${c.toDataURL()})`;
  }
  const respiro = () => new Promise((r) => setTimeout(r, 0));
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  const simbolo = new Path2D(D);
  const azar = /* @__PURE__ */ (() => {
    let s2 = 7;
    return () => (s2 = s2 * 16807 % 2147483647) / 2147483647;
  })();
  try {
    await Promise.all(["800 100px Figtree", "700 40px Figtree", "400 100px Anton"].map((f) => document.fonts.load(f)));
  } catch (e) {
  }
  const logoAzul = await new Promise((r) => {
    const i = new Image();
    i.onload = () => r(i);
    i.onerror = () => r(null);
    i.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(LOGO.replace(/#0B0B0F|#ffffff/gi, "#2E43E0"));
  });
  const logoBlanco = await new Promise((r) => {
    const i = new Image();
    i.onload = () => r(i);
    i.onerror = () => r(null);
    i.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(LOGO.replace(/#0B0B0F|#2E43E0/gi, "#ffffff"));
  });
  const imagen = (src) => new Promise((r) => {
    const i = new Image();
    i.onload = () => r(i);
    i.onerror = () => r(null);
    i.src = new URL(src, location.href).href;
  });
  const [egeoImg, ...grafs] = await Promise.all([EGEO, ...["burbuja", "salvaje", "firma", "bloque", "gotica", "llamas", "halo", "punta"].map((n) => `grafitis/${n}.webp`)].map(imagen));
  const GRAF = grafs.filter(Boolean);
  let grafProximo = 0;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: !movil, powerPreference: "high-performance" });
  } catch (e) {
    document.getElementById("inicio").classList.add("sin3d");
    throw e;
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio, movil ? 1 : 1.6));
  renderer.setSize(innerWidth, innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.95;
  const portada = document.getElementById("inicio");
  portada.prepend(renderer.domElement);
  let enVista = true;
  new IntersectionObserver((e) => enVista = e[0].isIntersecting).observe(portada);
  RectAreaLightUniformsLib.init();
  const s = new THREE.Scene();
  s.background = new THREE.Color("#05060a");
  s.fog = new THREE.FogExp2("#080a12", 0.017);
  s.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  s.environmentIntensity = 0.16;
  s.add(new THREE.HemisphereLight("#4a58a8", "#0a0a10", 0.5));
  const CALLE = 6, VER = 4.2, ESQ = CALLE + VER, ALTO_V = 0.18;
  const metal = new THREE.MeshStandardMaterial({ color: "#1a1c22", roughness: 0.45, metalness: 0.8 });
  const sombraTex = lienzo(128, 128, (x, w, h) => {
    const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, "rgba(0,0,0,.75)");
    g.addColorStop(0.55, "rgba(0,0,0,.35)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    x.fillStyle = g;
    x.fillRect(0, 0, w, h);
  });
  const sombraMat = new THREE.MeshBasicMaterial({ map: sombraTex, transparent: true, depthWrite: false });
  const enVereda = (x, z) => Math.abs(x) > CALLE && Math.abs(z) > CALLE;
  const sueloY = (x, z) => enVereda(x, z) ? ALTO_V : 0.02;
  const baldosa = lienzo(256, 256, (x, w, h) => {
    x.fillStyle = "#34363e";
    x.fillRect(0, 0, w, h);
    x.strokeStyle = "#22232a";
    x.lineWidth = 3;
    for (let i = 0; i <= 4; i++) {
      x.beginPath();
      x.moveTo(i * 64, 0);
      x.lineTo(i * 64, h);
      x.stroke();
      x.beginPath();
      x.moveTo(0, i * 64);
      x.lineTo(w, i * 64);
      x.stroke();
    }
    for (let i = 0; i < 1400; i++) {
      const v = 36 + Math.random() * 28 | 0;
      x.fillStyle = `rgba(${v},${v},${v + 5},.5)`;
      x.fillRect(Math.random() * w, Math.random() * h, 2, 2);
    }
    for (let i = 0; i < 6; i++) {
      x.fillStyle = "rgba(10,10,14,.35)";
      x.beginPath();
      x.ellipse(Math.random() * w, Math.random() * h, 6 + Math.random() * 14, 3 + Math.random() * 6, Math.random() * 3, 0, Math.PI * 2);
      x.fill();
    }
  });
  baldosa.wrapS = baldosa.wrapT = THREE.RepeatWrapping;
  const relieve = lienzo(256, 256, (x, w, h) => {
    x.fillStyle = "#808080";
    x.fillRect(0, 0, w, h);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
      const v = 118 + azar() * 30 | 0;
      x.fillStyle = `rgb(${v},${v},${v})`;
      x.fillRect(i * 64 + 3, j * 64 + 3, 58, 58);
      for (let k = 0; k < 9; k++) for (let l = 0; l < 9; l++) {
        x.fillStyle = "rgba(255,255,255,.18)";
        x.beginPath();
        x.arc(i * 64 + 8 + k * 6, j * 64 + 8 + l * 6, 1.6, 0, 7);
        x.fill();
      }
    }
    x.fillStyle = "#202020";
    for (let i = 0; i <= 4; i++) {
      x.fillRect(i * 64 - 2, 0, 4, h);
      x.fillRect(0, i * 64 - 2, w, 4);
    }
    for (let i = 0; i < 1800; i++) {
      const v = azar() * 255 | 0;
      x.fillStyle = `rgba(${v},${v},${v},.25)`;
      x.fillRect(azar() * w, azar() * h, 2, 2);
    }
    x.strokeStyle = "rgba(30,30,30,.8)";
    x.lineWidth = 1.5;
    for (let i = 0; i < 3; i++) {
      x.beginPath();
      let px = azar() * w, py = azar() * h;
      x.moveTo(px, py);
      for (let k = 0; k < 6; k++) {
        px += (azar() - 0.5) * 30;
        py += (azar() - 0.5) * 30;
        x.lineTo(px, py);
      }
      x.stroke();
    }
  });
  relieve.colorSpace = THREE.NoColorSpace;
  relieve.wrapS = relieve.wrapT = THREE.RepeatWrapping;
  await respiro();
  const pinturaCordon = lienzo(512, 64, (x, w, h) => {
    x.fillStyle = "#6f7078";
    x.fillRect(0, 0, w, h);
    x.fillStyle = "#d9a91c";
    x.fillRect(0, 0, w, h);
    for (let i = 0; i < 160; i++) {
      x.fillStyle = `rgba(${azar() < 0.5 ? "110,110,118" : "60,52,30"},${0.3 + azar() * 0.5})`;
      x.beginPath();
      x.ellipse(azar() * w, azar() * h, 2 + azar() * 14, 1 + azar() * 5, 0, 0, 7);
      x.fill();
    }
    x.fillStyle = "rgba(0,0,0,.35)";
    x.fillRect(0, h - 10, w, 10);
  });
  pinturaCordon.wrapS = THREE.RepeatWrapping;
  pinturaCordon.repeat.set(10, 1);
  const cordonMat = new THREE.MeshStandardMaterial({ map: pinturaCordon, roughness: 0.45, metalness: 0.05 });
  const RC = 3.4;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) vereda(sx, sz);
  const espejo = new Reflector(new THREE.PlaneGeometry(300, 300), { textureWidth: innerWidth * (movil ? 0.25 : 0.6), textureHeight: innerHeight * (movil ? 0.25 : 0.6), color: "#7f8899" });
  espejo.rotation.x = -Math.PI / 2;
  s.add(espejo);
  const asfalto = lienzo(1024, 1024, (x, w, h) => {
    const al2 = Math.random;
    x.fillStyle = "#25272d";
    x.fillRect(0, 0, w, h);
    const mancha = (cx, cy, r, c) => {
      for (const dx of [-w, 0, w]) for (const dy of [-h, 0, h]) {
        const g = x.createRadialGradient(cx + dx, cy + dy, 0, cx + dx, cy + dy, r);
        g.addColorStop(0, c);
        g.addColorStop(1, "rgba(0,0,0,0)");
        x.fillStyle = g;
        x.fillRect(cx + dx - r, cy + dy - r, r * 2, r * 2);
      }
    };
    for (let i = 0; i < 40; i++) mancha(al2() * w, al2() * h, 60 + al2() * 170, al2() < 0.55 ? "rgba(0,0,0,.24)" : "rgba(130,134,146,.09)");
    for (let i = 0, n = movil ? 35e3 : 7e4; i < n; i++) {
      const k = al2(), sz = 0.7 + al2() * 1.9;
      x.fillStyle = k < 0.55 ? `rgba(0,0,0,${0.3 + al2() * 0.4})` : `rgba(${130 + al2() * 90 | 0},${130 + al2() * 90 | 0},${136 + al2() * 90 | 0},${0.14 + al2() * 0.34})`;
      x.fillRect(al2() * w, al2() * h, sz, sz);
    }
    x.strokeStyle = "rgba(6,6,8,.55)";
    x.lineCap = "round";
    x.lineJoin = "round";
    for (let i = 0; i < 9; i++) {
      let px = 80 + al2() * (w - 160), py = 80 + al2() * (h - 160);
      x.lineWidth = 1 + al2() * 2.2;
      x.beginPath();
      x.moveTo(px, py);
      for (let k = 0; k < 18; k++) {
        px = Math.min(w - 20, Math.max(20, px + (al2() - 0.5) * 44));
        py = Math.min(h - 20, Math.max(20, py + (al2() - 0.5) * 44));
        x.lineTo(px, py);
      }
      x.stroke();
    }
    for (let i = 0; i < 3; i++) {
      x.fillStyle = "rgba(10,10,13,.38)";
      x.beginPath();
      x.roundRect(100 + al2() * (w - 420), 100 + al2() * (h - 420), 120 + al2() * 200, 80 + al2() * 150, 12);
      x.fill();
    }
    x.globalCompositeOperation = "destination-out";
    for (let i = 0; i < 16; i++) {
      const cx = al2() * w, cy = al2() * h, rx = 20 + al2() * 70, ry = 8 + al2() * 24, a = al2() * 3;
      for (const dx of [-w, 0, w]) for (const dy of [-h, 0, h]) {
        x.fillStyle = "rgba(0,0,0,.45)";
        x.beginPath();
        x.ellipse(cx + dx, cy + dy, rx, ry, a, 0, 7);
        x.fill();
      }
    }
  });
  asfalto.wrapS = asfalto.wrapT = THREE.RepeatWrapping;
  asfalto.repeat.set(36, 36);
  await respiro();
  const piso = new THREE.Mesh(new THREE.PlaneGeometry(300, 300), new THREE.MeshStandardMaterial({ map: asfalto, transparent: true, opacity: 0.86, roughness: 0.5, metalness: 0.1 }));
  piso.rotation.x = -Math.PI / 2;
  piso.position.y = 0.02;
  s.add(piso);
  const pintura = new THREE.MeshStandardMaterial({ color: "#d4d6de", roughness: 0.5, transparent: true, opacity: 0.8 });
  const SENDA = CALLE + 1.6;
  for (const sg of [-1, 1]) {
    for (let i = 0; i < 8; i++) {
      const o = -CALLE + 0.75 + i * 1.5;
      raya(sg * SENDA, o, 2.6, 0.7);
      raya(o, sg * SENDA, 0.7, 2.6);
    }
    raya(-sg * (CALLE + 3.4), sg * CALLE / 2, 0.3, CALLE - 0.4);
    raya(-sg * CALLE / 2, -sg * (CALLE + 3.4), CALLE - 0.4, 0.3);
    for (let i = 0; i < 14; i++) {
      const p = sg * (ESQ + 2 + i * 6);
      raya(p, 0, 3, 0.18);
      raya(0, p, 0.18, 3);
    }
  }
  const PANO_W = 12, PANO_H = 24;
  const FAC = { piedra: fachada("piedra"), ladrillo: fachada("ladrillo"), vidrio: fachada("vidrio"), oscura: fachada("oscura") };
  const techo = new THREE.MeshStandardMaterial({ color: "#1c1d22", roughness: 0.9 });
  const rect = (x0, z0, x1, z1) => {
    const p = new THREE.Shape();
    p.moveTo(x0, -z0);
    p.lineTo(x1, -z0);
    p.lineTo(x1, -z1);
    p.lineTo(x0, -z1);
    p.closePath();
    return p;
  };
  const corniza = new THREE.MeshStandardMaterial({ color: "#b5ad9c", roughness: 0.7 });
  const R = 6;
  const negroPanel = new THREE.MeshStandardMaterial({ color: "#1b1d22", roughness: 0.55, metalness: 0.5 });
  extruir(plantaEsquina(-1, -1), 25.3 - 6.6, [techo, negroPanel], 6.6);
  const piedraClara = new THREE.MeshStandardMaterial({ color: "#b8b0a0", roughness: 0.82 }), piedraOsc = new THREE.MeshStandardMaterial({ color: "#8d857a", roughness: 0.85 });
  {
    const y = torreReal(-57, -57, -12, -12, 25.3, 12, { cornisas: [4, 8], prob: 0.03 });
    const y2 = torreReal(-51, -51, -16.5, -16.5, y, 7, { ladrillo: true, prob: 0.025 });
    torreReal(-45, -45, -21, -21, y2, 4, { prob: 0.02 });
  }
  const A = ESQ + 0.2;
  torre(A, -A - 22, A + 22, -A, 40, "ladrillo", [[0.8, 8, "piedra"]]);
  torre(A + 22, -A - 30, A + 46, -A, 62, "vidrio");
  torre(-A - 26, A, -A, A + 20, 34, "piedra", [[0.75, 10]]);
  torre(-A - 26, A + 20, -A, A + 46, 52, "oscura");
  for (const [x0, z0, x1, z1, h, t2, r] of [[-60, -110, -32, -80, 120, "vidrio", [[0.7, 30], [0.5, 20]]], [-28, -110, 6, -86, 92, "piedra", [[0.8, 14], [0.6, 12]]], [10, -120, 40, -92, 140, "vidrio", [[0.75, 25]]], [-100, -40, -72, -10, 70, "ladrillo", []], [-100, 10, -72, 40, 48, "piedra", [[0.7, 10]]], [60, -70, 90, -44, 85, "oscura", [[0.6, 18]]], [-120, -90, -80, -60, 100, "vidrio", []]])
    torre(x0, z0, x1, z1, h, t2, r);
  const rojo = new THREE.MeshBasicMaterial({ color: "#ff2a1a", toneMapped: false });
  const balizas = [];
  for (const [x, z, h] of [[-46, -95, 170], [25, -106, 165], [-11, -98, 118]]) {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.3, 14, 8), metal);
    p.position.set(x, h + 7, z);
    s.add(p);
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.45, 10, 8), rojo.clone());
    b.position.set(x, h + 14.3, z);
    s.add(b);
    balizas.push(b);
  }
  const NEGOCIOS = [
    { n: "La Espiga", r: "Panadería", f: "#5b3a22", l: "#f3e2c4", fuente: "700 {}px Georgia, serif", logo: (x, c, y, s2) => {
      x.strokeStyle = "#f3e2c4";
      x.lineWidth = s2 * 0.08;
      x.beginPath();
      x.moveTo(c, y + s2 * 0.45);
      x.lineTo(c, y - s2 * 0.4);
      x.stroke();
      x.fillStyle = "#e8c27a";
      for (let i = 0; i < 4; i++) for (const k of [-1, 1]) {
        x.beginPath();
        x.ellipse(c + k * s2 * 0.14, y - s2 * 0.25 + i * s2 * 0.17, s2 * 0.09, s2 * 0.17, k * 0.5, 0, 7);
        x.fill();
      }
    } },
    { n: "Burbuja", r: "Lavadero", f: "#1f6fa8", l: "#ffffff", logo: (x, c, y, s2) => {
      x.strokeStyle = "#ffffff";
      x.lineWidth = s2 * 0.07;
      for (const [dx, dy, r] of [[-0.15, 0.1, 0.28], [0.22, -0.12, 0.2], [0.18, 0.3, 0.12]]) {
        x.beginPath();
        x.arc(c + dx * s2, y + dy * s2, r * s2, 0, 7);
        x.stroke();
      }
    } },
    { n: "El Tornillo", r: "Ferretería", f: "#b8321c", l: "#ffffff", fuente: "400 {}px Anton, Impact, sans-serif", logo: (x, c, y, s2) => {
      x.fillStyle = "#ffffff";
      x.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = Math.PI / 6 + i * Math.PI / 3;
        x.lineTo(c + Math.cos(a) * s2 * 0.42, y + Math.sin(a) * s2 * 0.42);
      }
      x.closePath();
      x.fill();
      x.fillStyle = "#b8321c";
      x.beginPath();
      x.arc(c, y, s2 * 0.18, 0, 7);
      x.fill();
    } },
    { n: "Farmacia del Barrio", r: "", f: "#0f7a4a", l: "#ffffff", logo: (x, c, y, s2) => {
      x.fillStyle = "#ffffff";
      x.fillRect(c - s2 * 0.12, y - s2 * 0.4, s2 * 0.24, s2 * 0.8);
      x.fillRect(c - s2 * 0.4, y - s2 * 0.12, s2 * 0.8, s2 * 0.24);
    } },
    { n: "Grano", r: "Café de barrio", f: "#2b1d16", l: "#e8c99a", fuente: "800 {}px Figtree, sans-serif", logo: (x, c, y, s2) => {
      x.fillStyle = "#8a5a35";
      x.beginPath();
      x.ellipse(c, y, s2 * 0.28, s2 * 0.4, 0.5, 0, 7);
      x.fill();
      x.strokeStyle = "#2b1d16";
      x.lineWidth = s2 * 0.06;
      x.beginPath();
      x.moveTo(c - s2 * 0.12, y - s2 * 0.3);
      x.quadraticCurveTo(c + s2 * 0.12, y, c - s2 * 0.05, y + s2 * 0.32);
      x.stroke();
    } },
    { n: "Kiosco 24", r: "Abierto de noche", f: "#f2c230", l: "#16171c", logo: (x, c, y, s2) => {
      x.fillStyle = "#16171c";
      x.beginPath();
      x.arc(c, y, s2 * 0.42, 0, 7);
      x.fill();
      x.fillStyle = "#f2c230";
      x.font = `800 ${s2 * 0.4 | 0}px Figtree, sans-serif`;
      x.textAlign = "center";
      x.textBaseline = "middle";
      x.fillText("24", c, y + s2 * 0.02);
      x.textAlign = "left";
    } },
    { n: "Mirá", r: "Óptica", f: "#e9e6df", l: "#1d1f26", fuente: "800 {}px Figtree, sans-serif", logo: (x, c, y, s2) => {
      x.strokeStyle = "#1d1f26";
      x.lineWidth = s2 * 0.08;
      for (const k of [-1, 1]) {
        x.beginPath();
        x.arc(c + k * s2 * 0.22, y, s2 * 0.17, 0, 7);
        x.stroke();
      }
      x.beginPath();
      x.moveTo(c - s2 * 0.05, y - s2 * 0.02);
      x.lineTo(c + s2 * 0.05, y - s2 * 0.02);
      x.stroke();
    } },
    { n: "Tano", r: "Pizzería", f: "#1d4d2b", l: "#ffffff", fuente: "700 {}px Georgia, serif", logo: (x, c, y, s2) => {
      x.fillStyle = "#f0c35a";
      x.beginPath();
      x.moveTo(c - s2 * 0.35, y - s2 * 0.3);
      x.lineTo(c + s2 * 0.35, y - s2 * 0.3);
      x.lineTo(c, y + s2 * 0.42);
      x.closePath();
      x.fill();
      x.fillStyle = "#c0392b";
      for (const [dx, dy] of [[-0.12, -0.12], [0.12, -0.15], [0, 0.1]]) {
        x.beginPath();
        x.arc(c + dx * s2, y + dy * s2, s2 * 0.06, 0, 7);
        x.fill();
      }
    } },
    { n: "Hilo", r: "Ropa", f: "#2a2a33", l: "#f4f1ea", fuente: "400 {}px Georgia, serif", logo: (x, c, y, s2) => {
      x.strokeStyle = "#f4f1ea";
      x.lineWidth = s2 * 0.06;
      x.beginPath();
      x.moveTo(c - s2 * 0.35, y + s2 * 0.25);
      x.lineTo(c, y - s2 * 0.05);
      x.lineTo(c + s2 * 0.35, y + s2 * 0.25);
      x.closePath();
      x.stroke();
      x.beginPath();
      x.arc(c, y - s2 * 0.18, s2 * 0.1, Math.PI, 0);
      x.stroke();
    } }
  ];
  let proximoNegocio = 0;
  locales(A, -A, A + 46, -A, 0, 1);
  locales(-A, A, -A, A + 46, 1, 0);
  locales(-A - 46, -A, -A - 34.6, -A, 0, 1);
  await respiro();
  const P = [];
  {
    const a = ESQ + 0.2, add = (x, z, nx, nz) => P.push({ x, z, nx, nz });
    for (let i = 0; i <= 30; i++) add(-(a + 34) + (34 - R) * i / 30, -a, 0, 1);
    for (let i = 1; i <= 24; i++) {
      const u = i / 24, q = 1 - u;
      const x = q * q * -(a + R) + 2 * q * u * -a + u * u * -a, z = q * q * -a + 2 * q * u * -a + u * u * -(a + R);
      const tx = 2 * q * R + 2 * u * 0, tz = 2 * q * 0 + 2 * u * -R;
      const l = Math.hypot(tx, tz);
      add(x, z, -tz / l, tx / l);
    }
    for (let i = 1; i <= 30; i++) add(-a, -(a + R) - (34 - R) * i / 30, 1, 0);
  }
  let largo = 0;
  P.forEach((p, i) => {
    if (i) largo += Math.hypot(p.x - P[i - 1].x, p.z - P[i - 1].z);
    p.L = largo;
  });
  const Y0 = 8.5, Y1 = 22;
  const simTex = lienzo(1280, 1024, (x, w, h) => {
    x.fillStyle = "#000";
    x.fillRect(0, 0, w, h);
    dibujarSimbolo(x, w / 2, h / 2, h * 0.96, "#fff");
  });
  const PU = { t: { value: 0 }, sim: { value: simTex }, aspecto: { value: largo / (Y1 - Y0) } };
  const pantalla = new THREE.Mesh(franja(Y0, Y1, 0.45), new THREE.ShaderMaterial({
    uniforms: PU,
    toneMapped: false,
    side: THREE.DoubleSide,
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: `varying vec2 vUv; uniform float t, aspecto; uniform sampler2D sim;
    void main(){ vec2 p = vec2(vUv.x*aspecto, vUv.y);
      vec3 azul = vec3(0.02, 0.08, 0.78), blanco = vec3(0.93);
      // el símbolo, enorme, que entra por un lado y cruza toda la pantalla despacio
      float alto = 1.12, ancho = alto*1.25, sx = aspecto*0.58 + sin(t*0.07)*aspecto*0.22;   // ronda la esquina, a la vista desde la portada
      vec2 su = vec2((p.x - sx)/ancho + 0.5, (vUv.y - 0.5)/alto + 0.5);
      float m = (su.x > 0.0 && su.x < 1.0 && su.y > 0.0 && su.y < 1.0) ? texture2D(sim, su).r : 0.0;
      // la estela: una ola blanca que sale de la cola del símbolo
      float cola = sx - ancho*0.36, d = cola - p.x;
      float cerca = smoothstep(0.0, 1.6, d); float ola = mix(0.36, 0.5 + 0.17*sin(p.x*0.5 - t*0.35) + 0.05*sin(p.x*1.4 + t*0.6), cerca), gro = (0.16 + 0.04*sin(p.x*0.8))*mix(0.45, 1.0, cerca);
      float banda = smoothstep(ola + gro + 0.01, ola + gro - 0.01, vUv.y)*smoothstep(ola - gro - 0.01, ola - gro + 0.01, vUv.y);
      banda *= smoothstep(-0.35, 0.1, d)*(1.0 - smoothstep(aspecto*0.55, aspecto*0.9, d));
      float w = max(m, banda);
      vec3 c = mix(azul, blanco, w);
      c += azul*0.25*smoothstep(0.6, 0.0, abs(vUv.y - 0.5))*0.3;                // un poco de brillo en el centro
      vec2 led = fract(vec2(p.x*110.0, vUv.y*110.0)); c *= 0.82 + 0.25*smoothstep(0.5, 0.3, length(led - 0.5));
      gl_FragColor = vec4(c, 1.0); }`
  }));
  s.add(pantalla);
  const caja = new THREE.MeshStandardMaterial({ color: "#0d0e12", roughness: 0.5, metalness: 0.6, side: THREE.DoubleSide });
  s.add(new THREE.Mesh(franja(Y0 - 1.9, Y0 - 0.05, 1.5), caja));
  for (const y of [Y0 - 1.9, Y0 - 0.05]) s.add(new THREE.Mesh(franjaH(y, 0, 1.5), caja));
  const spot = new THREE.MeshBasicMaterial({ color: "#fff4dc", toneMapped: false });
  P.forEach((p, i) => {
    if (i % 2) return;
    const f = new THREE.Mesh(new THREE.CircleGeometry(0.11, 12), spot);
    f.rotation.x = Math.PI / 2;
    f.position.set(p.x + p.nx * 0.9, Y0 - 1.92, p.z + p.nz * 0.9);
    s.add(f);
  });
  s.add(new THREE.Mesh(franja(Y1 - 0.05, Y1 + 3.3, 1), caja));
  await respiro();
  for (const y of [Y1 - 0.05, Y1 + 3.3]) s.add(new THREE.Mesh(franjaH(y, 0, 1), caja));
  const cintaTex = lienzo(4096, 128, (x, w, h) => {
    x.fillStyle = "#050608";
    x.fillRect(0, 0, w, h);
    x.font = "800 84px Figtree, system-ui, sans-serif";
    x.textBaseline = "middle";
    const frases = ["VIRA", "PUBLICIDAD CON OTRA VUELTA", "MARCA", "REDES", "WEB", "EGEO SHOP: TODO EN UN MISMO LUGAR"];
    let px = 30;
    while (px < w) {
      for (const f of frases) {
        x.fillStyle = f === "VIRA" ? "#FF7A3D" : "#ffffff";
        x.fillText(f, px, h / 2 + 4);
        px += x.measureText(f).width + 46;
        x.fillStyle = "#2E43E0";
        x.fillRect(px - 30, h / 2 - 7, 14, 14);
        px += 10;
        if (px > w) break;
      }
    }
  });
  cintaTex.wrapS = THREE.RepeatWrapping;
  cintaTex.repeat.set(2, 1);
  const cinta = new THREE.Mesh(franja(Y1 + 0.9, Y1 + 2.5, 1.04), new THREE.MeshBasicMaterial({ map: cintaTex, toneMapped: false }));
  cinta.material.color.setScalar(0.9);
  s.add(cinta);
  const focoMat = new THREE.MeshBasicMaterial({ color: "#6d6a62" });
  P.forEach((p, i) => {
    if (i % 4) return;
    const f = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.18, 0.35), focoMat);
    f.position.set(p.x + p.nx * 1.3, Y1 + 3.45, p.z + p.nz * 1.3);
    s.add(f);
  });
  const vid = lienzo(4096, 384, (x, w, h) => {
    const m = w / largo;
    x.fillStyle = "#3a3c42";
    x.fillRect(0, 0, w, h);
    for (let i = 0; i < 2e3; i++) {
      x.fillStyle = `rgba(0,0,0,${azar() * 0.08})`;
      x.fillRect(azar() * w, azar() * h, 3, 3);
    }
    let u = 1.5;
    const nombres = ["Café", "Kiosco", "Óptica", "Ropa", "Farmacia", "Pizza"];
    while (u < largo - 4) {
      const tipo = azar(), ancho = tipo < 0.65 ? 6 + azar() * 5 : 3;
      const x0 = u * m, x1 = Math.min(largo - 1, u + ancho) * m;
      if (tipo < 0.65 && azar() > 0.25) {
        cortina(x, x0, h * 0.16, x1 - x0, h * 0.84);
        x.fillStyle = "#121317";
        x.fillRect(x0, 0, x1 - x0, h * 0.16);
      } else if (tipo < 0.65) {
        const g = x.createLinearGradient(0, h * 0.12, 0, h);
        g.addColorStop(0, "rgba(255,226,185,.9)");
        g.addColorStop(1, "rgba(200,150,105,.75)");
        x.fillStyle = g;
        x.fillRect(x0, h * 0.16, x1 - x0, h * 0.84);
        for (let k = 0; k < 7; k++) {
          x.fillStyle = `rgba(${40 + azar() * 90 | 0},${40 + azar() * 80 | 0},${50 + azar() * 90 | 0},.85)`;
          x.fillRect(x0 + azar() * (x1 - x0 - 40), h * (0.45 + azar() * 0.35), 18 + azar() * 30, h * (0.12 + azar() * 0.2));
        }
        x.fillStyle = "#1e2025";
        for (let k = x0; k <= x1; k += 1.5 * m) x.fillRect(k - 3, h * 0.16, 6, h * 0.84);
        x.fillRect(x0, h * 0.16, x1 - x0, 8);
        x.fillStyle = "#121317";
        x.fillRect(x0, 0, x1 - x0, h * 0.16);
        x.fillStyle = "#e8ecff";
        x.font = `700 ${h * 0.09 | 0}px Figtree, sans-serif`;
        x.textBaseline = "middle";
        x.fillText(nombres[azar() * nombres.length | 0], x0 + 14, h * 0.08);
        if (azar() < 0.5) {
          const dx = x0 + (x1 - x0) * 0.7;
          x.fillStyle = "rgba(20,20,24,.85)";
          x.fillRect(dx, h * 0.3, 1.8 * m, h * 0.7);
          x.fillStyle = "rgba(255,240,220,.5)";
          x.fillRect(dx + 6, h * 0.34, 1.8 * m - 12, h * 0.62);
        }
      } else {
        x.fillStyle = "#2d2f35";
        x.fillRect(x0, 0, x1 - x0, h);
        x.strokeStyle = "rgba(0,0,0,.4)";
        x.lineWidth = 3;
        for (let k = 0; k < 3; k++) {
          x.beginPath();
          x.moveTo(x0, h * k / 3);
          x.lineTo(x1, h * k / 3);
          x.stroke();
        }
      }
      u += ancho + 0.25;
    }
  });
  await respiro();
  const LC0 = P[30].L, LC1 = P[54].L, LCM = (LC0 + LC1) / 2, LS = 1.2, LE = LC1 + 12;
  {
    const x = vid.userData.c.getContext("2d"), w = vid.userData.c.width, h = vid.userData.c.height, m = w / largo;
    x.clearRect(LS * m, 0, (LE - LS) * m, h);
    x.clearRect(LE * m, 0, w - LE * m, h);
    vid.needsUpdate = true;
  }
  const vidEm = lienzo(4096, 384, (x, w, h) => {
    x.drawImage(vid.userData.c, 0, 0);
    const d = x.getImageData(0, 0, w, h), p = d.data;
    for (let i = 0; i < p.length; i += 4) {
      const l = (p[i] + p[i + 1] + p[i + 2]) / 3;
      if (l < 150) {
        p[i] = p[i + 1] = p[i + 2] = 0;
      }
    }
    x.putImageData(d, 0, 0);
  });
  s.add(new THREE.Mesh(franja(0.2, Y0 - 1.9, 0.06), new THREE.MeshStandardMaterial({ map: vid, emissive: "#ffffff", emissiveMap: vidEm, emissiveIntensity: 0.45, roughness: 0.25, metalness: 0.4, side: THREE.DoubleSide, alphaTest: 0.5 })));
  for (const [x, z, ry, w] of [[-ESQ - 17, -ESQ, 0, 32], [-ESQ, -ESQ - 17, Math.PI / 2, 32]]) {
    const l = new THREE.RectAreaLight("#5a73ff", 1.3, w, Y1 - Y0);
    l.position.set(x + (ry ? 1 : 0), (Y0 + Y1) / 2, z + (ry ? 0 : 1));
    l.rotation.y = ry;
    l.lookAt(l.position.x + (ry ? 10 : 0), 2, l.position.z + (ry ? 0 : 10));
    s.add(l);
  }
  let local3D = null;
  const neon = new THREE.MeshBasicMaterial({ color: "#3f58ff", toneMapped: false });
  neon.color.multiplyScalar(1.7);
  const neonBlanco = new THREE.MeshBasicMaterial({ color: "#ffffff", toneMapped: false });
  neonBlanco.color.multiplyScalar(1.4);
  const soporte = new THREE.MeshStandardMaterial({ color: "#0b0c10", roughness: 0.4, metalness: 0.7 });
  const enFachada = (L, y, off = 0.18) => {
    const q = enLaCurva(L, off);
    return new THREE.Vector3(q.x, y, q.z);
  };
  const ALTO_PB = Y0 - 1.9, FONDO = 5.4, ALTO_VID = 5.3;
  {
    const bb = ESQ + 46, aa = ESQ + 0.2, V = (q) => new THREE.Vector2(q.x, -q.z), pts = [new THREE.Vector2(-bb, aa)];
    for (let L = 0; L < LS; L += 0.5) pts.push(V(enLaCurva(L, 0)));
    const fondo = [];
    for (let L = LS; L <= LE + 0.01; L += 0.5) fondo.push(V(enLaCurva(L, -FONDO)));
    pts.push(V(enLaCurva(LS, 0)), ...fondo, V(enLaCurva(LE, 0)));
    for (let L = LE + 0.5; L <= largo; L += 0.5) pts.push(V(enLaCurva(L, 0)));
    pts.push(new THREE.Vector2(-aa, bb), new THREE.Vector2(-bb, bb));
    const forma = new THREE.Shape(pts);
    const pared = new THREE.MeshStandardMaterial({ color: "#15171d", roughness: 0.6, metalness: 0.2, emissive: "#0b1240", emissiveIntensity: 0.6 });
    extruir(forma, ALTO_PB, [techo, pared]);
    const frente = [];
    for (let L = LS; L <= LE + 0.01; L += 0.5) frente.push(V(enLaCurva(L, 0)));
    const hueco = new THREE.Path([...frente, ...fondo.slice().reverse()]);
    const planta = new THREE.Shape(hueco.getPoints());
    const piso2 = new THREE.Mesh(new THREE.ShapeGeometry(planta), new THREE.MeshStandardMaterial({ color: "#0a0b10", roughness: 0.12, metalness: 0.6, envMapIntensity: 1.2 }));
    piso2.rotation.x = -Math.PI / 2;
    piso2.position.y = ALTO_V + 0.01;
    s.add(piso2);
    const pos = [], uv = [], idx = [];
    let n = 0;
    for (let L = LS; L <= LE + 0.01; L += 0.5) {
      const q = enLaCurva(L, 0.04);
      pos.push(q.x, ALTO_V, q.z, q.x, ALTO_VID, q.z);
      uv.push(L, 0, L, 1);
      if (n) {
        const k2 = (n - 1) * 2;
        idx.push(k2, k2 + 2, k2 + 1, k2 + 1, k2 + 2, k2 + 3);
      }
      n++;
    }
    const gv = new THREE.BufferGeometry();
    gv.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    gv.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
    gv.setIndex(idx);
    gv.computeVertexNormals();
    s.add(new THREE.Mesh(gv, new THREE.MeshPhysicalMaterial({ color: "#0b1022", transparent: true, opacity: 0.22, metalness: 0.9, roughness: 0.04, envMapIntensity: 1.8, side: THREE.DoubleSide, depthWrite: false })));
    for (let L = LS; L <= LE + 0.01; L += 3) {
      const q = enLaCurva(L, 0.06);
      const mt = new THREE.Mesh(new THREE.BoxGeometry(0.09, ALTO_VID - ALTO_V, 0.12), soporte);
      mt.position.set(q.x, (ALTO_V + ALTO_VID) / 2, q.z);
      s.add(mt);
    }
    for (const y of [ALTO_V + 0.06, ALTO_VID - 0.06]) {
      const pts2 = [];
      for (let L = LS; L <= LE + 0.01; L += 0.5) {
        const q = enLaCurva(L, 0.07);
        pts2.push(new THREE.Vector3(q.x, y, q.z));
      }
      s.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts2), 160, 0.05, 6), soporte));
    }
    {
      const pts2 = [];
      for (let L = LS + 1; L <= LE - 1; L += 0.5) {
        const q = enLaCurva(L, -FONDO * 0.55);
        pts2.push(new THREE.Vector3(q.x, ALTO_PB - 0.08, q.z));
      }
      s.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts2), 160, 0.035, 6), neonBlanco));
    }
    const forma3 = SVGLoader.createShapes(new SVGLoader().parse('<svg xmlns="http://www.w3.org/2000/svg"><path d="' + D + '"/></svg>').paths[0])[0];
    const gs = new THREE.ExtrudeGeometry(forma3, { depth: 80, bevelEnabled: true, bevelThickness: 22, bevelSize: 8, bevelSegments: 8, curveSegments: 28 });
    gs.center();
    const k = 2.7 / SH;
    gs.scale(k, k, k);
    gs.rotateX(Math.PI);
    gs.computeBoundingBox();
    gs.translate(0, -gs.boundingBox.min.y, 0);
    const simbolo3 = new THREE.Mesh(gs, new THREE.MeshPhysicalMaterial({ color: "#2E43E0", roughness: 0.18, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.08, emissive: "#2E43E0", emissiveIntensity: 0.9, envMapIntensity: 1.5 }));
    const c = enLaCurva(LCM, -FONDO * 0.5), rot = Math.atan2(c.nx, c.nz);
    const marmol = new THREE.MeshPhysicalMaterial({ color: "#9c9a95", roughness: 0.3, clearcoat: 0.6 });
    const zocalo = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.7, 1.4), marmol);
    zocalo.position.set(c.x, ALTO_V + 0.35, c.z);
    zocalo.rotation.y = rot;
    s.add(zocalo);
    const base = new THREE.Group();
    base.position.set(c.x, ALTO_V + 0.7, c.z);
    base.rotation.y = rot;
    base.add(simbolo3);
    s.add(base);
    const foco = new THREE.SpotLight("#ffffff", 260, 12, 0.5, 0.5, 1.2);
    foco.position.set(c.x + c.nx * 1.2, ALTO_VID + 0.6, c.z + c.nz * 1.2);
    foco.target = base;
    s.add(foco);
    const disco = new THREE.MeshBasicMaterial({ color: "#fff3df", toneMapped: false });
    for (let L = LS + 1.5; L < LE - 1; L += 2.2) for (const f of [0.35, 0.75]) {
      const q = enLaCurva(L, -FONDO * f);
      const d = new THREE.Mesh(new THREE.CircleGeometry(0.09, 12), disco);
      d.rotation.x = Math.PI / 2;
      d.position.set(q.x, ALTO_PB - 0.02, q.z);
      s.add(d);
    }
    for (const [L, i] of [[LCM, 20], [LS + 7, 16], [LS + 16, 12], [LC1 + 6, 16]]) {
      const p = enLaCurva(L, -FONDO * 0.5);
      const l = new THREE.PointLight("#ffe2bf", i, 9, 1.6);
      l.position.set(p.x, ALTO_PB - 0.5, p.z);
      s.add(l);
    }
    const lv = enLaCurva(LCM, 1.5);
    const azulCalle = new THREE.PointLight("#3f58ff", 14, 11, 1.8);
    azulCalle.position.set(lv.x, 1.2, lv.z);
    s.add(azulCalle);
    const trabajo = (dib) => {
      const t2 = lienzo(640, 360, dib);
      const m = new THREE.MeshBasicMaterial({ map: t2, toneMapped: false });
      m.color.setScalar(0.8);
      return m;
    };
    const obras = [
      trabajo((x, w, hh) => {
        x.fillStyle = "#10213F";
        x.fillRect(0, 0, w, hh);
        if (egeoImg) {
          const a = hh * 0.5, r = egeoImg.width / egeoImg.height;
          x.drawImage(egeoImg, w * 0.12, hh * 0.25, a * r, a);
        }
        x.fillStyle = "#fff";
        x.font = "400 70px Anton, Impact, sans-serif";
        x.fillText("EGEO SHOP", w * 0.42, hh * 0.5);
        x.fillStyle = "#F5F1E8";
        x.font = "700 28px Figtree, sans-serif";
        x.fillText("Todo en un mismo lugar", w * 0.42, hh * 0.63);
      }),
      trabajo((x, w, hh) => {
        x.fillStyle = "#2E43E0";
        x.fillRect(0, 0, w, hh);
        dibujarSimbolo(x, w / 2, hh / 2, hh * 0.6, "#fff");
      }),
      trabajo((x, w, hh) => {
        x.fillStyle = "#0B0B0F";
        x.fillRect(0, 0, w, hh);
        x.fillStyle = "#fff";
        x.font = "800 52px Figtree, sans-serif";
        x.fillText("Publicidad con", 40, hh * 0.45);
        x.fillText("otra vuelta.", 40, hh * 0.62);
        x.fillStyle = "#FF7A3D";
        x.fillRect(40, hh * 0.72, 120, 10);
      })
    ];
    [[LS + 6, 0], [LS + 17, 1], [LC1 + 6, 2]].forEach(([L, i]) => {
      const q = enLaCurva(L, -FONDO + 0.08);
      const p = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.8), obras[i]);
      p.position.set(q.x, 2.9, q.z);
      p.rotation.y = Math.atan2(q.nx, q.nz);
      s.add(p);
      const marco = new THREE.Mesh(new THREE.BoxGeometry(3.35, 1.95, 0.06), soporte);
      marco.position.set(q.x - q.nx * 0.04, 2.9, q.z - q.nz * 0.04);
      marco.rotation.y = p.rotation.y;
      s.add(marco);
    });
    const madera = new THREE.MeshStandardMaterial({ color: "#6b4a33", roughness: 0.55 });
    {
      const q = enLaCurva(LS + 12, -FONDO * 0.55);
      const r = Math.atan2(q.nx, q.nz);
      const mesa = new THREE.Mesh(new THREE.BoxGeometry(5.5, 0.08, 1.1), madera);
      mesa.position.set(q.x, ALTO_V + 0.75, q.z);
      mesa.rotation.y = r;
      s.add(mesa);
      for (const dx of [-2.5, 2.5]) {
        const pata = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.72, 0.9), soporte);
        pata.position.set(q.x + Math.cos(r) * dx, ALTO_V + 0.37, q.z - Math.sin(r) * dx);
        pata.rotation.y = r;
        s.add(pata);
      }
      for (const dx of [-1.6, 0, 1.6]) {
        const lap = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.02, 0.25), new THREE.MeshStandardMaterial({ color: "#c9ccd4", metalness: 0.8, roughness: 0.3 }));
        lap.position.set(q.x + Math.cos(r) * dx, ALTO_V + 0.8, q.z - Math.sin(r) * dx);
        lap.rotation.y = r;
        s.add(lap);
      }
    }
    const maceta = new THREE.MeshStandardMaterial({ color: "#e8e6e1", roughness: 0.6 }), hoja = new THREE.MeshStandardMaterial({ color: "#2f5a35", roughness: 0.8 });
    for (const L of [LS + 2.5, LC0 + 0.2, LC1 + 0.8, LE - 2]) {
      const q = enLaCurva(L, -FONDO + 0.8);
      const m = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.26, 0.7, 16), maceta);
      m.position.set(q.x, ALTO_V + 0.35, q.z);
      s.add(m);
      for (let i = 0; i < 5; i++) {
        const f = new THREE.Mesh(new THREE.SphereGeometry(0.32 + azar() * 0.15, 8, 6), hoja);
        f.position.set(q.x + (azar() - 0.5) * 0.4, ALTO_V + 1 + azar() * 0.7, q.z + (azar() - 0.5) * 0.4);
        s.add(f);
      }
    }
    {
      const q = enLaCurva(LC1 + 2.6, 0.12), r = Math.atan2(q.nx, q.nz), acero = new THREE.MeshStandardMaterial({ color: "#d9dbe0", metalness: 1, roughness: 0.2 });
      const marcoP = new THREE.Mesh(new THREE.BoxGeometry(2.6, 3, 0.14), soporte);
      marcoP.position.set(q.x, ALTO_V + 1.5, q.z);
      marcoP.rotation.y = r;
      s.add(marcoP);
      const hueco2 = new THREE.Mesh(new THREE.BoxGeometry(2.4, 2.85, 0.16), new THREE.MeshPhysicalMaterial({ color: "#0b1022", transparent: true, opacity: 0.3, metalness: 0.9, roughness: 0.05 }));
      hueco2.position.copy(marcoP.position);
      hueco2.rotation.y = r;
      s.add(hueco2);
      for (const dx of [-0.18, 0.18]) {
        const tir = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.4, 8), acero);
        tir.position.set(q.x + Math.cos(r) * dx + q.nx * 0.12, ALTO_V + 1.3, q.z - Math.sin(r) * dx + q.nz * 0.12);
        s.add(tir);
      }
      const felpudo = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.2), new THREE.MeshStandardMaterial({ color: "#15161b", roughness: 1 }));
      felpudo.rotation.x = -Math.PI / 2;
      felpudo.rotation.z = r;
      felpudo.position.set(q.x + q.nx * 0.7, ALTO_V + 0.012, q.z + q.nz * 0.7);
      s.add(felpudo);
    }
    {
      const pos2 = [], uv2 = [], idx2 = [];
      let n2 = 0;
      for (let L = LS - 0.3; L <= LE + 0.31; L += 0.4) {
        const q = enLaCurva(L, 0.16);
        pos2.push(q.x, ALTO_VID, q.z, q.x, ALTO_PB, q.z);
        uv2.push((L - LS + 0.3) / (LE - LS + 0.6), 0, (L - LS + 0.3) / (LE - LS + 0.6), 1);
        if (n2) {
          const k2 = (n2 - 1) * 2;
          idx2.push(k2, k2 + 2, k2 + 1, k2 + 1, k2 + 2, k2 + 3);
        }
        n2++;
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos2, 3));
      g.setAttribute("uv", new THREE.Float32BufferAttribute(uv2, 2));
      g.setIndex(idx2);
      g.computeVertexNormals();
      const W = 4096, Hh = Math.round(4096 * (ALTO_PB - ALTO_VID) / (LE - LS + 0.6)), m = W / (LE - LS + 0.6);
      const tf = lienzo(W, Hh, (x, w, hh) => {
        x.fillStyle = "#2E43E0";
        x.fillRect(0, 0, w, hh);
        x.fillStyle = "rgba(255,255,255,.08)";
        x.fillRect(0, 0, w, hh * 0.12);
        for (const L of [LS + 9, LC1 + 7.5]) {
          const lh = hh * 0.56, lw = lh * 900 / 247, cx = (L - LS + 0.3) * m;
          if (logoBlanco) x.drawImage(logoBlanco, cx - lw / 2, (hh - lh) / 2, lw, lh);
        }
        dibujarSimbolo(x, (LCM - LS + 0.3) * m, hh / 2, hh * 0.62, "#ffffff");
      });
      tf.wrapS = THREE.ClampToEdgeWrapping;
      const faja = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: tf, toneMapped: false, side: THREE.DoubleSide }));
      faja.material.color.setScalar(1.05);
      s.add(faja);
      const bordes = [ALTO_VID, ALTO_PB].map((y) => {
        const pts2 = [];
        for (let L = LS - 0.3; L <= LE + 0.31; L += 0.4) {
          const q = enLaCurva(L, 0.2);
          pts2.push(new THREE.Vector3(q.x, y, q.z));
        }
        return new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts2), 200, 0.06, 6), soporte);
      });
      bordes.forEach((b) => s.add(b));
    }
    local3D = base;
    {
      const bol = new THREE.MeshStandardMaterial({ color: "#121317", roughness: 0.4, metalness: 0.6 }), refl = new THREE.MeshBasicMaterial({ color: "#9aa0b5" });
      for (let L = LS + 2; L < LE - 1; L += 4.5) {
        if (Math.abs(L - LCM) < 2) continue;
        const q = enLaCurva(L, 2.6);
        if (!enVereda(q.x, q.z)) continue;
        const b = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.9, 12), bol);
        b.position.set(q.x, ALTO_V + 0.45, q.z);
        s.add(b);
        const r = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.06, 12), refl);
        r.position.set(q.x, ALTO_V + 0.75, q.z);
        s.add(r);
      }
    }
    {
      const q = enLaCurva(LE + 0.3, 0);
      locales(-ESQ - 0.2, q.z, -ESQ - 0.2, -ESQ - 46, 1, 0);
    }
  }
  await respiro();
  const anuncios = [];
  const ledes = (x, W, H) => {
    x.fillStyle = "rgba(0,0,0,.18)";
    for (let i = 0; i < W; i += 4) x.fillRect(i, 0, 1, H);
    for (let j = 0; j < H; j += 4) x.fillRect(0, j, W, 1);
  };
  pantallaPlana(8, 12, A + 10, 13, -A + 0.35, 0, (x, W, H, t2) => {
    x.fillStyle = "#10213F";
    x.fillRect(0, 0, W, H);
    const f = t2 * 0.12 % 1, sube = Math.min(1, f * 4);
    if (egeoImg) {
      const a = H * 0.34, r = egeoImg.width / egeoImg.height;
      x.globalAlpha = sube;
      x.drawImage(egeoImg, W / 2 - a * r / 2, H * 0.14 + (1 - sube) * 30, a * r, a);
      x.globalAlpha = 1;
    }
    x.fillStyle = "#fff";
    x.textAlign = "center";
    x.font = `400 ${W * 0.19 | 0}px Anton, Impact, sans-serif`;
    x.fillText("EGEO SHOP", W / 2, H * 0.63);
    x.font = `700 ${W * 0.072 | 0}px Figtree, sans-serif`;
    x.fillStyle = "#F5F1E8";
    x.fillText("Todo en un mismo lugar", W / 2, H * 0.72);
    x.fillStyle = "#E0332F";
    x.fillRect(W * 0.2, H * 0.8, W * 0.6 * Math.min(1, f * 2.5), H * 0.012);
    x.fillStyle = "#F6C344";
    x.font = `700 ${W * 0.06 | 0}px Figtree, sans-serif`;
    x.fillText("egeoshopuy.com", W / 2, H * 0.88);
    ledes(x, W, H);
  }, 1, 12);
  pantallaPlana(22, 8, A + 14, 28, -A + 0.35, 0, (x, W, H, t2) => {
    x.fillStyle = "#2E43E0";
    x.fillRect(0, 0, W, H);
    const f = t2 * 0.08 % 1, frases = ["Publicidad con otra vuelta.", "Marca. Redes. Web.", "Tu negocio, en grande."], i = Math.floor(t2 * 0.08 % 3);
    const px = W * 0.08 + Math.sin(t2 * 0.6) * W * 0.01;
    dibujarSimbolo(x, W * 0.82, H / 2, H * 0.7, "#fff");
    x.fillStyle = "#fff";
    x.textAlign = "left";
    x.textBaseline = "middle";
    x.font = `800 ${H * 0.2 | 0}px Figtree, sans-serif`;
    const fr = frases[Math.floor(t2 / 5) % frases.length], al2 = Math.min(1, t2 % 5 / 0.6);
    x.globalAlpha = al2;
    x.fillText(fr, px, H / 2 + (1 - al2) * 20);
    x.globalAlpha = 1;
    ledes(x, W, H);
  }, 1, 12);
  pantallaPlana(9, 16, -A + 0.35, 15, A + 14, Math.PI / 2, (x, W, H, t2) => {
    const g = x.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "#0B0B0F");
    g.addColorStop(1, "#1a2266");
    x.fillStyle = g;
    x.fillRect(0, 0, W, H);
    dibujarSimbolo(x, W / 2, H * 0.4 + Math.sin(t2 * 0.8) * H * 0.01, W * 0.7, "#fff");
    x.fillStyle = "#fff";
    x.textAlign = "center";
    x.font = `800 ${W * 0.2 | 0}px Figtree, sans-serif`;
    x.fillText("vira", W / 2, H * 0.72);
    x.fillStyle = "#FF7A3D";
    x.beginPath();
    x.roundRect(W * 0.18, H * 0.8, W * 0.64, H * 0.07, H * 0.035);
    x.fill();
    x.fillStyle = "#0B0B0F";
    x.font = `800 ${W * 0.07 | 0}px Figtree, sans-serif`;
    x.textBaseline = "middle";
    x.fillText("Hablemos", W / 2, H * 0.835);
    ledes(x, W, H);
  }, 1, 12);
  await respiro();
  {
    const t2 = lienzo(512, 420, (x, w, h) => {
      x.shadowColor = "#7f93ff";
      x.shadowBlur = 30;
      dibujarSimbolo(x, w / 2, h / 2, h * 0.82, "#dfe5ff");
    });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(12, 9.8), new THREE.MeshBasicMaterial({ map: t2, transparent: true, toneMapped: false, depthWrite: false }));
    m.position.set(A + 34, 66, -A + 0.4);
    s.add(m);
  }
  const luzSem = (c) => new THREE.MeshBasicMaterial({ color: c, toneMapped: false });
  const sem = [];
  semaforo(-ESQ + 0.6, ESQ - 0.6, -Math.PI / 2, "x");
  semaforo(ESQ - 0.6, -ESQ + 0.6, Math.PI / 2, "x");
  semaforo(-ESQ + 0.6, -ESQ + 0.6, Math.PI, "z");
  semaforo(ESQ - 0.6, ESQ - 0.6, 0, "z");
  cartelCalle(ESQ - 0.9, ESQ - 1.4, 0, "Av. del Giro");
  cartelCalle(-ESQ + 1.2, -ESQ + 1.6, Math.PI / 2, "Otra Vuelta");
  cartelCalle(ESQ - 1.4, -ESQ + 1.2, -Math.PI / 2, "Av. del Giro");
  for (const [x, z] of [[-ESQ - 18, -CALLE - 0.6], [ESQ + 18, -CALLE - 0.6], [-CALLE - 0.6, ESQ + 18], [ESQ + 20, CALLE + 0.6], [-CALLE - 0.6, -ESQ - 22], [-ESQ - 40, -CALLE - 0.6], [ESQ + 42, -CALLE - 0.6]]) {
    const enX = Math.abs(z) < CALLE + 1, dx = enX ? 0 : -Math.sign(x), dz = enX ? -Math.sign(z) : 0;
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 8, 12), metal);
    p.position.set(x, 4 + ALTO_V, z);
    s.add(p);
    const brazo = new THREE.Mesh(new THREE.BoxGeometry(dx ? 1.6 : 0.1, 0.1, dz ? 1.6 : 0.1), metal);
    brazo.position.set(x + dx * 0.8, 8 + ALTO_V, z + dz * 0.8);
    s.add(brazo);
    const lx = x + dx * 1.5, lz = z + dz * 1.5;
    const cab = new THREE.Mesh(new THREE.BoxGeometry(dx ? 0.9 : 0.42, 0.2, dz ? 0.9 : 0.42), metal);
    cab.position.set(lx, 8.05 + ALTO_V, lz);
    s.add(cab);
    const c = new THREE.Mesh(new THREE.BoxGeometry(dx ? 0.7 : 0.3, 0.04, dz ? 0.7 : 0.3), new THREE.MeshBasicMaterial({ color: "#fff0d2" }));
    c.position.set(lx, 7.93 + ALTO_V, lz);
    s.add(c);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.26, 0.7, 12), metal);
    base.position.set(x, ALTO_V + 0.35, z);
    s.add(base);
    const l = new THREE.PointLight("#ffd9a0", 90, 20, 1.5);
    l.position.set(lx, 7.5, lz);
    s.add(l);
  }
  const rojoHid = new THREE.MeshStandardMaterial({ color: "#9e1b14", roughness: 0.5, metalness: 0.3 }), verde = new THREE.MeshStandardMaterial({ color: "#1f3b2a", roughness: 0.6, metalness: 0.4 });
  {
    const tapa = lienzo(128, 128, (x, w, h) => {
      x.fillStyle = "#2a2b30";
      x.beginPath();
      x.arc(64, 64, 62, 0, 7);
      x.fill();
      x.strokeStyle = "#4a4c54";
      x.lineWidth = 5;
      for (let r = 18; r < 60; r += 14) {
        x.beginPath();
        x.arc(64, 64, r, 0, 7);
        x.stroke();
      }
      for (let i = 0; i < 8; i++) {
        x.beginPath();
        x.moveTo(64, 64);
        x.lineTo(64 + Math.cos(i * 0.785) * 58, 64 + Math.sin(i * 0.785) * 58);
        x.stroke();
      }
    });
    const tm = new THREE.MeshStandardMaterial({ map: tapa, transparent: true, metalness: 0.7, roughness: 0.35 });
    for (const [x, z] of [[-18, 2.8], [3, -16], [16, -2.6], [-2.8, 18], [-34, -2.9]]) {
      const m = new THREE.Mesh(new THREE.CircleGeometry(0.42, 24), tm);
      m.rotation.x = -Math.PI / 2;
      m.position.set(x, 0.035, z);
      s.add(m);
    }
    const reja = lienzo(128, 48, (x, w, h) => {
      x.fillStyle = "#0c0d10";
      x.fillRect(0, 0, w, h);
      x.fillStyle = "#3a3c43";
      for (let i = 4; i < w; i += 10) x.fillRect(i, 3, 4, h - 6);
    });
    const rm = new THREE.MeshStandardMaterial({ map: reja, metalness: 0.6, roughness: 0.4 });
    for (const [x, z, ry] of [[-14, -CALLE + 0.35, 0], [14, CALLE - 0.35, 0], [-CALLE + 0.35, 14, Math.PI / 2], [CALLE - 0.35, -14, Math.PI / 2]]) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.4), rm);
      m.rotation.set(-Math.PI / 2, 0, ry);
      m.position.set(x, 0.035, z);
      s.add(m);
    }
    const bolsa = new THREE.MeshStandardMaterial({ color: "#0a0a0d", roughness: 0.25, metalness: 0.15 });
    for (const [x, z] of [[ESQ + 13, -CALLE - 0.9], [-CALLE - 0.9, ESQ + 15], [-ESQ - 38, -CALLE - 0.9]]) for (let i = 0; i < 5; i++) {
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.32 + azar() * 0.15, 10, 8), bolsa);
      b.scale.set(1, 0.75 + azar() * 0.3, 1);
      b.position.set(x + (azar() - 0.5) * 1.2, ALTO_V + 0.25 + (i > 3 ? 0.35 : 0), z + (azar() - 0.5) * 0.6);
      s.add(b);
    }
    const buzon = new THREE.Group();
    buzon.position.set(ESQ - 1, ALTO_V, -ESQ - 9);
    s.add(buzon);
    const bz = new THREE.Mesh(new THREE.BoxGeometry(0.55, 1, 0.5), new THREE.MeshStandardMaterial({ color: "#1d3f8a", roughness: 0.5, metalness: 0.3 }));
    bz.position.y = 0.75;
    buzon.add(bz);
    const bt = new THREE.Mesh(new THREE.CylinderGeometry(0.275, 0.275, 0.5, 16, 1, false, 0, Math.PI), bz.material);
    bt.rotation.z = Math.PI / 2;
    bt.rotation.y = Math.PI / 2;
    bt.position.y = 1.25;
    buzon.add(bt);
    for (const [dx, dz] of [[-0.2, -0.18], [0.2, -0.18], [-0.2, 0.18], [0.2, 0.18]]) {
      const p = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.25, 0.05), metal);
      p.position.set(dx, 0.12, dz);
      buzon.add(p);
    }
    const bol = new THREE.MeshStandardMaterial({ color: "#121317", roughness: 0.4, metalness: 0.6 }), refl = new THREE.MeshBasicMaterial({ color: "#d9dce6" });
    for (const L of [0, 1, 2, 3]) {
    }
  }
  hidrante(ESQ - 1.1, -ESQ - 6);
  hidrante(-ESQ + 1, ESQ + 7);
  hidrante(-ESQ - 12, -CALLE - 0.7);
  papelera(-ESQ - 6, -CALLE - 0.8);
  papelera(ESQ + 6, -CALLE - 0.8);
  papelera(-CALLE - 0.8, ESQ + 9);
  await respiro();
  const vapor = [];
  {
    const x0 = -30, z0 = 0, rayas = lienzo(64, 256, (x, w, h) => {
      for (let i = 0; i < 8; i++) {
        x.fillStyle = i % 2 ? "#f2f2f2" : "#ff6a1a";
        x.fillRect(0, i * h / 8, w, h / 8);
      }
    });
    const ch = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.46, 2.6, 20, 1, true), new THREE.MeshStandardMaterial({ map: rayas, roughness: 0.6, side: THREE.DoubleSide }));
    ch.position.set(x0, 1.3, z0);
    s.add(ch);
    const nube = lienzo(128, 128, (x, w, h) => {
      const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
      g.addColorStop(0, "rgba(220,225,240,.55)");
      g.addColorStop(1, "rgba(220,225,240,0)");
      x.fillStyle = g;
      x.fillRect(0, 0, w, h);
    });
    for (let i = 0; i < (movil ? 14 : 26); i++) {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: nube, transparent: true, depthWrite: false, opacity: 0.5 }));
      s.add(sp);
      vapor.push({ sp, x0, z0, f: i / (movil ? 14 : 26) });
    }
  }
  const LL = { t: { value: 0 } };
  {
    const n = movil ? 2500 : 7e3, pos = new Float32Array(n * 6), sem2 = new Float32Array(n * 2);
    for (let i = 0; i < n; i++) {
      const x = -45 + azar() * 75, z = -45 + azar() * 65, y = azar() * 32;
      pos.set([x, y, z, x, y, z], i * 6);
      sem2.set([0, 1], i * 2);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("punta", new THREE.BufferAttribute(sem2, 1));
    const lluvia = new THREE.LineSegments(g, new THREE.ShaderMaterial({
      uniforms: LL,
      transparent: true,
      depthWrite: false,
      fog: false,
      vertexShader: `attribute float punta; uniform float t; varying float a;
      void main(){ vec3 p = position; p.y = mod(p.y - t*19.0, 32.0); p.x += (32.0 - p.y)*0.06; p.y += punta*0.55; p.x -= punta*0.03;
        vec4 mv = modelViewMatrix*vec4(p, 1.0); a = (1.0 - punta*0.7)*clamp(1.0 - (-mv.z)/70.0, 0.0, 1.0); gl_Position = projectionMatrix*mv; }`,
      fragmentShader: `varying float a; void main(){ gl_FragColor = vec4(0.72, 0.78, 0.95, 0.32*a); }`
    }));
    lluvia.frustumCulled = false;
    s.add(lluvia);
  }
  const salpicadas = [];
  {
    const tx = lienzo(64, 64, (x, w, h) => {
      x.strokeStyle = "rgba(200,210,240,.9)";
      x.lineWidth = 3;
      x.beginPath();
      x.arc(32, 32, 26, 0, 7);
      x.stroke();
    });
    for (let i = 0; i < (movil ? 40 : 120); i++) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tx, transparent: true, depthWrite: false, opacity: 0 }));
      m.rotation.x = -Math.PI / 2;
      s.add(m);
      salpicadas.push({ m, f: azar() });
    }
  }
  await respiro();
  const cargador = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const cargarModelo = (u) => import(new URL(MODELOS + u.replace(".glb", ".js"), location.href).href).then((m) => new Promise((ok) => {
    const bin = atob(m.default), buf = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) buf[i] = bin.charCodeAt(i);
    cargador.parse(buf.buffer, "", ok, (e) => {
      console.warn("no cargó", u, e);
      ok(null);
    });
  })).catch((e) => {
    console.warn("no cargó", u, e);
    return null;
  });
  const promesas = { autos: cargarModelo("autos.glb"), taxi: cargarModelo("taxi.glb"), camion: cargarModelo("camion.glb"), hombre: cargarModelo("hombre.glb"), mujer: cargarModelo("mujer.glb") };
  const haz = lienzo(128, 256, (x, w, h) => {
    const g = x.createLinearGradient(0, h, 0, 0);
    g.addColorStop(0, "rgba(255,240,215,.85)");
    g.addColorStop(1, "rgba(255,240,215,0)");
    x.fillStyle = g;
    x.beginPath();
    x.moveTo(w * 0.38, h);
    x.lineTo(w * 0.62, h);
    x.lineTo(w, 0);
    x.lineTo(0, 0);
    x.closePath();
    x.fill();
  });
  const hazMat = new THREE.MeshBasicMaterial({ map: haz, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.55 });
  const brilloRojo = lienzo(64, 64, (x, w, h) => {
    const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, "rgba(255,40,20,.9)");
    g.addColorStop(1, "rgba(255,40,20,0)");
    x.fillStyle = g;
    x.fillRect(0, 0, w, h);
  });
  const ruedaNombre = /^(wheel_(fl|fr|rl|rr)|Wheel(Front|Rear)(L|R))$/;
  const carriles = [{ eje: "x", dir: 1, o: 1.7 }, { eje: "x", dir: 1, o: 4.3 }, { eje: "x", dir: -1, o: -1.7 }, { eje: "x", dir: -1, o: -4.3 }, { eje: "z", dir: 1, o: -1.7 }, { eje: "z", dir: 1, o: -4.3 }, { eje: "z", dir: -1, o: 1.7 }, { eje: "z", dir: -1, o: 4.3 }];
  const autos = [];
  const LARGO = 100;
  const al = (a, b) => a + Math.random() * (b - a);
  const punto = (cr, p) => cr.eje === "x" ? [cr.dir * p, cr.o] : [cr.o, cr.dir * p];
  const rumbo = (cr) => cr.eje === "x" ? [cr.dir, 0] : [0, cr.dir];
  const bez = (S, I, E, u) => [(1 - u) * (1 - u) * S[0] + 2 * (1 - u) * u * I[0] + u * u * E[0], (1 - u) * (1 - u) * S[1] + 2 * (1 - u) * u * I[1] + u * u * E[1]];
  const bezD = (S, I, E, u) => [2 * (1 - u) * (I[0] - S[0]) + 2 * u * (E[0] - I[0]), 2 * (1 - u) * (I[1] - S[1]) + 2 * u * (E[1] - I[1])];
  promesas.camion.then((m) => {
    if (!m) {
      sumarAuto(camion(), 1, 9, 0);
      return;
    }
    const a = armarAuto(m, 15, { ejes: false }), lado = lienzo(1600, 512, (x, w, h) => {
      x.fillStyle = "#eef0f5";
      x.fillRect(0, 0, w, h);
      if (logoAzul) {
        const lw = w * 0.5, lh = lw * 247 / 900;
        x.drawImage(logoAzul, w * 0.08, (h - lh) / 2, lw, lh);
      } else dibujarSimbolo(x, w * 0.3, h * 0.5, h * 0.6, "#2E43E0");
      grafiti(x, w * 0.78, h * 0.47, h * 0.62, "simbolo");
      x.globalAlpha = 0.5;
      x.strokeStyle = "#FF7A3D";
      x.lineWidth = 9;
      x.beginPath();
      x.moveTo(w * 0.62, h * 0.86);
      for (let i = 0; i < 5; i++) x.quadraticCurveTo(w * (0.64 + i * 0.06), h * (0.72 + azar() * 0.1), w * (0.67 + i * 0.06), h * 0.86);
      x.stroke();
      x.globalAlpha = 1;
    });
    const pm = new THREE.MeshStandardMaterial({ map: lado, roughness: 0.5 });
    for (const sg of [-1, 1]) {
      const p = new THREE.Mesh(new THREE.PlaneGeometry(a.L * 0.74, a.alto * 0.5), pm);
      p.position.set(-a.L * 0.1, a.alto * 0.72, sg * (a.ancho / 2 + 0.02));
      if (sg < 0) {
        p.rotation.y = Math.PI;
      }
      a.g.add(p);
    }
    sumarAuto(a, 1, 9, 0);
  });
  Promise.all([promesas.autos, promesas.taxi]).then(([paq, taxiM]) => {
    const plan = movil ? [["Cube070", 0, 17], ["t", 6, 11]] : [["Cube070", 0, 17], ["t", 5, 10], ["Cube074", 6, 13]];
    plan.forEach(([nombre, c, v], i) => {
      const m = nombre === "t" ? taxiM : paq && delPaquete(paq, nombre);
      if (!m) return;
      const a = armarAuto(m, nombre === "Cube055" ? 4.3 : 4.8, { ejes: nombre !== "t" });
      sumarAuto(a, c, v, i + 1);
    });
  });
  const gente = [];
  const W8 = CALLE + VER * 0.45;
  const RX = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI);
  Promise.all([promesas.hombre, promesas.mujer]).then(([hom, muj]) => {
    const bases = [hom, muj].filter(Boolean);
    if (!bases.length) return;
    const datos = bases.map((b) => {
      const caja2 = new THREE.Box3().setFromObject(b.scene);
      return { b, clip: b.animations[0], ropa: [null], alto: caja2.getSize(new THREE.Vector3()).y };
    });
    let n = 0;
    const nueva = () => {
      const d = datos[n % datos.length], k = n++;
      const h = crearPersona(d.b, { walk: d.clip }, 0);
      h.quieto = 0.25;
      const esc = (d.b === muj ? 1.64 : 1.76) / d.alto * (0.95 + azar() * 0.1);
      h.raiz.children[0].scale.multiplyScalar(esc);
      const t2 = d.ropa[k % d.ropa.length];
      if (t2) h.raiz.traverse((o) => {
        if (o.isSkinnedMesh) {
          o.material = o.material.clone();
          o.material.map = t2;
        }
      });
      return h;
    };
    const caminantes = movil ? 1 : 2;
    for (let i = 0; i < caminantes; i++) {
      const h = nueva();
      h.tipo = "camina";
      nuevaRuta(h, true);
      h.mixer.setTime(azar());
      gente.push(h);
    }
    const grupo = [[-W8 - 0.6, -ESQ - 5], [-W8 + 0.5, -ESQ - 6.2], [-W8 - 1.1, -ESQ - 7.4], [-W8 + 0.9, -ESQ - 8.3], [W8 + 1, -W8 - 1.2], [W8 + 2, -W8 - 0.6]];
    grupo.slice(4, movil ? 4 : 5).forEach(([x, z], i) => {
      const h = nueva();
      h.tipo = "quieto";
      h.raiz.position.set(x, ALTO_V, z);
      h.raiz.rotation.y = i < 4 ? Math.atan2(-14 - x, -14 - z) : i === 4 ? Math.PI / 2 : -Math.PI / 2;
      poner(h, "quieto");
      gente.push(h);
    });
  });
  const camera = new THREE.PerspectiveCamera(40, innerWidth / innerHeight, 0.3, 600);
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(s, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.32, 0.4, 0.94);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
  encuadre();
  addEventListener("resize", encuadre);
  const ptr = new THREE.Vector2(), ptrS = new THREE.Vector2();
  addEventListener("pointermove", (e) => ptr.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1));
  const PARE = CALLE + 2.2 + 1.6;
  let t = 0, prev = performance.now(), ultCuadro = 0, pausa = false;
  addEventListener("cartel-abre", () => pausa = true);
  addEventListener("cartel-cierra", () => pausa = false);
  const v3 = new THREE.Vector3();
  window.__fijar = (x, y, z, tx, ty, tz) => {
    frame.cam = [x, y, z, tx, ty, tz];
  };
  try {
    await renderer.compileAsync(s, camera);
  } catch (e) {
  }
  prev = performance.now();
  requestAnimationFrame(frame);
}
