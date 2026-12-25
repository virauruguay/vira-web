/* La portada: un video corto de la ciudad 3D (ya filmada, ver filmar/) y la lluvia
   en vivo encima. Nada de esto espera a three.js, así que anda desde el primer segundo. */
{
  const portada = document.getElementById("inicio"), video = document.getElementById("ciudad"), c = document.getElementById("lluvia");
  const g = document.createElement("canvas");
  g.width = g.height = 160;
  const gx = g.getContext("2d"), px = gx.createImageData(160, 160);
  for (let i = 0; i < px.data.length; i += 4) { px.data[i] = px.data[i + 1] = px.data[i + 2] = Math.random() * 255; px.data[i + 3] = 255; }
  gx.putImageData(px, 0, 0);
  document.getElementById("grano").style.background = `url(${g.toDataURL()})`;

  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let enVista = true, tapada = false, pide = 0;
    if (!navigator.connection?.saveData) {
      video.src = matchMedia("(max-aspect-ratio: 1/1)").matches ? "video/ciudad-alta.mp4" : "video/ciudad-ancha.mp4";
      video.addEventListener("playing", () => video.classList.add("viva"), { once: true });
    }
    const gl = c.getContext("webgl", { alpha: true, antialias: false, powerPreference: "low-power" });
    let lluvia = () => {};
    if (gl) {
      const N = matchMedia("(pointer:coarse)").matches ? 4500 : 9000, d = new Float32Array(N * 8);
      for (let i = 0; i < N; i++) {
        let x, z;
        do { x = -45 + Math.random() * 75; z = -45 + Math.random() * 65; } while (x < -11 && z < -11); // ahí está el edificio
        const y = Math.random() * 32;
        d.set([x, y, z, 0, x, y, z, 1], i * 8);
      }
      const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }, p = gl.createProgram();
      gl.attachShader(p, sh(gl.VERTEX_SHADER, `attribute vec4 q; uniform float t, f, a; uniform vec3 ojo, X, Y, Z; varying float v;
        void main(){ vec3 p = q.xyz; p.y = mod(p.y - t*19.0, 32.0); p.x += (32.0 - p.y)*.06; p.y += q.w*.85; p.x -= q.w*.05;
          vec3 e = p - ojo; vec3 m = vec3(dot(e,X), dot(e,Y), dot(e,Z)); v = (1.0 - q.w*.7)*clamp(1.0 + m.z/70.0, 0.0, 1.0);
          gl_Position = vec4(m.x*f/a, m.y*f, -m.z - .6, -m.z); }`));
      gl.attachShader(p, sh(gl.FRAGMENT_SHADER, `precision mediump float; varying float v; void main(){ float o = .62*v; gl_FragColor = vec4(vec3(.72,.78,.95)*o, o); }`));
      gl.linkProgram(p); gl.useProgram(p);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW);
      const q = gl.getAttribLocation(p, "q"); gl.enableVertexAttribArray(q); gl.vertexAttribPointer(q, 4, gl.FLOAT, false, 0, 0);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      const u = (n) => gl.getUniformLocation(p, n), uT = u("t"), uF = u("f"), uA = u("a");
      const norma = (v) => { const l = Math.hypot(...v); return v.map((n) => n / l); }, cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
      const medir = () => { // la misma cámara con la que se filmó
        const w = c.clientWidth, h = c.clientHeight, r = Math.min(devicePixelRatio, 1.5), a = w / h, ojo = [21.2, 1.88, 11.7];
        c.width = w * r; c.height = h * r; gl.viewport(0, 0, c.width, c.height);
        const Z = norma([ojo[0] + 14.2, ojo[1] - (a < .8 ? 12 : 9), ojo[2] + 14.2]), X = norma(cruz([0, 1, 0], Z));
        gl.uniform3fv(u("ojo"), ojo); gl.uniform3fv(u("X"), X); gl.uniform3fv(u("Y"), cruz(Z, X)); gl.uniform3fv(u("Z"), Z);
        gl.uniform1f(uF, 1 / Math.tan((a < .8 ? 66 : a < 1.3 ? 52 : 42) * Math.PI / 360)); gl.uniform1f(uA, a);
      };
      medir(); addEventListener("resize", medir);
      lluvia = (ms) => { gl.uniform1f(uT, ms / 1000 % 1e3); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.LINES, 0, N * 2); };
    }
    const cuadro = (ms) => { lluvia(ms); pide = requestAnimationFrame(cuadro); };
    const seguir = () => {
      cancelAnimationFrame(pide);
      if (enVista && !tapada) { pide = requestAnimationFrame(cuadro); if (video.src) video.play().catch(() => {}); } // si el celular no deja reproducir, queda la foto con lluvia
      else video.pause();
    };
    new IntersectionObserver((e) => { enVista = e[0].isIntersecting; seguir(); }).observe(portada);
    addEventListener("cartel-abre", () => { tapada = true; seguir(); });
    addEventListener("cartel-cierra", () => { tapada = false; seguir(); });
    seguir();
  }
}
