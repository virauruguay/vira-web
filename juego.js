import * as THREE from "three";
import { SVGLoader } from "three/addons/loaders/SVGLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
{
  let armar = function() {
    const celu = matchMedia("(pointer:coarse)").matches;
    r = new THREE.WebGLRenderer({ antialias: !celu, alpha: true });
    r.setPixelRatio(Math.min(devicePixelRatio, celu ? 1.5 : 2));
    r.toneMapping = THREE.NeutralToneMapping;
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.PCFSoftShadowMap;
    escena.append(r.domElement);
    s = new THREE.Scene();
    s.environment = new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(), 0.04).texture;
    cielo = new THREE.HemisphereLight(16777215, 2438850, 0.7);
    s.add(cielo);
    const sol = new THREE.DirectionalLight(16777215, 1.4);
    sol.position.set(2, 8, 5);
    sol.castShadow = true;
    sol.shadow.mapSize.setScalar(celu ? 512 : 1024);
    sol.shadow.radius = 8;
    s.add(sol);
    cam = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
    const forma = SVGLoader.createShapes(new SVGLoader().parse('<svg xmlns="http://www.w3.org/2000/svg"><path d="M208.4 0.4C215.1 -0.2 217.8 -0.1 222.9 0C228 0.1 231.6 0 238.9 1.1C246.2 2.1 258.6 4.2 266.9 6.3C275.2 8.5 282.6 11.4 288.9 14C295.2 16.6 300.4 19.7 304.9 22.2C309.4 24.7 310.6 24.9 315.9 29.2C321.2 33.4 331 41.6 336.9 47.7C342.8 53.7 346.8 59.1 351 65.4C355.2 71.7 358.8 77.6 362.1 85.4C365.5 93.3 369.2 105.1 371.3 112.4C373.3 119.8 373.6 122.8 374.3 129.4C374.9 136.1 375.2 145.4 375 152.4C374.8 159.4 374.4 163.6 373 171.4C371.6 179.3 368.8 191.3 366.3 199.4C363.9 207.6 362.3 210.9 358.1 220.4C354 229.9 350.5 237.4 341.3 256.4C332 275.4 310.4 317.8 302.4 334.4C294.4 351.1 295.9 349.6 293.5 356.4C291.2 363.3 289.7 368.9 288.5 375.4C287.4 381.9 287 390.8 286.8 395.4C286.6 400.1 286.8 400.3 287.4 403.4C288 406.6 289.4 411.6 290.4 414.4C291.4 417.3 292.1 418.4 293.4 420.4C294.7 422.4 296.4 424.7 298.3 426.4C300.3 428.2 302.8 429.7 304.9 430.8C307 431.9 308.4 432.5 310.9 432.9C313.4 433.4 316.7 433.9 319.9 433.7C323.1 433.5 326.6 433 329.9 431.9C333.2 430.9 336.7 429.2 339.9 427.5C343.1 425.8 345.7 424.3 348.9 421.8C352.1 419.3 356.4 415.3 359.3 412.4C362.1 409.5 363.2 408.4 366.1 404.4C369.1 400.4 374.5 392.6 377.1 388.4C379.8 384.3 379.8 384.3 382 379.4C384.2 374.6 387.7 367.1 390.3 359.4C392.8 351.8 395.2 342.9 397.3 333.4C399.3 323.9 400.2 318.9 402.4 302.4C404.6 285.9 408.4 249.3 410.5 234.4C412.5 219.6 412.9 220.6 414.5 213.4C416.2 206.3 418.1 198.8 420.5 191.4C422.8 184.1 425.2 177.1 428.5 169.4C431.9 161.8 436.8 152.3 440.8 145.4C444.8 138.6 447.6 134.6 452.6 128.4C457.7 122.3 464.5 114.4 470.9 108.3C477.3 102.3 483.9 96.9 490.9 92.1C497.9 87.2 507.2 82.2 512.9 79.2C518.6 76.2 520.6 75.7 524.9 74.2C529.2 72.7 532.9 71.2 538.9 70.1C544.9 69 554.1 67.8 560.9 67.7C567.7 67.5 574.9 68.5 579.9 69.2C584.9 69.9 586.9 70.7 590.9 72C594.9 73.3 598.7 74.4 603.9 77.2C609.1 80 617.4 85.6 621.9 89C626.4 92.4 628 94.4 630.9 97.7C633.8 100.9 636.9 105.1 639.1 108.4C641.4 111.7 642.8 114.3 644.3 117.4C645.7 120.6 646.9 122.4 648 127.4C649.1 132.4 650.9 140.6 651.1 147.4C651.4 154.3 650.8 161.8 649.4 168.4C648 175.1 645.7 181.3 643 187.4C640.3 193.6 637.7 199.1 633.1 205.4C628.6 211.8 621.3 220.1 615.9 225.5C610.5 230.9 606.9 233.8 600.9 237.9C594.9 241.9 586.9 246.6 579.9 249.8C572.9 252.9 566.1 255.1 558.9 256.8C551.7 258.5 542.9 259.5 536.9 259.9C530.9 260.4 527.4 260 522.9 259.7C518.4 259.3 515.2 259.2 509.9 257.8C504.6 256.4 490.2 253.4 491 251.4C491.9 249.5 508.4 247.9 514.9 245.9C521.4 244 524.7 242.7 529.9 239.8C535.1 236.9 541.5 232.6 545.9 228.7C550.3 224.8 553.3 221 556.1 216.4C559 211.9 561.6 205.6 563.1 201.4C564.7 197.3 564.9 194.4 565.3 191.4C565.6 188.4 565.5 185.8 565.4 183.4C565.3 181.1 565.2 180.1 564.4 177.4C563.6 174.8 562.3 170.5 560.4 167.4C558.5 164.4 555.3 161 552.9 158.9C550.5 156.9 548.2 156.1 545.9 155.1C543.6 154.1 542.4 153.4 538.9 153.1C535.4 152.7 528.1 152.8 524.9 152.9C521.7 153.1 522.2 153.3 519.9 153.9C517.6 154.6 514.7 155.1 510.9 156.9C507.1 158.8 501.7 161.3 496.9 165.1C492.1 168.8 486.1 175.2 482.3 179.4C478.6 183.7 477 186.4 474.5 190.4C472.1 194.4 469.9 198.4 467.5 203.4C465.2 208.4 462.7 214.8 460.6 220.4C458.6 226.1 456.9 231.6 455.4 237.4C453.9 243.3 453.9 239.9 451.4 255.4C448.9 270.9 442.9 313.8 440.3 330.4C437.6 347.1 437.3 346.8 435.3 355.4C433.4 364.1 431 373.8 428.3 382.4C425.7 391.1 422.8 399.1 419.3 407.4C415.7 415.8 410.9 425.4 407.3 432.4C403.6 439.4 400.7 444.1 397.1 449.4C393.6 454.8 391.3 458.4 386.1 464.4C381 470.4 372.1 479.9 366.5 485.4C361 491 358.7 493.2 352.9 497.5C347.1 501.9 338.1 508 331.9 511.7C325.7 515.4 321.7 517.4 315.9 519.9C310.1 522.4 303.1 525 296.9 526.8C290.7 528.6 286.4 529.9 278.9 530.8C271.4 531.6 259.4 532.2 251.9 531.9C244.4 531.5 239.6 530.3 233.9 528.8C228.2 527.3 223.2 525.4 217.9 522.7C212.6 520 206.4 516.1 201.9 512.5C197.4 509 193.7 505 190.7 501.4C187.6 497.9 185.6 494.8 183.5 491.4C181.5 488.1 180.3 486.4 178.5 481.4C176.6 476.4 173.7 466.4 172.5 461.4C171.4 456.4 171.6 455.8 171.4 451.4C171.2 447.1 170.8 442.3 171.5 435.4C172.1 428.6 173.8 417.9 175.5 410.4C177.1 402.9 178.9 397.4 181.5 390.4C184 383.4 182.3 385.4 190.8 368.4C199.3 351.4 220.8 311.8 232.4 288.4C244 265.1 254.1 242.8 260.3 228.4C266.4 214.1 267.2 209.6 269.4 202.4C271.6 195.3 272.3 191.1 273.3 185.4C274.2 179.8 274.9 173.8 275.3 168.4C275.6 163.1 275.6 158.9 275.1 153.4C274.6 147.9 273.6 140.8 272.3 135.4C270.9 130.1 269.1 125.8 267.1 121.4C265.2 117.1 262.9 113.1 260.3 109.4C257.8 105.8 254.9 102.5 251.7 99.4C248.4 96.4 244.7 93.3 240.9 90.9C237.1 88.5 232.7 86.6 228.9 85.1C225.1 83.6 222.7 82.8 217.9 82.1C213.1 81.4 204.9 80.8 199.9 80.9C194.9 81.1 191.6 82.1 187.9 82.9C184.2 83.8 182.1 84.1 177.9 85.9C173.7 87.8 167.9 90.5 162.9 93.9C157.9 97.4 151.9 102.7 147.9 106.8C143.9 110.9 141.2 114.7 138.7 118.4C136.1 122.2 134.5 125.1 132.7 129.4C130.8 133.8 128.6 138.9 127.4 144.4C126.2 149.9 125.7 157.4 125.7 162.4C125.7 167.4 126.5 170.9 127.4 174.4C128.3 177.9 129.6 180.9 130.8 183.4C132 185.9 132.7 187.4 134.4 189.4C136.1 191.5 138.8 194.3 140.9 195.9C143 197.6 144.6 198.5 146.9 199.5C149.2 200.5 151.9 201.5 154.9 201.9C157.9 202.3 162.4 202.1 164.9 201.9C167.4 201.7 167.7 201.5 169.9 200.7C172.1 199.9 175.7 198.2 177.9 196.9C180.1 195.7 180.2 196.3 182.9 193C185.7 189.8 190.7 184 194.4 177.4C198.1 170.9 203 157.5 204.9 153.6C206.8 149.7 205.4 150 205.9 153.9C206.4 157.9 207.6 170.2 208 177.4C208.4 184.7 208.4 191.8 208.3 197.4C208.1 203.1 207.8 206.3 207 211.4C206.2 216.6 204.9 222.8 203.3 228.4C201.7 234.1 199.5 240.3 197.3 245.4C195.2 250.6 193 254.9 190.3 259.4C187.6 263.9 184.7 268 181.2 272.4C177.6 276.8 174.1 281.2 168.9 285.8C163.7 290.4 155.9 296.2 149.9 299.9C143.9 303.5 139.7 305.5 132.9 307.8C126.1 310.1 116.7 312.7 108.9 313.7C101.1 314.7 91.9 314.3 85.9 313.9C79.9 313.6 76.6 312.5 72.9 311.7C69.2 310.8 68.2 310.7 63.9 308.9C59.6 307 52.6 304.3 46.9 300.5C41.2 296.8 34.8 291.8 29.5 286.4C24.3 281.1 19 273.8 15.5 268.4C12.1 263.1 10.6 259.1 8.6 254.4C6.7 249.8 4.8 244.3 3.6 240.4C2.5 236.6 2.3 236.1 1.6 231.4C1 226.8 0.2 218.8 0 212.4C-0.2 206.1 -0.3 200.8 0.6 193.4C1.6 186.1 3.2 176.9 5.5 168.4C7.9 159.9 11.3 150.4 14.6 142.4C18 134.4 21.8 127.3 25.6 120.4C29.5 113.6 33.3 107.6 37.6 101.4C42 95.3 46.3 89.6 51.6 83.4C57 77.2 62.4 71.1 69.9 64.2C77.4 57.3 89.1 47.9 96.9 42.1C104.7 36.2 109.9 33.1 116.9 29.1C123.9 25.1 131.9 21.2 138.9 18.1C145.9 14.9 151.6 12.5 158.9 10.2C166.2 7.8 174.7 5.6 182.9 4C191.2 2.4 201.7 1.1 208.4 0.4Z"/></svg>').paths[0])[0];
    const g = new THREE.ExtrudeGeometry(forma, { depth: 70, bevelEnabled: true, bevelThickness: 24, bevelSize: 8, bevelSegments: 10, curveSegments: celu ? 14 : 30 });
    g.center();
    g.rotateX(Math.PI);
    const k = 3.2 / 531.9;
    g.scale(k, k, k);
    g.computeVertexNormals();
    mat = new THREE.MeshPhysicalMaterial({ color: "#ffffff", roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.06, envMapIntensity: 0.9 });
    const m = new THREE.Mesh(g, mat);
    m.castShadow = true;
    eje = new THREE.Group();
    eje.add(m);
    s.add(eje);
    const sombra = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), new THREE.ShadowMaterial({ opacity: 0.2 }));
    sombra.rotation.x = -Math.PI / 2;
    sombra.position.y = -2.1;
    sombra.receiveShadow = true;
    s.add(sombra);
    new ResizeObserver(tam).observe(cartel);
    tam();
  }, tam = function() {
    if (!r) return;
    W = escena.clientWidth;
    H = escena.clientHeight;
    if (!W || !H) return;
    r.setSize(W, H, false);
    caja = { x: der.offsetLeft + der.offsetWidth / 2, y: der.offsetTop + der.offsetHeight / 2, w: der.offsetWidth, h: der.offsetHeight };
  }, encuadrar = function(e) {
    const d0 = Math.max(5.6 / 2 / tg, 4.6 / 2 / (tg * caja.w / Math.max(caja.h, 1)));
    const s0 = caja.h / (2 * tg * d0), s1 = Math.min(H * 0.38 / 3.2, W * (W < 600 ? 0.5 : 0.6) / 3.92);
    const px = s0 + (s1 - s0) * e, sx = caja.x + (W / 2 - caja.x) * e, sy = caja.y + (H * 0.54 - caja.y) * e;
    cam.aspect = W / H;
    cam.position.set(0, 0.6 - 0.25 * e, H / (2 * tg * px));
    cam.lookAt(0, -0.1, 0);
    cam.setViewOffset(W, H, W / 2 - sx, H / 2 - sy, W, H);
    cam.updateProjectionMatrix();
  }, preparar = function() {
    if (listo) return;
    listo = true;
    try {
      armar();
      r.compile(s, cam);
    } catch (e) {
      r = null;
    }
  }, soltar = function(e) {
    if (modo !== "arrastra") return;
    const a = muestras[0], b = muestras[muestras.length - 1], dt = Math.max(16, e.timeStamp - a.t);
    const sens = 0.017 * Math.sqrt(Math.max(1, 1e3 / innerWidth));
    w = Math.max(-WMAX, Math.min(WMAX, (b.x - a.x) / dt * 1e3 * sens));
    desdeAng = ang;
    modo = "gira";
    ultimo = 0;
    num.textContent = "0%";
    num.classList.remove("llego");
    if (Math.abs(w) < 2) {
      modo = "acomoda";
      estado.textContent = "Muy suave. Arrastralo rápido y soltalo.";
    } else estado.textContent = "";
  }, terminar = function() {
    const n = vueltas();
    modo = "espera";
    if (n > mejor) {
      mejor = n;
      try {
        localStorage.setItem("vira-vueltas-record", n);
      } catch (e) {
      }
      verRecord();
    }
    if (n >= MINIMO) {
      estado.textContent = `¡${n}% de descuento!`;
      $("gvueltas").textContent = $("gpct").textContent = n + "%";
      $("gsub").textContent = `Le diste ${n} vueltas de un solo empujón.`;
      $("cod").textContent = "GIRO-" + n + "-" + Math.random().toString(36).slice(2, 6).toUpperCase();
      const msg = `¡Hola VIRA! Le di ${n} vueltas en la web y gané un ${n}% en identidad visual. Mi código: ${$("cod").textContent}`;
      $("reclamar").href = WHATSAPP ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}` : "#";
      setTimeout(mostrarPremio, 350);
    } else if (n === 0) estado.textContent = "Ni una vuelta. Arrastralo más rápido y soltalo.";
    else estado.textContent = `${n} ${n === 1 ? "vuelta" : "vueltas"}. Desde 5 ya te llevás descuento. Probá de nuevo.`;
  }, ubicarPremio = function() {
    const cw = cartel.offsetWidth, ch = cartel.offsetHeight, pw = premio.offsetWidth, ph = premio.offsetHeight, G = 22, vw = innerWidth, vh = innerHeight;
    let dx = 0, dy = 0, sc = 1, px, py;
    const sh = Math.min(1, (vw - 32 - G - pw) / cw, (vh - 32) / ch);
    if (sh >= 0.6) {
      lado = "der";
      sc = sh;
      const w2 = cw * sc;
      dx = -(G + pw) / 2;
      px = vw / 2 + w2 / 2 + dx + G;
      py = vh / 2 - ph / 2;
      premio.classList.remove("encima");
    } else {
      lado = "aba";
      sc = Math.max(0.5, Math.min(1, (vh - 32 - G - ph) / ch));
      const h = ch * sc;
      dy = -(G + ph) / 2;
      px = vw / 2 - pw / 2;
      py = vh / 2 + h / 2 + dy + G;
      if (py + ph > vh - 12) {
        py = vh - 12 - ph;
        premio.classList.add("encima");
      } else premio.classList.remove("encima");
    }
    cartel.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(${sc})`;
    premio.style.left = px + "px";
    premio.style.top = py + "px";
  }, mostrarPremio = function() {
    if (!abierto) return;
    premio.classList.add("ver");
    ubicarPremio();
    const de = lado === "der" ? "translateX(-70%) rotate(0deg)" : "translateY(-60%) rotate(0deg)";
    premio.animate([{ transform: de, opacity: 0 }, { transform: "rotate(-2.5deg)", opacity: 1 }], { duration: suave ? 1 : 620, delay: suave ? 0 : 160, easing: curva, fill: "both" });
    setTimeout(() => $("reclamar").focus({ preventScroll: true }), suave ? 0 : 500);
  }, esconderPremio = function(ya) {
    if (!premio.classList.contains("ver")) return;
    const de = lado === "der" ? "translateX(-70%) rotate(0deg)" : "translateY(-60%) rotate(0deg)";
    const an = premio.animate([{ transform: "rotate(-2.5deg)", opacity: 1 }, { transform: de, opacity: 0 }], { duration: ya || suave ? 160 : 380, easing: curva, fill: "both" });
    an.onfinish = () => {
      premio.classList.remove("ver");
      premio.getAnimations().forEach((a) => a.cancel());
    };
    if (!ya) cartel.style.transform = "";
  };
  const WHATSAPP = "59899002974";
  const MINIMO = 5, MAXIMO = 15, FRENO = 0.6, TOPE = 15.4, WMAX = TOPE * Math.PI * 2 * FRENO, VUELTA = Math.PI * 2;
  const $ = (id) => document.getElementById(id);
  const cartel = $("cartel"), escena = $("escena"), der = $("der"), juego = $("juego"), premio = $("premio");
  const num = $("num"), estado = $("estado"), record = $("record");
  $("ptalon").innerHTML = document.querySelector("#sello .talon").innerHTML;
  const suave = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const curva = "cubic-bezier(.23,1,.32,1)";
  const blanco = new THREE.Color("#ffffff"), azul = new THREE.Color("#2E43E0"), cieloA = new THREE.Color("#2536C2"), cieloB = new THREE.Color("#c9cfee");
  let listo = false, abierto = false, fase = "cartel", t0 = 0, p = 0;
  let ang = 0, vel = 0, meta = 0, prox = 1.2, t = 0;
  let modo = "espera", w = 0, desdeAng = 0, muestras = [], ultX = 0, ultimo = 0, mejor = 0;
  let r, s, cam, eje, mat, cielo, W = 1, H = 1, caja = { x: 0, y: 0, w: 1, h: 1 };
  try {
    mejor = +localStorage.getItem("vira-vueltas-record") || 0;
  } catch (e) {
  }
  const verRecord = () => record.textContent = mejor ? `Tu mejor tiro: ${mejor}%` : "";
  verRecord();
  const tg = Math.tan(THREE.MathUtils.degToRad(15)), ease = (x) => x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  for (const ev of ["pointerenter", "touchstart", "focus"]) document.getElementById("sello").addEventListener(ev, preparar, { once: true, passive: true });
  addEventListener("cartel-abre", () => {
    preparar();
    abierto = true;
    tam();
    meta = Math.round(ang / VUELTA) * VUELTA + VUELTA;
  });
  addEventListener("cartel-cierra", () => esconderPremio(true));
  addEventListener("cartel-cerrado", () => {
    abierto = false;
    fase = "cartel";
    p = 0;
    modo = "espera";
    cartel.classList.remove("jugando");
    cartel.style.height = "";
    juego.setAttribute("aria-hidden", "true");
    num.textContent = "0%";
    num.classList.remove("llego");
    estado.textContent = "Arrastralo rápido y soltalo.";
    if (mat) {
      mat.color.copy(blanco);
      mat.envMapIntensity = 0.9;
      cielo.groundColor.copy(cieloA);
      ang = 0;
      vel = 0;
      meta = VUELTA;
    }
  });
  cartel.addEventListener("pointerenter", () => {
    if (fase === "cartel") meta = Math.round(ang / VUELTA) * VUELTA + VUELTA;
  });
  const botonJugar = cartel.querySelector(".jugar"), juegoAparte = botonJugar.href;
  botonJugar.removeAttribute("href");
  botonJugar.removeAttribute("target");
  botonJugar.setAttribute("role", "button");
  botonJugar.tabIndex = 0;
  botonJugar.style.cursor = "pointer";
  botonJugar.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      botonJugar.click();
    }
  });
  botonJugar.addEventListener("click", (e) => {
    e.preventDefault();
    if (!listo || !r) {
      window.open(juegoAparte, "_blank", "noopener");
      return;
    }
    if (fase !== "cartel") return;
    const alto = cartel.offsetHeight;
    cartel.style.height = alto + "px";
    tam();
    if (innerWidth < 760) {
      const altoJuego = Math.round(Math.min(alto, Math.max(420, innerHeight * 0.6)));
      requestAnimationFrame(() => cartel.style.height = altoJuego + "px");
    }
    fase = "entra";
    t0 = performance.now();
    modo = "entra";
    meta = Math.round(ang / VUELTA) * VUELTA + VUELTA * 2;
    cartel.classList.add("jugando");
    juego.setAttribute("aria-hidden", "false");
    $("cerrar").focus();
  });
  escena.addEventListener("pointerdown", (e) => {
    if (fase === "entra" && p >= 1) {
      fase = "juego";
      vel = 0;
    }
    if (fase !== "juego" || modo === "gira" || modo === "acomoda" || premio.classList.contains("ver")) return;
    modo = "arrastra";
    ultX = e.clientX;
    muestras = [{ x: e.clientX, t: e.timeStamp }];
    escena.setPointerCapture(e.pointerId);
    estado.textContent = "Soltalo con fuerza…";
  });
  escena.addEventListener("pointermove", (e) => {
    if (modo !== "arrastra") return;
    ang += (e.clientX - ultX) * 0.012;
    ultX = e.clientX;
    muestras.push({ x: e.clientX, t: e.timeStamp });
    while (muestras.length > 2 && e.timeStamp - muestras[0].t > 90) muestras.shift();
  });
  escena.addEventListener("pointerup", soltar);
  escena.addEventListener("pointercancel", soltar);
  const vueltas = () => Math.min(MAXIMO, Math.floor(Math.abs(ang - desdeAng) / VUELTA + 1e-6));
  let lado = "der";
  addEventListener("resize", () => {
    if (premio.classList.contains("ver")) ubicarPremio();
  });
  $("reclamar").addEventListener("click", (e) => {
    if (!WHATSAPP) {
      e.preventDefault();
      $("reclamar").textContent = "Falta poner el número de VIRA";
    }
  });
  $("compartir").addEventListener("click", async () => {
    const txt = `Le di ${parseInt($("gvueltas").textContent)} vueltas a VIRA y saqué ${$("gvueltas").textContent} de descuento. ¿Cuánto sacás vos? vira.com.uy`;
    try {
      await navigator.clipboard.writeText(txt);
      $("compartir").textContent = "Copiado";
    } catch (e) {
      $("compartir").textContent = txt;
    }
  });
  $("otra").addEventListener("click", () => {
    esconderPremio(false);
    estado.textContent = "Arrastralo rápido y soltalo.";
    $("compartir").textContent = "Copiar mi récord para compartir";
    $("cerrar").focus({ preventScroll: true });
  });
  let prev = performance.now();
  (function frame(now) {
    const dt = Math.min((now - prev) / 1e3, 0.05);
    prev = now;
    if (abierto && listo && r && mat) {
      t += dt;
      if (fase === "entra") {
        p = suave ? 1 : Math.min(1, Math.max(0, (now - t0 - 140) / 900));
      }
      if (fase === "cartel" || modo === "entra") {
        if (fase === "cartel" && !suave && t > prox) {
          vel += 2.6;
          prox = t + 3.2;
        }
        vel += (meta - ang) * 22 * dt;
        vel *= Math.exp(-5.5 * dt);
        ang += vel * dt;
        if (modo === "entra" && p >= 1 && Math.abs(meta - ang) < 0.01 && Math.abs(vel) < 0.05) {
          ang = meta;
          vel = 0;
          modo = "espera";
          fase = "juego";
        }
      } else if (modo === "gira") {
        ang += w * dt;
        w *= Math.exp(-FRENO * dt);
        if (Math.abs(w) < 1.4) modo = "acomoda";
      } else if (modo === "acomoda") {
        const m = Math.round(ang / VUELTA) * VUELTA;
        w += (m - ang) * 28 * dt;
        w *= Math.exp(-7 * dt);
        ang += w * dt;
        if (Math.abs(m - ang) < 2e-3 && Math.abs(w) < 0.02) {
          ang = m;
          terminar();
        }
      }
      if (modo === "gira" || modo === "acomoda") {
        const n = vueltas();
        if (n !== ultimo) {
          ultimo = n;
          num.textContent = n + "%";
          num.classList.toggle("llego", n >= MINIMO);
        }
      }
      const e = ease(p);
      mat.color.lerpColors(blanco, azul, e);
      mat.envMapIntensity = 0.9 - 0.3 * e;
      cielo.groundColor.lerpColors(cieloA, cieloB, e);
      eje.rotation.y = ang;
      eje.position.y = suave || modo === "gira" || modo === "acomoda" || modo === "arrastra" ? 0 : Math.sin(t * 1.25) * 0.075;
      encuadrar(e);
      r.render(s, cam);
    }
    requestAnimationFrame(frame);
  })(prev);
  // se baja al tocar el ticket: si el cartel ya se abrió, se entera acá
  if (cartel.classList.contains("listo")) dispatchEvent(new Event("cartel-abre"));
}
