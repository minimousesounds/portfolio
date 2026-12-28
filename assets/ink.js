// Рисунки. Один общий WebGL рисует все, а на странице лежат обычные canvas: так браузер не упирается в лимит контекстов.
// Рисунок сам не двигается. Под курсором по фигуре растекается негатив. В английской версии весь рисунок в негативе.
(function () {
  var SIZE = { runner: [1264, 1208], orc: [1031, 1236], crew: [1506, 981], guard: [1080, 1552], bar: [2000, 1386], dragon: [1600, 1375], fisher: [1536, 1152], worker: [852, 1224], cosmo: [951, 1375], mech: [768, 1488], scholar: [1280, 1280], parts: [996, 1464], boss: [1127, 1521] };
  var FLAT = { bar: 1, parts: 1 }, PAD = .07, NP = 12, KEEP = 5;
  var K = [.043, .039, .047], W = [1, 1, 1], R = [.784, .075, .11], THEME = { w: [K, W, W], r: [K, R, W], k: [W, K, K] }, NEG = { w: [W, K, K], r: [W, R, K], k: [K, W, W] };
  var VS = 'attribute vec2 p;varying vec2 u,s;uniform float a,o;void main(){vec2 q=mix(vec2(-o),vec2(1.+o),p);u=q;s=q*vec2(1.,a);gl_Position=vec4(p.x*2.-1.,1.-p.y*2.,0,1);}';
  var FS = 'precision highp float;varying vec2 u,s;uniform sampler2D t,f;uniform vec3 c,g,v;uniform float o,q;uniform vec3 b[12];' +
    'float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float ns(vec2 p){vec2 i=floor(p),r=fract(p);r=r*r*(3.-2.*r);return mix(mix(h(i),h(i+vec2(1,0)),r.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),r.x),r.y);}' +
    'void main(){vec4 T=vec4(0.);if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.)T=texture2D(t,u);float l=T.a,e=0.;for(int i=0;i<12;i++){vec2 d=s-b[i].xy;e+=b[i].z*b[i].z/(dot(d,d)+1e-5);}' +
    'vec3 L=c,V=v;if(q>.5){float r=smoothstep(.08,.6,T.r);L=q>1.5?mix(vec3(1.),vec3(.8,.07,.11),r):T.rgb;V=q>1.5?T.rgb:mix(vec3(1.),vec3(.8,.07,.11),r);}' +
    'float M=texture2D(f,(u+o)/(1.+2.*o)).r,n=ns(s*13.)*.6+ns(s*37.)*.4-.5,m=smoothstep(.95,1.05,e*(1.+n*.9))*smoothstep(.44,.5,M+n*.22),w=smoothstep(.42,.55,M);' +
    'gl_FragColor=mix(mix(vec4(g*w,w),vec4(L,1.),l),vec4(mix(c,V,l),1.),m);}';
  var cv = document.createElement('canvas'), gl, loc, store = {}, used = [], items = [], neg = false, fire = 0;

  function start() {
    gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false }); if (!gl) return;
    var pr = gl.createProgram(); [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]].forEach(function (z) { var h = gl.createShader(z[0]); gl.shaderSource(h, z[1]); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS) && !gl.isContextLost()) console.error(gl.getShaderInfoLog(h)); gl.attachShader(pr, h); });
    gl.linkProgram(pr); gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
    var lp = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(lp); gl.vertexAttribPointer(lp, 2, gl.FLOAT, false, 0, 0);
    loc = {}; ['t', 'f', 'a', 'o', 'c', 'g', 'v', 'q'].forEach(function (k) { loc[k] = gl.getUniformLocation(pr, k); }); loc.b = gl.getUniformLocation(pr, 'b[0]'); gl.uniform1i(loc.t, 0); gl.uniform1i(loc.f, 1);
  }
  cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); used = []; for (var n in store) { store[n].tex = null; store[n].busy = 0; } });
  cv.addEventListener('webglcontextrestored', function () { start(); items.forEach(function (d) { d.key = ''; }); });
  start();

  function blob(url) { var b = atob(url.split(',')[1]), a = new Uint8Array(b.length), i = b.length; while (i--) a[i] = b.charCodeAt(i); return new Blob([a], { type: 'image/webp' }); }
  window.INKED = function (n, ink, near) { store[n].src = [blob(ink), blob(near)]; };
  function load(n) { if (store[n]) return; store[n] = {}; var s = document.createElement('script'); s.src = 'ink/' + n + '.js'; s.onerror = function () { delete store[n]; }; document.head.appendChild(s); }
  function texture(bm) {
    var t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bm);
    [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR]].forEach(function (z) { gl.texParameteri(gl.TEXTURE_2D, z[0], z[1]); }); return t;
  }
  // распаковка идёт в стороне от главного потока, в видеопамяти держим только ближние рисунки
  function ready(n) {
    var s = store[n]; if (!s || !s.src) { load(n); return false; } if (s.tex) return true; if (s.busy) return false; s.busy = 1;
    Promise.all(s.src.map(function (b) { return createImageBitmap(b, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }); })).then(function (bm) {
      s.busy = 0; if (gl) { if (gl.isContextLost()) return; s.tex = bm.map(texture); bm.forEach(function (b) { b.close(); }); } else s.tex = bm;
      used.push(n); while (used.length > KEEP) { var i = used.findIndex(function (u) { return !items.some(function (d) { return d.n === u && d.near; }); }); if (i < 0) break; var o = used.splice(i, 1)[0], T = store[o].tex; store[o].tex = null; if (gl) T.forEach(function (t) { gl.deleteTexture(t); }); }
    }, function (e) { s.busy = 0; s.src = null; console.error('рисунок', n, e); });
    return false;
  }

  function mount(el) {
    var n = el.dataset.f, S = SIZE[n], o = FLAT[n] ? 0 : PAD, c = document.createElement('canvas'), A = S[1] / S[0];
    el.style.setProperty('--a', S[0] / S[1]); c.style.cssText = 'aspect-ratio:' + S[0] + '/' + S[1] + (o ? ';width:' + (100 + 200 * o) + '%;margin:' + (-100 * o * A) + '% ' + (-100 * o) + '%' : ''); el.appendChild(c);
    var d = { n: n, el: el, c: c, x: c.getContext('2d'), A: A, o: o, bg: el.dataset.bg, key: '', near: false, on: false };
    items.push(d);
    new IntersectionObserver(function (e) { d.near = e[0].isIntersecting; if (d.near) load(n); }, { rootMargin: '110% 0px' }).observe(el.parentElement);
    new IntersectionObserver(function (e) { d.on = e[0].isIntersecting; }, { rootMargin: '5% 0px' }).observe(el.closest('section'));
    return d;
  }
  var B = new Float32Array(NP * 3);
  function draw(d, blobs) {
    if (!ready(d.n)) return; var cw = d.c.offsetWidth; if (!cw) return;
    var w = Math.min(2000, Math.round(cw * Math.min(devicePixelRatio || 1, 2))), h = Math.round(w * d.A), r = d.c.getBoundingClientRect(), z = 1 + 2 * d.o, u = r.width / z, X = r.left + u * d.o, Y = r.top + u * d.A * d.o, j, key = w + '|' + neg + '|' + (d.n === 'dragon' ? fire.toFixed(3) : '');
    B.fill(0); for (j = 0; j < NP && j < blobs.length; j++) { var b = blobs[j], q = b[2] * 3; if (b[0] < r.left - q || b[0] > r.right + q || b[1] < r.top - q || b[1] > r.bottom + q) continue; B[j * 3] = (b[0] - X) / u; B[j * 3 + 1] = (b[1] - Y) / u; B[j * 3 + 2] = b[2] / u; key += '|' + B[j * 3].toFixed(3) + ',' + B[j * 3 + 1].toFixed(3) + ',' + B[j * 3 + 2].toFixed(3); }
    if (key === d.key) return; d.key = key;
    if (d.c.width !== w) { d.c.width = w; d.c.height = h; }
    var T = (neg ? NEG : THEME)[d.bg], C = T[0], s = store[d.n];
    if (!gl) { d.x.globalCompositeOperation = 'source-over'; d.x.clearRect(0, 0, w, h); d.x.drawImage(s.tex[0], w * d.o / z, h * d.o / z, w / z, h / z); if (d.n !== 'shaka') { d.x.globalCompositeOperation = 'source-in'; d.x.fillStyle = 'rgb(' + C.map(function (v) { return v * 255 | 0; }) + ')'; d.x.fillRect(0, 0, w, h); } return; }
    if (d.n === 'dragon' && fire > .001) C = [C[0] + (.851 - C[0]) * fire, C[1] + (.467 - C[1]) * fire, C[2] + (.341 - C[2]) * fire];
    if (cv.width < w || cv.height < h) { cv.width = Math.max(cv.width, w); cv.height = Math.max(cv.height, h); }
    gl.viewport(0, cv.height - h, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, s.tex[1]); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, s.tex[0]);
    gl.uniform1f(loc.a, d.A); gl.uniform1f(loc.o, d.o); gl.uniform1f(loc.q, d.n === 'shaka' ? (neg ? 2 : 1) : 0); gl.uniform3fv(loc.c, C); gl.uniform3fv(loc.g, T[1]); gl.uniform3fv(loc.v, T[2]); gl.uniform3fv(loc.b, B);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); d.x.clearRect(0, 0, w, h); d.x.drawImage(cv, 0, 0, w, h, 0, 0, w, h);
  }

  // пятно туши: голова под курсором и хвост, который высыхает
  var cur = { x: -9e3, y: -9e3, on: 0 }, trail = [], head = 0, blobs = [];
  function spill(n, dt) {
    var r = Math.max(70, Math.min(innerWidth, innerHeight) * .125), i; head += ((cur.on ? 1 : 0) - head) * Math.min(1, dt * 7);
    var l = trail[0]; if (cur.on && (!l || Math.hypot(l[0] - cur.x, l[1] - cur.y) > r * .45)) trail.unshift([cur.x, cur.y, n]); while (trail.length && (trail.length > NP - 1 || n - trail[trail.length - 1][2] > 1100)) trail.pop();
    blobs = []; if (head > .02) blobs.push([cur.x, cur.y, r * head]); for (i = 0; i < trail.length; i++) { var q = 1 - (n - trail[i][2]) / 1100; if (q > 0) blobs.push([trail[i][0], trail[i][1], r * .62 * Math.sqrt(q)]); }
  }
  // пальцем страницу листают, поэтому негатив только от мыши и пера
  function point(e) { if (e.pointerType === 'touch') return; cur.x = e.clientX; cur.y = e.clientY; cur.on = 1; }
  addEventListener('pointermove', point); addEventListener('pointerdown', point);
  ['pointerup', 'pointercancel'].forEach(function (k) { addEventListener(k, function (e) { if (e.pointerType === 'touch') cur.on = 0; }); });
  document.documentElement.addEventListener('pointerleave', function () { cur.on = 0; });

  window.INK = {
    mount: mount, neg: function (v) { neg = v; }, fire: function (v) { fire = v; },
    frame: function (n, dt) { spill(n, dt); items.forEach(function (d) { if (d.on) draw(d, blobs); else if (d.near) ready(d.n); }); },
    now: function () { items.forEach(function (d) { if (d.on) draw(d, []); }); }
  };
})();
