/* =====================================================================
   Liquid-glass scene behind the hero and the contact section.
   Plain WebGL: one full-screen triangle and a ray-marched fragment
   shader (metaballs with iridescent, chrome-like shading).
   - follows the mouse (or a finger), ripples on click/tap
   - pulls apart as you scroll out of the hero
   - only renders while the hero or contact section is on screen
   - lowers its own resolution on slow devices
   - draws one still frame when reduced motion is requested
   Without WebGL the CSS gradient in .gl-fallback shows instead.
   ===================================================================== */
(function () {
  "use strict";
  var root = document.documentElement;
  var canvas = document.querySelector(".gl");
  if (!canvas) return;

  var gl = null;
  try {
    var opts = { antialias: false, alpha: false, depth: false, stencil: false, premultipliedAlpha: false, powerPreference: "high-performance" };
    gl = canvas.getContext("webgl", opts) || canvas.getContext("experimental-webgl", opts);
  } catch (e) { gl = null; }
  if (!gl) { root.classList.add("no-gl"); return; }

  var VERT = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";

  var FRAG = [
    "precision highp float;",
    "uniform vec2 uRes;uniform float uTime;uniform vec2 uMouse;uniform float uSpread;uniform float uRipple;uniform vec2 uRipplePos;uniform float uMode;",
    "float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}",
    "float map(vec3 p){",
    "  float t=uTime*.35;",
    "  float s=1.+uSpread*1.8;",
    "  float d=1e5;",
    "  for(int i=0;i<5;i++){",
    "    float f=float(i);",
    "    vec3 c=vec3(sin(t*(.7+f*.13)+f*1.7)*1.15,cos(t*(.6+f*.11)+f*2.3)*.65,sin(t*.5+f*1.3)*.55)*s;",
    "    c.x+=uMode*1.1;",
    "    float r=.42+.1*sin(f*3.1+t*1.3);",
    "    d=smin(d,length(p-c)-r,.62);",
    "  }",
    "  vec3 m=vec3(uMouse.x*2.,uMouse.y*1.15,.45);",
    "  d=smin(d,length(p-m)-.3,.7);",
    "  float rp=length(p.xy-uRipplePos*vec2(2.,1.15));",
    "  d+=uRipple*.06*sin(rp*14.-uTime*9.)*exp(-rp*1.6);",
    "  d+=.022*sin(p.x*5.+uTime)*sin(p.y*6.-uTime*.8)*sin(p.z*5.+uTime*.6);",
    "  return d;",
    "}",
    "vec3 nrm(vec3 p){vec2 e=vec2(.0015,-.0015);return normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx));}",
    "vec3 env(vec3 r){",
    "  float y=r.y*.5+.5;",
    "  vec3 c=mix(vec3(.05,.06,.13),vec3(.2,.3,.52),y);",
    "  c+=vec3(.55,.95,1.)*pow(max(0.,dot(r,normalize(vec3(.55,.75,.45)))),18.)*1.7;",
    "  c+=vec3(.68,.52,1.)*pow(max(0.,dot(r,normalize(vec3(-.85,-.15,.5)))),8.)*.95;",
    "  c+=vec3(1.,.42,.66)*pow(max(0.,dot(r,normalize(vec3(.1,-.9,.4)))),6.)*.45;",
    "  c+=vec3(.6,.9,1.)*smoothstep(.985,1.,abs(sin(r.y*9.+r.x*2.)))*.12;",
    "  return c;",
    "}",
    "void main(){",
    "  vec2 uv=(gl_FragCoord.xy*2.-uRes)/min(uRes.x,uRes.y);",
    "  if(uRes.x<uRes.y)uv*=1.25;",
    "  vec3 ro=vec3(0.,0.,4.4);",
    "  vec3 rd=normalize(vec3(uv,-1.75));",
    "  float t=0.,d=0.,glow=0.;",
    "  bool hit=false;",
    "  for(int i=0;i<72;i++){",
    "    d=map(ro+rd*t);",
    "    glow+=.012/(1.+d*d*30.);",
    "    if(d<.0015){hit=true;break;}",
    "    t+=d*.9;",
    "    if(t>9.)break;",
    "  }",
    "  float v=1.-.55*dot(uv*.45,uv*.45);",
    "  vec3 bg=vec3(.018,.022,.04)*v;",
    "  bg+=vec3(.25,.85,1.)*glow*.55+vec3(.6,.45,1.)*glow*glow*.5;",
    "  vec3 col=bg;",
    "  if(hit){",
    "    vec3 p=ro+rd*t;",
    "    vec3 n=nrm(p);",
    "    vec3 r=reflect(rd,n);",
    "    float fr=pow(1.-max(0.,dot(n,-rd)),3.);",
    "    vec3 ir=.5+.5*cos(6.2831*(fr*1.1+n.y*.25+vec3(0.,.33,.67))+uTime*.25);",
    "    vec3 refl=env(r);",
    "    vec3 refr=env(refract(rd,n,.78))*vec3(.55,.75,1.);",
    "    col=mix(refr,refl,.3+.7*fr)*mix(vec3(1.),ir,.65);",
    "    col+=ir*fr*.8;",
    "    col+=vec3(.55,.9,1.)*pow(fr,1.6)*.55;",
    "    col+=vec3(.25,.35,.75)*(1.-fr)*.22;",
    "    col+=pow(max(0.,dot(r,normalize(vec3(.55,.75,.45)))),60.)*1.4;",
    "  }",
    "  col=1.-exp(-col*1.35);",
    "  col=pow(col,vec3(.92));",
    "  float g=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233))+uTime)*43758.5453);",
    "  col+=(g-.5)*.025;",
    "  gl_FragColor=vec4(col,1.);",
    "}"
  ].join("\n");

  function shader(type, src) {
    var s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  }
  var vs = shader(gl.VERTEX_SHADER, VERT), fs = shader(gl.FRAGMENT_SHADER, FRAG);
  var prog = gl.createProgram();
  gl.attachShader(prog, vs); gl.attachShader(prog, fs);
  gl.linkProgram(prog);

  // Let the browser compile in the background where it can, so the page never freezes.
  var parallel = gl.getExtension("KHR_parallel_shader_compile");
  function whenCompiled() {
    if (parallel && !gl.getProgramParameter(prog, parallel.COMPLETION_STATUS_KHR)) { setTimeout(whenCompiled, 40); return; }
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.warn(gl.getShaderInfoLog(fs) || gl.getProgramInfoLog(prog));
      root.classList.add("no-gl");
      return;
    }
    setup();
  }
  setTimeout(whenCompiled, 0);

  function setup() {
  gl.useProgram(prog);

  var buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  var loc = gl.getAttribLocation(prog, "p");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  var U = {};
  ["uRes", "uTime", "uMouse", "uSpread", "uRipple", "uRipplePos", "uMode"].forEach(function (n) { U[n] = gl.getUniformLocation(prog, n); });

  var MOTION = root.classList.contains("motion");
  var COARSE = matchMedia("(pointer: coarse)").matches;
  var scale = COARSE ? 0.5 : Math.min(window.devicePixelRatio || 1, 1.5) * 0.62;
  var MIN_SCALE = 0.3;

  var mouse = { x: 0.35, y: 0.1, tx: 0.35, ty: 0.1 };
  var ripple = 0, ripplePos = [0, 0];
  var spread = 0, spreadT = 0, mode = 0, modeT = 0;
  var hero = document.querySelector(".hero"), contact = document.querySelector(".contact");
  var visible = true, running = false, t0 = performance.now(), last = 0;
  var slow = 0, fast = 0;

  function resize() {
    var w = Math.max(1, Math.round(innerWidth * scale)), h = Math.max(1, Math.round(innerHeight * scale));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); }
  }

  function toScene(cx, cy) {
    var m = Math.min(innerWidth, innerHeight);
    var k = innerWidth < innerHeight ? 1.25 : 1;
    return [((cx * 2 - innerWidth) / m) * k / 1.75 * 4.4 / 2, (-(cy * 2 - innerHeight) / m) * k / 1.75 * 4.4 / 1.15];
  }

  function setPointer(cx, cy) {
    var s = toScene(cx, cy);
    mouse.tx = Math.max(-1.6, Math.min(1.6, s[0]));
    mouse.ty = Math.max(-1.4, Math.min(1.4, s[1]));
  }
  window.addEventListener("pointermove", function (e) { setPointer(e.clientX, e.clientY); }, { passive: true });
  window.addEventListener("pointerdown", function (e) {
    if (!visible) return;
    if (e.target.closest && e.target.closest("a, button, input, summary, .glass")) return;
    setPointer(e.clientX, e.clientY);
    var s = toScene(e.clientX, e.clientY);
    ripplePos = [s[0], s[1]];
    ripple = 1;
    if (!MOTION) draw(performance.now());
  }, { passive: true });

  function measure() {
    var vh = innerHeight;
    var hr = hero ? hero.getBoundingClientRect() : null;
    var cr = contact ? contact.getBoundingClientRect() : null;
    var heroVis = hr && hr.bottom > 0;
    var contVis = cr && cr.top < vh && cr.bottom > 0;
    // hero: blobs pull apart as you scroll away; contact: they gather on the right
    if (contVis && !heroVis) {
      var cp = Math.max(0, Math.min(1, (vh - cr.top) / vh));
      spreadT = 1 - cp; modeT = innerWidth > 900 ? 1 : 0;
    } else if (hr) {
      spreadT = Math.max(0, Math.min(1, -hr.top / (hr.height * 0.9)));
      modeT = innerWidth > 900 ? 0.45 : 0;
    }
    var v = !!(heroVis || contVis);
    root.classList.toggle("gl-off", !v);
    canvas.style.opacity = heroVis ? String(1 - spreadT * 0.85) : (contVis ? String(Math.max(0.15, 1 - spreadT)) : "0");
    if (v !== visible) { visible = v; if (v && MOTION) start(); }
    if (!MOTION) draw(performance.now());
  }

  function draw(now) {
    var time = (now - t0) / 1000;
    var k = MOTION ? 0.08 : 1;
    mouse.x += (mouse.tx - mouse.x) * k;
    mouse.y += (mouse.ty - mouse.y) * k;
    spread += (spreadT - spread) * (MOTION ? 0.1 : 1);
    mode += (modeT - mode) * (MOTION ? 0.05 : 1);
    ripple *= MOTION ? 0.975 : 0;
    gl.uniform2f(U.uRes, canvas.width, canvas.height);
    gl.uniform1f(U.uTime, MOTION ? time : 4.0);
    gl.uniform2f(U.uMouse, mouse.x, mouse.y);
    gl.uniform1f(U.uSpread, spread);
    gl.uniform1f(U.uRipple, ripple);
    gl.uniform2f(U.uRipplePos, ripplePos[0], ripplePos[1]);
    gl.uniform1f(U.uMode, mode);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  function frame(now) {
    if (!visible || document.hidden) { running = false; return; }
    var dt = last ? now - last : 16;
    last = now;
    // adaptive resolution: drop it when frames are slow, raise it slowly when there's headroom
    if (dt > 26) { slow++; fast = 0; } else if (dt < 15) { fast++; slow = 0; }
    if (slow > 20 && scale > MIN_SCALE) { scale = Math.max(MIN_SCALE, scale * 0.85); slow = 0; resize(); }
    if (fast > 240 && scale < 0.9) { scale = Math.min(0.9, scale * 1.08); fast = 0; resize(); }
    draw(now);
    requestAnimationFrame(frame);
  }
  function start() {
    if (running) return;
    running = true; last = 0;
    requestAnimationFrame(frame);
  }

  resize();
  measure();
  window.addEventListener("resize", function () { resize(); measure(); });
  window.addEventListener("scroll", measure, { passive: true });
  document.addEventListener("visibilitychange", function () { if (!document.hidden && visible && MOTION) start(); });
  canvas.addEventListener("webglcontextlost", function (e) { e.preventDefault(); root.classList.add("no-gl"); running = false; visible = false; });

  if (MOTION) start(); else draw(performance.now());
  root.classList.add("gl-on");
  } // setup
})();
