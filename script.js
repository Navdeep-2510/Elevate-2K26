/*
  ELEVATE 2K26 HACKATHON - CINEMATIC TEMPORAL JAVASCRIPT
  Vel Tech High Tech Dr. RR Dr. SR Engineering College
*/

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Hero Particles & Motion System
  initHeroParticles();

  // 2. Initialize Single Temporal Readout (Countdown)
  initTemporalReadout();

  // 3. Initialize Interactive SVG Branching Map
  initSVGBranchingMap();

  // 4. Initialize Continuous Vertical Sacred Timeline Axis
  initVerticalTimeline();

  // 5. Initialize Minimal FAQ Accordion
  initMinimalFAQ();

  // 6. Initialize Registration Modal
  initRegistrationModal();

  // 7. Initialize Subtle Temporal Cursor
  initTemporalCursor();

  // 8. Initialize Emerald & Gold Splash Cursor
  initSplashCursor();

  // 9. Initialize Translucent Navbar
  initNavbar();

  // 10. Initialize Hero Click Ripple Waves
  initHeroClickRipple();
});

/* ==========================================================================
   1. HERO PARTICLES & SWEEPING TIMELINE RIBBON WAVE CANVAS
   ========================================================================== */
function initHeroParticles() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width, height;
  function resize() {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  // Floating ambient embers
  const particles = [];
  const PARTICLE_COUNT = 45;
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 2.5 + 1.2,
      vx: (Math.random() - 0.5) * 0.4,
      vy: -Math.random() * 0.6 - 0.2, // Rises slowly upward
      alpha: Math.random() * 0.6 + 0.2,
      isGold: Math.random() > 0.6
    });
  }

  let frame = 0;

  function renderHeroCanvas() {
    ctx.clearRect(0, 0, width, height);
    frame += 0.015;

    // 1. Draw Sweeping Translucent Emerald Timeline Waves (behind ELEVATE title as in yesterday screenshot)
    const waveCount = 3;
    for (let w = 0; w < waveCount; w++) {
      ctx.save();
      ctx.beginPath();
      const waveY = height * (0.35 + w * 0.2);
      const amp = 45 + w * 15;
      const freq = 0.003 - w * 0.0005;

      ctx.moveTo(0, waveY);
      for (let x = 0; x <= width; x += 15) {
        const y = waveY + Math.sin(x * freq + frame + w * 1.5) * amp;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(width, height);
      ctx.lineTo(0, height);
      ctx.closePath();

      const waveGrad = ctx.createLinearGradient(0, waveY - amp, width, waveY + amp);
      if (w === 0) {
        waveGrad.addColorStop(0,   'rgba(0, 255, 135, 0.18)');
        waveGrad.addColorStop(0.5, 'rgba(11, 102, 56, 0.12)');
        waveGrad.addColorStop(1,   'transparent');
      } else if (w === 1) {
        waveGrad.addColorStop(0,   'rgba(142, 107, 50, 0.14)');
        waveGrad.addColorStop(0.5, 'rgba(6, 59, 38, 0.10)');
        waveGrad.addColorStop(1,   'transparent');
      } else {
        waveGrad.addColorStop(0,   'rgba(0, 255, 135, 0.10)');
        waveGrad.addColorStop(0.6, 'rgba(3, 30, 18, 0.08)');
        waveGrad.addColorStop(1,   'transparent');
      }

      ctx.fillStyle = waveGrad;
      ctx.fill();

      // Stroke along top of wave curve
      ctx.beginPath();
      ctx.moveTo(0, waveY);
      for (let x = 0; x <= width; x += 15) {
        const y = waveY + Math.sin(x * freq + frame + w * 1.5) * amp;
        ctx.lineTo(x, y);
      }
      ctx.strokeStyle = w === 1 ? 'rgba(212, 175, 99, 0.35)' : 'rgba(0, 255, 135, 0.4)';
      ctx.lineWidth = 1.8;
      ctx.stroke();
      ctx.restore();
    }

    // 2. Render Floating Embers
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.y < -10) {
        p.y = height + 10;
        p.x = Math.random() * width;
      }
      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;

      ctx.save();
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = p.isGold ? `rgba(212, 175, 99, ${p.alpha})` : `rgba(0, 255, 135, ${p.alpha})`;
      ctx.shadowBlur = 8;
      ctx.shadowColor = p.isGold ? '#D4AF63' : '#00FF87';
      ctx.fill();
      ctx.restore();
    }

    requestAnimationFrame(renderHeroCanvas);
  }

  renderHeroCanvas();
}

/* ==========================================================================
   2. ELEVATE REAL WEBGL 2D FLUID SIMULATION CURSOR (LOKI EMERALD & GOLD)
   ========================================================================== */
function initSplashCursor() {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return; // Respect reduced motion
  }

  let canvas = document.getElementById('splash-cursor');
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.id = 'splash-cursor';
    canvas.style.cssText = 'position:fixed;top:0;left:0;width:100vw;height:100vh;pointer-events:none;z-index:15;user-select:none;-webkit-user-select:none;';
    document.body.appendChild(canvas);
  }

  const isCoarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;

  let config = {
    SIM_RESOLUTION: isCoarse ? 64 : 128,
    DYE_RESOLUTION: isCoarse ? 512 : 1024,
    DENSITY_DISSIPATION: 4.2,
    VELOCITY_DISSIPATION: 2.5,
    PRESSURE: 0.1,
    PRESSURE_ITERATIONS: isCoarse ? 10 : 20,
    CURL: 3.5,
    SPLAT_RADIUS: 0.13,
    SPLAT_FORCE: 3600,
    SHADING: true,
    TRANSPARENT: true
  };

  let pointers = [{
    id: -1,
    texcoordX: 0,
    texcoordY: 0,
    prevTexcoordX: 0,
    prevTexcoordY: 0,
    deltaX: 0,
    deltaY: 0,
    down: false,
    moved: false,
    color: { r: 0.03, g: 0.38, b: 0.18 }
  }];

  let gl = null;
  let ext = null;

  try {
    const params = { alpha: true, depth: false, stencil: false, antialias: false, preserveDrawingBuffer: false };
    gl = canvas.getContext('webgl2', params) || canvas.getContext('webgl', params) || canvas.getContext('experimental-webgl', params);
    if (!gl) return;

    const isWebGL2 = 'drawBuffers' in gl || (typeof WebGL2RenderingContext !== 'undefined' && gl instanceof WebGL2RenderingContext);
    let halfFloat = isWebGL2 ? null : gl.getExtension('OES_texture_half_float');
    let supportLinearFiltering = isWebGL2 ? !!gl.getExtension('OES_texture_float_linear') : !!gl.getExtension('OES_texture_half_float_linear');

    if (isWebGL2) gl.getExtension('EXT_color_buffer_float');

    const halfFloatTexType = isWebGL2 ? gl.HALF_FLOAT : (halfFloat && halfFloat.HALF_FLOAT_OES) || gl.UNSIGNED_BYTE;

    function getSupportedFormat(internalFormat, format, type) {
      if (!supportRenderTextureFormat(internalFormat, format, type)) {
        if ('drawBuffers' in gl) {
          switch (internalFormat) {
            case gl.R16F: return getSupportedFormat(gl.RG16F, gl.RG, type);
            case gl.RG16F: return getSupportedFormat(gl.RGBA16F, gl.RGBA, type);
            default: return null;
          }
        }
        return null;
      }
      return { internalFormat, format };
    }

    function supportRenderTextureFormat(internalFormat, format, type) {
      const texture = gl.createTexture();
      if (!texture) return false;
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, internalFormat, 4, 4, 0, format, type, null);

      const fbo = gl.createFramebuffer();
      if (!fbo) return false;
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
      const status = gl.checkFramebufferStatus(gl.FRAMEBUFFER);
      return status === gl.FRAMEBUFFER_COMPLETE;
    }

    let formatRGBA, formatRG, formatR;
    if (isWebGL2) {
      formatRGBA = getSupportedFormat(gl.RGBA16F, gl.RGBA, halfFloatTexType) || getSupportedFormat(gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE);
      formatRG   = getSupportedFormat(gl.RG16F, gl.RG, halfFloatTexType) || getSupportedFormat(gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE);
      formatR    = getSupportedFormat(gl.R16F, gl.RED, halfFloatTexType) || getSupportedFormat(gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE);
    } else {
      formatRGBA = getSupportedFormat(gl.RGBA, gl.RGBA, halfFloatTexType);
      formatRG   = getSupportedFormat(gl.RGBA, gl.RGBA, halfFloatTexType);
      formatR    = getSupportedFormat(gl.RGBA, gl.RGBA, halfFloatTexType);
    }

    ext = { formatRGBA, formatRG, formatR, halfFloatTexType, supportLinearFiltering };
  } catch (e) {
    console.warn('WebGL fluid simulation fallback:', e);
    return;
  }

  if (!gl || !ext || !ext.formatRGBA) return;

  function compileShader(type, source, keywords = null) {
    let shaderSource = source;
    if (keywords) {
      let kwStr = '';
      for (let i = 0; i < keywords.length; i++) kwStr += `#define ${keywords[i]}\n`;
      shaderSource = kwStr + source;
    }
    const shader = gl.createShader(type);
    gl.shaderSource(shader, shaderSource);
    gl.compileShader(shader);
    return shader;
  }

  function createProgram(vertexShader, fragmentShader) {
    const program = gl.createProgram();
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);
    return program;
  }

  function getUniforms(program) {
    let uniforms = {};
    const uniformCount = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < uniformCount; i++) {
      const uniformInfo = gl.getActiveUniform(program, i);
      if (uniformInfo) uniforms[uniformInfo.name] = gl.getUniformLocation(program, uniformInfo.name);
    }
    return uniforms;
  }

  class Program {
    constructor(vertexShader, fragmentShader) {
      this.program = createProgram(vertexShader, fragmentShader);
      this.uniforms = this.program ? getUniforms(this.program) : {};
    }
    bind() { if (this.program) gl.useProgram(this.program); }
  }

  class Material {
    constructor(vertexShader, fragmentShaderSource) {
      this.vertexShader = vertexShader;
      this.fragmentShaderSource = fragmentShaderSource;
      this.programs = {};
      this.activeProgram = null;
      this.uniforms = {};
    }
    setKeywords(keywords) {
      let hash = 0;
      for (let i = 0; i < keywords.length; i++) hash += keywords[i].charCodeAt(0);
      let program = this.programs[hash];
      if (!program) {
        const fragmentShader = compileShader(gl.FRAGMENT_SHADER, this.fragmentShaderSource, keywords);
        program = createProgram(this.vertexShader, fragmentShader);
        this.programs[hash] = program;
      }
      if (program !== this.activeProgram) {
        this.uniforms = getUniforms(program);
        this.activeProgram = program;
      }
    }
    bind() { if (this.activeProgram) gl.useProgram(this.activeProgram); }
  }

  const baseVertexShader = compileShader(gl.VERTEX_SHADER, `
    precision highp float;
    attribute vec2 aPosition;
    varying vec2 vUv, vL, vR, vT, vB;
    uniform vec2 texelSize;
    void main () {
      vUv = aPosition * 0.5 + 0.5;
      vL = vUv - vec2(texelSize.x, 0.0);
      vR = vUv + vec2(texelSize.x, 0.0);
      vT = vUv + vec2(0.0, texelSize.y);
      vB = vUv - vec2(0.0, texelSize.y);
      gl_Position = vec4(aPosition, 0.0, 1.0);
    }
  `);

  const copyShader = compileShader(gl.FRAGMENT_SHADER, `
    precision mediump float;
    precision mediump sampler2D;
    varying highp vec2 vUv;
    uniform sampler2D uTexture;
    void main () { gl_FragColor = texture2D(uTexture, vUv); }
  `);

  const clearShader = compileShader(gl.FRAGMENT_SHADER, `
    precision mediump float;
    precision mediump sampler2D;
    varying highp vec2 vUv;
    uniform sampler2D uTexture;
    uniform float value;
    void main () { gl_FragColor = value * texture2D(uTexture, vUv); }
  `);

  const displayShaderSource = `
    precision highp float;
    precision highp sampler2D;
    varying vec2 vUv, vL, vR, vT, vB;
    uniform sampler2D uTexture;
    uniform vec2 texelSize;

    void main () {
      vec3 c = texture2D(uTexture, vUv).rgb;
      #ifdef SHADING
        vec3 lc = texture2D(uTexture, vL).rgb;
        vec3 rc = texture2D(uTexture, vR).rgb;
        vec3 tc = texture2D(uTexture, vT).rgb;
        vec3 bc = texture2D(uTexture, vB).rgb;

        float dx = length(rc) - length(lc);
        float dy = length(tc) - length(bc);

        vec3 n = normalize(vec3(dx, dy, length(texelSize)));
        vec3 l = vec3(0.0, 0.0, 1.0);

        float diffuse = clamp(dot(n, l) + 0.7, 0.7, 1.0);
        c *= diffuse;
      #endif

      float a = max(c.r, max(c.g, c.b));
      gl_FragColor = vec4(c, a * 0.85); // Translucent fluid blending with dark background
    }
  `;

  const splatShader = compileShader(gl.FRAGMENT_SHADER, `
    precision highp float;
    precision highp sampler2D;
    varying vec2 vUv;
    uniform sampler2D uTarget;
    uniform float aspectRatio;
    uniform vec3 color;
    uniform vec2 point;
    uniform float radius;

    void main () {
      vec2 p = vUv - point.xy;
      p.x *= aspectRatio;
      vec3 splat = exp(-dot(p, p) / radius) * color;
      vec3 base = texture2D(uTarget, vUv).xyz;
      gl_FragColor = vec4(base + splat, 1.0);
    }
  `);

  const advectionShader = compileShader(gl.FRAGMENT_SHADER, `
    precision highp float;
    precision highp sampler2D;
    varying vec2 vUv;
    uniform sampler2D uVelocity, uSource;
    uniform vec2 texelSize, dyeTexelSize;
    uniform float dt, dissipation;

    void main () {
      vec2 coord = vUv - dt * texture2D(uVelocity, vUv).xy * texelSize;
      vec4 result = texture2D(uSource, coord);
      float decay = 1.0 + dissipation * dt;
      gl_FragColor = result / decay;
    }
  `);

  const divergenceShader = compileShader(gl.FRAGMENT_SHADER, `
    precision mediump float;
    precision mediump sampler2D;
    varying highp vec2 vUv, vL, vR, vT, vB;
    uniform sampler2D uVelocity;

    void main () {
      float L = texture2D(uVelocity, vL).x;
      float R = texture2D(uVelocity, vR).x;
      float T = texture2D(uVelocity, vT).y;
      float B = texture2D(uVelocity, vB).y;

      vec2 C = texture2D(uVelocity, vUv).xy;
      if (vL.x < 0.0) { L = -C.x; }
      if (vR.x > 1.0) { R = -C.x; }
      if (vT.y > 1.0) { T = -C.y; }
      if (vB.y < 0.0) { B = -C.y; }

      float div = 0.5 * (R - L + T - B);
      gl_FragColor = vec4(div, 0.0, 0.0, 1.0);
    }
  `);

  const curlShader = compileShader(gl.FRAGMENT_SHADER, `
    precision mediump float;
    precision mediump sampler2D;
    varying highp vec2 vUv, vL, vR, vT, vB;
    uniform sampler2D uVelocity;

    void main () {
      float L = texture2D(uVelocity, vL).y;
      float R = texture2D(uVelocity, vR).y;
      float T = texture2D(uVelocity, vT).x;
      float B = texture2D(uVelocity, vB).x;
      float vorticity = R - L - T + B;
      gl_FragColor = vec4(0.5 * vorticity, 0.0, 0.0, 1.0);
    }
  `);

  const vorticityShader = compileShader(gl.FRAGMENT_SHADER, `
    precision highp float;
    precision highp sampler2D;
    varying vec2 vUv, vL, vR, vT, vB;
    uniform sampler2D uVelocity, uCurl;
    uniform float curl, dt;

    void main () {
      float L = texture2D(uCurl, vL).x;
      float R = texture2D(uCurl, vR).x;
      float T = texture2D(uCurl, vT).x;
      float B = texture2D(uCurl, vB).x;
      float C = texture2D(uCurl, vUv).x;

      vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
      force /= length(force) + 0.0001;
      force *= curl * C;
      force.y *= -1.0;

      vec2 velocity = texture2D(uVelocity, vUv).xy;
      velocity += force * dt;
      velocity = min(max(velocity, -1000.0), 1000.0);
      gl_FragColor = vec4(velocity, 0.0, 1.0);
    }
  `);

  const pressureShader = compileShader(gl.FRAGMENT_SHADER, `
    precision mediump float;
    precision mediump sampler2D;
    varying highp vec2 vUv, vL, vR, vT, vB;
    uniform sampler2D uPressure, uDivergence;

    void main () {
      float L = texture2D(uPressure, vL).x;
      float R = texture2D(uPressure, vR).x;
      float T = texture2D(uPressure, vT).x;
      float B = texture2D(uPressure, vB).x;
      float divergence = texture2D(uDivergence, vUv).x;
      float pressure = (L + R + B + T - divergence) * 0.25;
      gl_FragColor = vec4(pressure, 0.0, 0.0, 1.0);
    }
  `);

  const gradientSubtractShader = compileShader(gl.FRAGMENT_SHADER, `
    precision mediump float;
    precision mediump sampler2D;
    varying highp vec2 vUv, vL, vR, vT, vB;
    uniform sampler2D uPressure, uVelocity;

    void main () {
      float L = texture2D(uPressure, vL).x;
      float R = texture2D(uPressure, vR).x;
      float T = texture2D(uPressure, vT).x;
      float B = texture2D(uPressure, vB).x;
      vec2 velocity = texture2D(uVelocity, vUv).xy;
      velocity.xy -= vec2(R - L, T - B);
      gl_FragColor = vec4(velocity, 0.0, 1.0);
    }
  `);

  const blit = (() => {
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, -1, 1, 1, 1, 1, -1]), gl.STATIC_DRAW);
    const elemBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, elemBuffer);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array([0, 1, 2, 0, 2, 3]), gl.STATIC_DRAW);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.enableVertexAttribArray(0);

    return (target, doClear = false) => {
      if (!gl) return;
      if (!target) {
        gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      } else {
        gl.viewport(0, 0, target.width, target.height);
        gl.bindFramebuffer(gl.FRAMEBUFFER, target.fbo);
      }
      if (doClear) {
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
      }
      gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
    };
  })();

  let dye, velocity, divergence, curl, pressure;

  const copyProgram = new Program(baseVertexShader, copyShader);
  const clearProgram = new Program(baseVertexShader, clearShader);
  const splatProgram = new Program(baseVertexShader, splatShader);
  const advectionProgram = new Program(baseVertexShader, advectionShader);
  const divergenceProgram = new Program(baseVertexShader, divergenceShader);
  const curlProgram = new Program(baseVertexShader, curlShader);
  const vorticityProgram = new Program(baseVertexShader, vorticityShader);
  const pressureProgram = new Program(baseVertexShader, pressureShader);
  const gradienSubtractProgram = new Program(baseVertexShader, gradientSubtractShader);
  const displayMaterial = new Material(baseVertexShader, displayShaderSource);

  function createFBO(w, h, internalFormat, format, type, param) {
    gl.activeTexture(gl.TEXTURE0);
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, param);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, param);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, internalFormat, w, h, 0, format, type, null);
    const fbo = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
    gl.viewport(0, 0, w, h);
    gl.clear(gl.COLOR_BUFFER_BIT);

    return { texture, fbo, width: w, height: h, texelSizeX: 1 / w, texelSizeY: 1 / h, attach(id) { gl.activeTexture(gl.TEXTURE0 + id); gl.bindTexture(gl.TEXTURE_2D, texture); return id; } };
  }

  function createDoubleFBO(w, h, internalFormat, format, type, param) {
    let fbo1 = createFBO(w, h, internalFormat, format, type, param);
    let fbo2 = createFBO(w, h, internalFormat, format, type, param);
    return { width: w, height: h, texelSizeX: fbo1.texelSizeX, texelSizeY: fbo1.texelSizeY, read: fbo1, write: fbo2, swap() { let tmp = this.read; this.read = this.write; this.write = tmp; } };
  }

  function getResolution(resolution) {
    let w = gl.drawingBufferWidth, h = gl.drawingBufferHeight;
    let aspect = w / h;
    if (aspect < 1) aspect = 1 / aspect;
    let min = Math.round(resolution), max = Math.round(resolution * aspect);
    return w > h ? { width: max, height: min } : { width: min, height: max };
  }

  function initFramebuffers() {
    const simRes = getResolution(config.SIM_RESOLUTION);
    const dyeRes = getResolution(config.DYE_RESOLUTION);
    const texType = ext.halfFloatTexType, rgba = ext.formatRGBA, rg = ext.formatRG, r = ext.formatR;
    const filtering = ext.supportLinearFiltering ? gl.LINEAR : gl.NEAREST;
    gl.disable(gl.BLEND);

    dye = createDoubleFBO(dyeRes.width, dyeRes.height, rgba.internalFormat, rgba.format, texType, filtering);
    velocity = createDoubleFBO(simRes.width, simRes.height, rg.internalFormat, rg.format, texType, filtering);
    divergence = createFBO(simRes.width, simRes.height, r.internalFormat, r.format, texType, gl.NEAREST);
    curl = createFBO(simRes.width, simRes.height, r.internalFormat, r.format, texType, gl.NEAREST);
    pressure = createDoubleFBO(simRes.width, simRes.height, r.internalFormat, r.format, texType, gl.NEAREST);
  }

  displayMaterial.setKeywords(config.SHADING ? ['SHADING'] : []);
  initFramebuffers();

  let lastTime = Date.now();

  function updateFrame() {
    const now = Date.now();
    let dt = Math.min((now - lastTime) / 1000, 0.016666);
    lastTime = now;

    if (resizeCanvas()) initFramebuffers();
    applyInputs();
    step(dt);
    render();
    requestAnimationFrame(updateFrame);
  }

  function resizeCanvas() {
    const width = Math.floor(canvas.clientWidth * (window.devicePixelRatio || 1));
    const height = Math.floor(canvas.clientHeight * (window.devicePixelRatio || 1));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      return true;
    }
    return false;
  }

  // ELEVATE CUSTOM LOKI COLOR GENERATOR (Dark Emerald Green to Metallic Gold)
  let colorIndex = 0;
  function generateLokiFluidColor() {
    colorIndex = (colorIndex + 1) % 4;
    switch (colorIndex) {
      case 0: return { r: 0.03, g: 0.38, b: 0.18 }; // Shiny dark emerald green
      case 1: return { r: 0.02, g: 0.28, b: 0.14 }; // Loki deep forest green
      case 2: return { r: 0.55, g: 0.42, b: 0.14 }; // Metallic gold accent
      case 3: return { r: 0.04, g: 0.32, b: 0.16 }; // Deep shiny emerald
    }
  }

  function applyInputs() {
    for (const p of pointers) {
      if (p.moved) {
        p.moved = false;
        splatPointer(p);
      }
    }
  }

  function step(dt) {
    gl.disable(gl.BLEND);

    curlProgram.bind();
    gl.uniform2f(curlProgram.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
    gl.uniform1i(curlProgram.uniforms.uVelocity, velocity.read.attach(0));
    blit(curl);

    vorticityProgram.bind();
    gl.uniform2f(vorticityProgram.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
    gl.uniform1i(vorticityProgram.uniforms.uVelocity, velocity.read.attach(0));
    gl.uniform1i(vorticityProgram.uniforms.uCurl, curl.attach(1));
    gl.uniform1f(vorticityProgram.uniforms.curl, config.CURL);
    gl.uniform1f(vorticityProgram.uniforms.dt, dt);
    blit(velocity.write);
    velocity.swap();

    divergenceProgram.bind();
    gl.uniform2f(divergenceProgram.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
    gl.uniform1i(divergenceProgram.uniforms.uVelocity, velocity.read.attach(0));
    blit(divergence);

    clearProgram.bind();
    gl.uniform1i(clearProgram.uniforms.uTexture, pressure.read.attach(0));
    gl.uniform1f(clearProgram.uniforms.value, config.PRESSURE);
    blit(pressure.write);
    pressure.swap();

    pressureProgram.bind();
    gl.uniform2f(pressureProgram.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
    gl.uniform1i(pressureProgram.uniforms.uDivergence, divergence.attach(0));
    for (let i = 0; i < config.PRESSURE_ITERATIONS; i++) {
      gl.uniform1i(pressureProgram.uniforms.uPressure, pressure.read.attach(1));
      blit(pressure.write);
      pressure.swap();
    }

    gradienSubtractProgram.bind();
    gl.uniform2f(gradienSubtractProgram.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
    gl.uniform1i(gradienSubtractProgram.uniforms.uPressure, pressure.read.attach(0));
    gl.uniform1i(gradienSubtractProgram.uniforms.uVelocity, velocity.read.attach(1));
    blit(velocity.write);
    velocity.swap();

    advectionProgram.bind();
    gl.uniform2f(advectionProgram.uniforms.texelSize, velocity.texelSizeX, velocity.texelSizeY);
    const velocityId = velocity.read.attach(0);
    gl.uniform1i(advectionProgram.uniforms.uVelocity, velocityId);
    gl.uniform1i(advectionProgram.uniforms.uSource, velocityId);
    gl.uniform1f(advectionProgram.uniforms.dt, dt);
    gl.uniform1f(advectionProgram.uniforms.dissipation, config.VELOCITY_DISSIPATION);
    blit(velocity.write);
    velocity.swap();

    gl.uniform1i(advectionProgram.uniforms.uVelocity, velocity.read.attach(0));
    gl.uniform1i(advectionProgram.uniforms.uSource, dye.read.attach(1));
    gl.uniform1f(advectionProgram.uniforms.dissipation, config.DENSITY_DISSIPATION);
    blit(dye.write);
    dye.swap();
  }

  function render() {
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.enable(gl.BLEND);
    displayMaterial.bind();
    if (config.SHADING && displayMaterial.uniforms.texelSize) {
      gl.uniform2f(displayMaterial.uniforms.texelSize, 1 / gl.drawingBufferWidth, 1 / gl.drawingBufferHeight);
    }
    gl.uniform1i(displayMaterial.uniforms.uTexture, dye.read.attach(0));
    blit(null, false);
  }

  function splatPointer(pointer) {
    const force = pointer.force || config.SPLAT_FORCE;
    const dx = pointer.deltaX * force;
    const dy = pointer.deltaY * force;
    splat(pointer.texcoordX, pointer.texcoordY, dx, dy, pointer.color);
  }

  function splat(x, y, dx, dy, color) {
    splatProgram.bind();
    gl.uniform1i(splatProgram.uniforms.uTarget, velocity.read.attach(0));
    gl.uniform1f(splatProgram.uniforms.aspectRatio, canvas.width / canvas.height);
    gl.uniform2f(splatProgram.uniforms.point, x, y);
    gl.uniform3f(splatProgram.uniforms.color, dx, dy, 0);
    gl.uniform1f(splatProgram.uniforms.radius, (config.SPLAT_RADIUS / 100) * (canvas.width > canvas.height ? canvas.width / canvas.height : 1));
    blit(velocity.write);
    velocity.swap();

    gl.uniform1i(splatProgram.uniforms.uTarget, dye.read.attach(0));
    gl.uniform3f(splatProgram.uniforms.color, color.r, color.g, color.b);
    blit(dye.write);
    dye.swap();
  }

  function updatePointerMoveData(pointer, posX, posY) {
    pointer.prevTexcoordX = pointer.texcoordX;
    pointer.prevTexcoordY = pointer.texcoordY;
    pointer.texcoordX = posX / canvas.width;
    pointer.texcoordY = 1 - posY / canvas.height;

    let aspect = canvas.width / canvas.height;
    pointer.deltaX = (pointer.texcoordX - pointer.prevTexcoordX) * (aspect < 1 ? aspect : 1);
    pointer.deltaY = (pointer.texcoordY - pointer.prevTexcoordY) / (aspect > 1 ? aspect : 1);

    const speed = Math.sqrt(pointer.deltaX * pointer.deltaX + pointer.deltaY * pointer.deltaY);
    // Smooth responsive threshold (speed > 0.0006)
    pointer.moved = speed > 0.0006;
    if (pointer.moved) {
      pointer.force = Math.min(3600, Math.max(600, speed * 280000));
      pointer.color = generateLokiFluidColor();
    }
  }

  window.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    const posX = (e.clientX - rect.left) * (window.devicePixelRatio || 1);
    const posY = (e.clientY - rect.top) * (window.devicePixelRatio || 1);
    updatePointerMoveData(pointers[0], posX, posY);
  }, { passive: true });

  window.addEventListener('touchmove', (e) => {
    if (e.targetTouches.length > 0) {
      const touch = e.targetTouches[0];
      const rect = canvas.getBoundingClientRect();
      const posX = (touch.clientX - rect.left) * (window.devicePixelRatio || 1);
      const posY = (touch.clientY - rect.top) * (window.devicePixelRatio || 1);
      updatePointerMoveData(pointers[0], posX, posY);
    }
  }, { passive: true });

  updateFrame();
}

/* ==========================================================================
   1. SUBTLE TEMPORAL CURSOR
   ========================================================================== */
function initTemporalCursor() {
  const point = document.getElementById('loki-cursor-point');
  const aura = document.getElementById('loki-cursor-aura');

  if (!point || !aura) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let auraX = mouseX;
  let auraY = mouseY;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    point.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
  }, { passive: true });

  function renderAura() {
    auraX += (mouseX - auraX) * 0.08;
    auraY += (mouseY - auraY) * 0.08;
    aura.style.transform = `translate(${auraX}px, ${auraY}px) translate(-50%, -50%)`;
    requestAnimationFrame(renderAura);
  }
  renderAura();

  document.querySelectorAll('a, button, .domain-tree-node, .faq-minimal-header').forEach(el => {
    el.addEventListener('mouseenter', () => {
      point.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%) scale(2.2)`;
      point.style.backgroundColor = '#D4AF63';
    });
    el.addEventListener('mouseleave', () => {
      point.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%) scale(1)`;
      point.style.backgroundColor = '#00FF87';
    });
  });
}

/* ==========================================================================
   2. SINGLE TEMPORAL READOUT (T−042D : 12H : 32M : 08S)
   ========================================================================== */
function initTemporalReadout() {
  const readoutEl = document.getElementById('temporal-single-readout');
  if (!readoutEl) return;

  const targetDate = new Date('October 16, 2026 09:00:00').getTime();

  function updateReadout() {
    const now = new Date().getTime();
    const dist = targetDate - now;

    if (dist < 0) {
      readoutEl.innerText = '000 DAYS : 00 HRS : 00 MINS : 00 SECS';
      return;
    }

    const d = Math.floor(dist / (1000 * 60 * 60 * 24));
    const h = Math.floor((dist % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((dist % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((dist % (1000 * 60)) / 1000);

    const pad = (num, len = 2) => String(num).padStart(len, '0');
    readoutEl.innerText = `${pad(d, 3)} DAYS : ${pad(h)} HRS : ${pad(m)} MINS : ${pad(s)} SECS`;
  }

  updateReadout();
  setInterval(updateReadout, 1000);
}

/* ==========================================================================
   3. INTERACTIVE SVG BRANCHING MAP
   ========================================================================== */
function initSVGBranchingMap() {
  const nodes = document.querySelectorAll('.domain-tree-node');
  const panelTitle = document.getElementById('branch-detail-title');
  const panelTag = document.getElementById('branch-detail-tag');
  const panelDesc = document.getElementById('branch-detail-desc');
  const panelKeywords = document.getElementById('branch-detail-keywords');

  const domainData = {
    'fintech': {
      title: 'FINTECH',
      tag: 'BRANCH 01 // FINANCE REIMAGINED',
      desc: 'AI algorithmic trading, smart fraud prevention systems, automated risk scoring, decentralized Web3 payments, and next-gen neobanking models.',
      keywords: ['FRAUD DETECTION', 'DEFI AI', 'ALGO TRADING', 'RISK SCORING']
    },
    'healthcare': {
      title: 'HEALTHCARE',
      tag: 'BRANCH 02 // SMART HEALTH, BETTER LIVES',
      desc: 'Predictive disease diagnostics, AI medical imaging synthesis, wearable biosensor telemetry analysis, and remote patient monitoring systems.',
      keywords: ['MEDICAL AI', 'TELEMETRY', 'DIAGNOSTICS', 'BIOSENSORS']
    },
    'sdg': {
      title: 'SDG',
      tag: 'BRANCH 03 // SUSTAINABLE IDEAS, STRONGER FUTURE',
      desc: 'UN Sustainable Development Goals, smart carbon footprint calculators, renewable energy optimization, and eco-friendly waste management AI.',
      keywords: ['GREEN TECH', 'CARBON INTELLIGENCE', 'RENEWABLES', 'WASTE AI']
    },
    'edtech': {
      title: 'EDTECH',
      tag: 'BRANCH 04 // LEARNING WITHOUT LIMITS',
      desc: 'Adaptive AI learning platforms, personalized tutoring agents, gamified knowledge graphs, and inclusive education tools for neurodivergent learners.',
      keywords: ['AI TUTORS', 'ADAPTIVE ED', 'KNOWLEDGE GRAPHS', 'INCLUSION']
    },
    'open': {
      title: 'OPEN INNOVATION',
      tag: 'BRANCH 05 // COLLABORATE. CREATE. IMPACT.',
      desc: 'Wildcard category! Have an audacious idea combining AI/ML, Cyber Security, Robotics, AR/VR, or Cloud Computing that doesn\'t fit standard tracks? Build it here!',
      keywords: ['WILDCARD AI', 'ROBOTICS', 'CYBER SECURITY', 'AR / VR']
    }
  };

  nodes.forEach(node => {
    node.addEventListener('mouseenter', () => activateDomainBranch(node.dataset.domain));
    node.addEventListener('click', () => activateDomainBranch(node.dataset.domain));
  });

  function activateDomainBranch(domainKey) {
    const data = domainData[domainKey];
    if (!data) return;

    // Highlight SVG paths
    document.querySelectorAll('.domain-tree-path').forEach(p => p.classList.remove('active-path'));
    const targetPath = document.getElementById(`path-${domainKey}`);
    if (targetPath) targetPath.classList.add('active-path');

    // Highlight Node
    nodes.forEach(n => n.classList.remove('active-node'));
    const targetNode = document.querySelector(`.domain-tree-node[data-domain="${domainKey}"]`);
    if (targetNode) targetNode.classList.add('active-node');

    // Update Editorial Side Panel
    if (panelTitle) panelTitle.innerText = data.title;
    if (panelTag) panelTag.innerText = data.tag;
    if (panelDesc) panelDesc.innerText = data.desc;

    if (panelKeywords) {
      panelKeywords.innerHTML = data.keywords
        .map(kw => `<span class="px-2.5 py-1 rounded bg-[#063B26] border border-[#00FF87]/30 text-[10px] font-mono text-[#00FF87]">${kw}</span>`)
        .join('');
    }
  }
}

/* ==========================================================================
   4. TWISTED 24-STRAND BRAIDED TRUNK TIMELINE AXIS & SCROLL PROGRESS
   ========================================================================== */
function initVerticalTimeline() {
  const container = document.querySelector('.timeline-axis-container');
  const stageNodes = document.querySelectorAll('.timeline-event-block');
  const svg = document.getElementById('timeline-braided-trunk-svg');

  if (!container || stageNodes.length === 0 || !svg) return;

  // Generate 24 interwoven helical strands (never converging to 0px pinch points)
  const strandsData = [];
  const NUM_STRANDS = 24;
  const HEIGHT = 1000;
  const STEP = 20;

  // Clear SVG and re-add defs (dark shiny emerald to golden gradient)
  svg.innerHTML = `
    <defs>
      <linearGradient id="threadEmeraldGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0E7A44" stop-opacity="0.95"/>
        <stop offset="50%" stop-color="#064E2E" stop-opacity="0.85"/>
        <stop offset="100%" stop-color="#D4AF63" stop-opacity="0.9"/>
      </linearGradient>
    </defs>
  `;

  const deadGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  deadGroup.setAttribute('class', 'braided-dead-group');
  svg.appendChild(deadGroup);

  const lifeGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  lifeGroup.setAttribute('class', 'braided-life-group');
  svg.appendChild(lifeGroup);

  // Palette of deep, moody dark emerald green shades + 1 prominent golden thread strand
  const emeraldShades = ['#0A5C33', '#084E29', '#096B39', '#063B23', '#0B6033', '#0D7040'];

  for (let i = 0; i < NUM_STRANDS; i++) {
    const phase = (i / NUM_STRANDS) * Math.PI * 2;
    const radius = 2 + (i % 5) * 1.8; // Sleek braided trunk core (3px to 10px)
    const wavelength = 140 + (i % 4) * 30; // 140, 170, 200, 230

    let pathD = '';
    for (let y = 0; y <= HEIGHT; y += STEP) {
      const x = 500 + radius * Math.sin((y / wavelength) * Math.PI * 2 + phase);
      if (y === 0) {
        pathD += `M ${x.toFixed(1)} ${y}`;
      } else {
        pathD += ` L ${x.toFixed(1)} ${y}`;
      }
    }

    // Dead strand (dark dry wood / copper wire)
    const deadPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    deadPath.setAttribute('d', pathD);
    deadPath.setAttribute('stroke', (i % 4 === 0) ? '#3B2211' : (i % 3 === 0 ? '#2E1B0E' : '#22140A'));
    deadPath.setAttribute('stroke-width', (1.0 + (i % 3) * 0.3).toFixed(1));
    deadPath.setAttribute('fill', 'none');
    deadPath.setAttribute('stroke-linecap', 'round');
    deadGroup.appendChild(deadPath);

    // Living strand (dark shiny emerald green + 1 golden thread strand)
    const lifePath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    lifePath.setAttribute('d', pathD);

    const isGoldStrand = (i === 7 || i === 18);
    const strokeColor = isGoldStrand ? '#D4AF63' : emeraldShades[i % emeraldShades.length];

    lifePath.setAttribute('stroke', strokeColor);
    lifePath.setAttribute('stroke-width', isGoldStrand ? '2.0' : (1.2 + (i % 3) * 0.4).toFixed(1));
    lifePath.setAttribute('fill', 'none');
    lifePath.setAttribute('stroke-linecap', 'round');

    if (isGoldStrand) {
      lifePath.setAttribute('filter', 'drop-shadow(0 0 5px rgba(212, 175, 99, 0.9))');
    } else {
      lifePath.setAttribute('filter', 'drop-shadow(0 0 4px rgba(14, 122, 68, 0.65))');
    }

    // Staggered offset per strand (between -0.07 and +0.07) for natural up/down level gaps
    const staggerOffset = Math.sin(i * 1.85) * 0.07;

    const len = lifePath.getTotalLength();
    lifePath.style.strokeDasharray = `${len}`;
    lifePath.style.strokeDashoffset = `${len}`;
    lifePath.style.transition = 'none'; // Controlled smoothly by requestAnimationFrame lerp loop

    lifeGroup.appendChild(lifePath);
    strandsData.push({ path: lifePath, length: len, offset: staggerOffset });
  }

  // ── GENERATE TWISTED BRAIDED SIDE-BRANCH TREE LIMBS (Stopping at Card Boundary) ──
  const sideBranchBundles = [];
  const NUM_SIDE_STRANDS = 16;

  stageNodes.forEach((node, stageIndex) => {
    const nodeEl = node.querySelector('.timeline-stage-node');
    if (!nodeEl) return;

    const isLeft = node.classList.contains('left');
    const nRect = nodeEl.getBoundingClientRect();
    const cRect = container.getBoundingClientRect();
    const stageY = Math.max(50, Math.min(950, ((nRect.top + nRect.height / 2 - cRect.top) / cRect.height) * 1000));
    const targetStageProgress = stageY / 1000;

    const sideStrands = [];
    // Start 220px lower down on the trunk relative to card for a dramatic, deep upward curve
    const startY = Math.min(990, stageY + 220);
    // Stop EXACTLY at card outer edge boundary (250 for left card, 750 for right card) - NO penetration into card!
    const targetX = isLeft ? 250 : 750;
    const targetY = stageY + 15;
    const SAMPLES = 20;

    for (let k = 0; k < NUM_SIDE_STRANDS; k++) {
      const phase = (k / NUM_SIDE_STRANDS) * Math.PI * 2;
      const helixRadius = 1.4 + (k % 4) * 0.8; // Slim braided limb bundle

      let pathD = '';
      for (let sIdx = 0; sIdx <= SAMPLES; sIdx++) {
        const t = sIdx / SAMPLES; // 0 to 1
        const u = 1 - t;

        // Cubic Bezier base curve matching user's drawing:
        // Leaves trunk at 500 vertically parallel (cp1x = 500, cp1y = startY - 70), arcing up and out to card edge
        const cp1x = 500;
        const cp1y = startY - 70;
        const cp2x = isLeft ? 340 : 660;
        const cp2y = stageY + 20;

        const baseX = u*u*u * 500 + 3*u*u*t * cp1x + 3*u*t*t * cp2x + t*t*t * targetX;
        const baseY = u*u*u * startY + 3*u*u*t * cp1y + 3*u*t*t * cp2y + t*t*t * stageY;

        // Calculate tangent vector for perpendicular 3D helical twisting along curve
        let dx = 3*u*u*(cp1x - 500) + 6*u*t*(cp2x - cp1x) + 3*t*t*(targetX - cp2x);
        let dy = 3*u*u*(cp1y - startY) + 6*u*t*(cp2y - cp1y) + 3*t*t*(stageY - cp2y);
        const len = Math.sqrt(dx*dx + dy*dy) || 1;
        const nx = -dy / len;
        const ny = dx / len;

        // 3D Helical twist: sin(t*PI) = 0 at t=0 (trunk) AND t=1 (card edge)
        // This means strands sprout EXACTLY from trunk center and taper to card edge with NO sudden start!
        const theta = t * Math.PI * 6 + phase;
        const currentRadius = helixRadius * Math.sin(t * Math.PI); // 0 at trunk, peak mid-branch, 0 at card
        const offset = currentRadius * Math.sin(theta);

        const x = baseX + nx * offset;
        const y = baseY + ny * offset;

        if (sIdx === 0) {
          pathD += `M ${x.toFixed(1)} ${y.toFixed(1)}`;
        } else {
          pathD += ` L ${x.toFixed(1)} ${y.toFixed(1)}`;
        }
      }

      // Dead side strand (dark dry wood)
      const deadPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      deadPath.setAttribute('d', pathD);
      deadPath.setAttribute('stroke', (k % 3 === 0) ? '#3B2211' : '#22140A');
      deadPath.setAttribute('stroke-width', (1.0 + (k % 3) * 0.2).toFixed(2));
      deadPath.setAttribute('fill', 'none');
      deadPath.setAttribute('stroke-linecap', 'round');
      deadGroup.appendChild(deadPath);

      // Living side strand (thinner 0.5px - 0.8px delicate energy threads!)
      const lifePath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      lifePath.setAttribute('d', pathD);
      const isGold = (k === 3 || k === 10);
      const strokeColor = isGold ? '#D4AF63' : emeraldShades[k % emeraldShades.length];
      lifePath.setAttribute('stroke', strokeColor);
      lifePath.setAttribute('stroke-width', isGold ? '1.5' : (1.0 + (k % 3) * 0.2).toFixed(2));
      lifePath.setAttribute('fill', 'none');
      lifePath.setAttribute('stroke-linecap', 'round');

      if (isGold) {
        lifePath.setAttribute('filter', 'drop-shadow(0 0 2px rgba(212, 175, 99, 0.85))');
      } else {
        lifePath.setAttribute('filter', 'drop-shadow(0 0 1.5px rgba(10, 92, 51, 0.75))');
      }

      const lLen = lifePath.getTotalLength();
      lifePath.style.strokeDasharray = `${lLen}`;
      lifePath.style.strokeDashoffset = `${lLen}`;
      lifePath.style.transition = 'none';

      lifeGroup.appendChild(lifePath);
      sideStrands.push({ path: lifePath, length: lLen, offset: Math.sin(k * 1.8) * 0.04 });
    }

    // triggerProgress = progress when trunk energy reaches the sub-branch origin (startY)
    // This ensures side branches only light up once the main vertical green reaches that junction point
    sideBranchBundles.push({ strands: sideStrands, triggerProgress: startY / 1000 });
  });

  let targetProgress = 0;
  let smoothProgress = 0;

  function updateTimelineScroll() {
    const containerRect = container.getBoundingClientRect();
    const winH = window.innerHeight;
    const triggerY = winH * 0.55;

    // Calculate target progress (0 to 1) through container
    const relativeScroll = triggerY - containerRect.top;
    targetProgress = Math.max(0, Math.min(1, relativeScroll / containerRect.height));

    stageNodes.forEach((node) => {
      const nodeEl = node.querySelector('.timeline-stage-node');
      if (!nodeEl) return;

      const nRect = nodeEl.getBoundingClientRect();
      const nCenterY = nRect.top + nRect.height / 2;

      if (nCenterY <= triggerY) {
        node.classList.add('stage-active', 'stage-passed');
      } else {
        node.classList.remove('stage-active', 'stage-passed');
      }
    });
  }

  // Smooth Lerp loop for silky fluid scroll filling
  function renderFluidStrands() {
    smoothProgress += (targetProgress - smoothProgress) * 0.08;

    // Main 24-strand braided trunk
    for (let i = 0; i < strandsData.length; i++) {
      const s = strandsData[i];
      // Strand-level progress with staggered up/down level gaps
      const strandP = Math.max(0, Math.min(1, (smoothProgress - s.offset) / (1 - Math.abs(s.offset))));
      s.path.style.strokeDashoffset = `${s.length * (1 - strandP)}`;
      s.path.style.opacity = strandP > 0 ? (Math.min(1, strandP * 12)).toString() : '0';
    }

    // Slim side-branch thread bundles connecting trunk to cards
    for (let s = 0; s < sideBranchBundles.length; s++) {
      const bundle = sideBranchBundles[s];
      const branchProgress = Math.max(0, Math.min(1, (smoothProgress - bundle.triggerProgress + 0.06) / 0.12));
      for (let k = 0; k < bundle.strands.length; k++) {
        const sideStrand = bundle.strands[k];
        const sp = Math.max(0, Math.min(1, (branchProgress - sideStrand.offset) / (1 - Math.abs(sideStrand.offset))));
        sideStrand.path.style.strokeDashoffset = `${sideStrand.length * (1 - sp)}`;
        sideStrand.path.style.opacity = sp > 0 ? (Math.min(1, sp * 10)).toString() : '0';
      }
    }

    requestAnimationFrame(renderFluidStrands);
  }

  window.addEventListener('scroll', updateTimelineScroll, { passive: true });
  updateTimelineScroll();
  renderFluidStrands();
}

/* ==========================================================================
   5. GENERATIVE AMBIENT TEMPORAL ENERGY MOTION SYSTEM
   ========================================================================== */
function initHeroParticles() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let width, height;
  function resize() {
    width = canvas.width = canvas.parentElement.offsetWidth;
    height = canvas.height = canvas.parentElement.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  // Mouse Parallax Targets
  let targetMouseX = 0;
  let targetMouseY = 0;
  let mouseX = 0;
  let mouseY = 0;

  window.addEventListener('mousemove', (e) => {
    targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  // Scroll Reaction
  let scrollFactor = 1;
  window.addEventListener('scroll', () => {
    const heroH = canvas.parentElement.offsetHeight || 800;
    scrollFactor = Math.max(0, 1 - window.scrollY / heroH);
  }, { passive: true });

  // Materialization Ramp (0 -> 1 over 2s)
  let startTime = Date.now();
  
  // 3 Generative Morphing Bezier Ribbons
  const ribbons = [
    { strokeColor: 'rgba(0, 255, 135, 0.35)', fillColor: 'rgba(6, 59, 38, 0.25)', speed: 0.00035, yOffset: 0.25, heightScale: 200, phase: 0 },
    { strokeColor: 'rgba(212, 175, 99, 0.28)', fillColor: 'rgba(142, 107, 50, 0.18)', speed: 0.00022, yOffset: 0.50, heightScale: 240, phase: 1.8 },
    { strokeColor: 'rgba(0, 255, 135, 0.22)', fillColor: 'rgba(11, 102, 56, 0.20)', speed: 0.00028, yOffset: 0.72, heightScale: 220, phase: 3.5 }
  ];

  // 3 Large Celestial Energy Rifts
  const rifts = [
    { periodX: 37000, periodY: 29000, r: 280, color: 'rgba(0, 255, 135, 0.18)', phase: 0 },
    { periodX: 43000, periodY: 33000, r: 320, color: 'rgba(212, 175, 99, 0.14)', phase: 2.1 },
    { periodX: 51000, periodY: 41000, r: 260, color: 'rgba(40, 26, 61, 0.30)', phase: 4.3 }
  ];

  // Temporal Dust Particles (Front Layer)
  const particles = [];
  const particleCount = Math.min(40, Math.floor(window.innerWidth / 22));

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.8 + 0.4,
      color: Math.random() > 0.4 ? '#00FF87' : '#D4AF63',
      vx: (Math.random() - 0.5) * 0.18,
      vy: -Math.random() * 0.3 - 0.08,
      alpha: Math.random() * 0.45 + 0.2,
      pulse: Math.random() * 0.015 + 0.005,
      parallax: Math.random() * 8 + 6
    });
  }

  // Rare Temporal Anomaly System
  let anomaly = null;
  let nextAnomalyTime = Date.now() + 8000 + Math.random() * 8000;

  function triggerAnomaly() {
    anomaly = {
      x: Math.random() * width,
      y: Math.random() * height,
      maxRadius: Math.random() * 160 + 90,
      radius: 5,
      alpha: 0.5,
      color: Math.random() > 0.5 ? 'rgba(0, 255, 135, ' : 'rgba(212, 175, 99, '
    };
    nextAnomalyTime = Date.now() + 12000 + Math.random() * 12000;
  }

  function render() {
    const now = Date.now();
    const elapsed = now - startTime;
    
    // Ramp materialization 0 -> 1 over 2000ms
    const matRamp = Math.min(1, elapsed / 2000);

    // Smooth Lerp Mouse Parallax
    mouseX += (targetMouseX - mouseX) * 0.05;
    mouseY += (targetMouseY - mouseY) * 0.05;

    // Apply Subtle Parallax to Background Columns Grid (1-2px)
    const colGrid = document.getElementById('temporal-col-grid');
    if (colGrid && !prefersReducedMotion) {
      colGrid.style.transform = `translate3d(${mouseX * 2}px, ${mouseY * 2}px, 0)`;
    }

    ctx.clearRect(0, 0, width, height);

    if (scrollFactor <= 0.01) {
      requestAnimationFrame(render);
      return;
    }

    ctx.save();
    ctx.globalAlpha = matRamp * scrollFactor;

    // 1. Draw Structural Blueprint Coordinate Grid
    ctx.strokeStyle = 'rgba(11, 102, 56, 0.08)';
    ctx.lineWidth = 1;
    const gridStep = 160;
    
    for (let x = gridStep; x < width; x += gridStep) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = gridStep; y < height; y += gridStep) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Faint Coordinate Ticks
    ctx.fillStyle = 'rgba(0, 255, 135, 0.12)';
    ctx.font = '9px "JetBrains Mono", monospace';
    for (let x = gridStep; x < width; x += gridStep * 2) {
      for (let y = gridStep; y < height; y += gridStep * 2) {
        ctx.fillText(`+`, x - 3, y + 3);
      }
    }

    if (!prefersReducedMotion) {
      // 2. Render Large Celestial Energy Rifts (Background Layer)
      rifts.forEach((rift, idx) => {
        const timeX = (elapsed / rift.periodX) * Math.PI * 2 + rift.phase;
        const timeY = (elapsed / rift.periodY) * Math.PI * 2 + rift.phase * 0.8;

        const rx = width * (0.25 + (idx * 0.28) % 0.6) + Math.sin(timeX) * 100 + mouseX * 10;
        const ry = height * (0.3 + (idx * 0.25) % 0.5) + Math.cos(timeY) * 80 + mouseY * 10;

        ctx.save();
        const grad = ctx.createRadialGradient(rx, ry, 10, rx, ry, rift.r);
        grad.addColorStop(0, rift.color);
        grad.addColorStop(0.6, rift.color.replace(/[\d\.]+\)$/, '0.05)'));
        grad.addColorStop(1, 'transparent');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(rx, ry, rift.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // 3. Render Living Morphing Bezier Ribbons (Mid Layer)
      ribbons.forEach((r) => {
        const t = elapsed * r.speed;

        const p1y = height * r.yOffset + Math.sin(t * 1.5 + r.phase) * 70 + mouseY * 18;
        const cp1x = width * 0.35 + Math.cos(t * 0.9 + r.phase) * 140 + mouseX * 30;
        const cp1y = height * (r.yOffset - 0.25) + Math.sin(t * 1.2 + r.phase) * 100;
        const cp2x = width * 0.65 + Math.sin(t * 1.4 + r.phase) * 160 - mouseX * 25;
        const cp2y = height * (r.yOffset + 0.25) + Math.cos(t * 0.8 + r.phase) * 90;
        const p2y = height * r.yOffset + Math.cos(t * 1.1 + r.phase) * 80 - mouseY * 18;

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(-80, p1y);
        ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, width + 80, p2y);
        ctx.lineTo(width + 80, p2y + r.heightScale);
        ctx.bezierCurveTo(cp2x, cp2y + r.heightScale, cp1x, cp1y + r.heightScale, -80, p1y + r.heightScale);
        ctx.closePath();

        const ribbonGrad = ctx.createLinearGradient(0, 0, width, height);
        ribbonGrad.addColorStop(0, 'transparent');
        ribbonGrad.addColorStop(0.3, r.fillColor);
        ribbonGrad.addColorStop(0.7, r.strokeColor);
        ribbonGrad.addColorStop(1, 'transparent');

        ctx.fillStyle = ribbonGrad;
        ctx.fill();

        ctx.strokeStyle = r.strokeColor;
        ctx.lineWidth = 1.8;
        ctx.stroke();
        ctx.restore();
      });
    }

    // 4. Render Rare Temporal Anomaly
    if (!prefersReducedMotion && now > nextAnomalyTime && !anomaly) {
      triggerAnomaly();
    }

    if (anomaly) {
      anomaly.radius += 2.2;
      anomaly.alpha -= 0.007;

      if (anomaly.alpha <= 0 || anomaly.radius >= anomaly.maxRadius) {
        anomaly = null;
      } else {
        ctx.save();
        ctx.strokeStyle = `${anomaly.color}${Math.max(0, anomaly.alpha)})`;
        ctx.lineWidth = 2;
        ctx.shadowBlur = 10;
        ctx.shadowColor = anomaly.color.includes('255') ? '#00FF87' : '#D4AF63';
        ctx.beginPath();
        ctx.arc(anomaly.x, anomaly.y, anomaly.radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    }

    // 5. Render Temporal Dust Particles (Front Layer)
    particles.forEach(p => {
      if (!prefersReducedMotion) {
        p.y += p.vy;
        p.x += p.vx;
        p.alpha += Math.sin(now * p.pulse) * 0.005;

        if (p.y < 0) {
          p.y = height;
          p.x = Math.random() * width;
        }
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
      }

      const px = p.x + mouseX * p.parallax;
      const py = p.y + mouseY * p.parallax;

      ctx.save();
      ctx.globalAlpha = Math.max(0.1, Math.min(0.65, p.alpha));
      ctx.shadowBlur = 8;
      ctx.shadowColor = p.color;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(px, py, p.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    ctx.restore();

    requestAnimationFrame(render);
  }

  render();
}

/* ==========================================================================
   6. MINIMAL FAQ ACCORDION
   ========================================================================== */
function initMinimalFAQ() {
  const items = document.querySelectorAll('.faq-minimal-row');

  items.forEach(item => {
    const header = item.querySelector('.faq-minimal-header');
    if (!header) return;

    header.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      items.forEach(el => el.classList.remove('active'));

      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

/* ==========================================================================
   7. REGISTRATION MODAL POPUP
   ========================================================================== */
function initRegistrationModal() {
  const triggers = document.querySelectorAll('.btn-register-trigger');
  const modalOverlay = document.getElementById('register-modal');
  const modalClose = document.getElementById('modal-close');

  triggers.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (modalOverlay) modalOverlay.classList.add('active');
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', () => {
      modalOverlay.classList.remove('active');
    });
  }

  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) modalOverlay.classList.remove('active');
    });
  }
}

/* ==========================================================================
   8. NAVBAR & SMOOTH SCROLL
   ========================================================================== */
function initNavbar() {
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const header = document.querySelector('.navbar-cinematic');

  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 20) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }, { passive: true });
  }

  if (mobileToggle && mobileNav) {
    mobileToggle.addEventListener('click', () => {
      mobileNav.classList.toggle('hidden');
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({ behavior: 'smooth' });
        if (mobileNav) mobileNav.classList.add('hidden');
      }
    });
  });
}

/* ==========================================================================
   10. HERO CANVAS CLICK RIPPLE (ambient emerald glow + thin expanding ring)
   ========================================================================== */
function initHeroClickRipple() {
  const hero = document.getElementById('hero');
  if (!hero) return;

  const canvas = document.createElement('canvas');
  canvas.style.cssText = `
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 11;
  `;
  hero.style.position = 'relative';
  hero.insertBefore(canvas, hero.firstChild);

  const ctx = canvas.getContext('2d');
  const fills  = []; // soft filled radial glow
  const rings  = []; // thin stroked circle outlines (the one in screenshot)

  function resizeCanvas() {
    canvas.width  = hero.offsetWidth;
    canvas.height = hero.offsetHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas, { passive: true });

  hero.addEventListener('click', (e) => {
    const rect = hero.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const maxR = Math.max(canvas.width, canvas.height) * 0.55;

    // Soft filled radial glow
    fills.push({ x, y, radius: 0, maxRadius: maxR * 0.7, alpha: 0.45, speed: 4 });

    // ONE thin expanding ring — gold → green as it grows
    rings.push({ x, y, radius: 8, maxRadius: maxR, alpha: 0.55, speed: 5.5 });
  });

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw filled soft glows
    for (let i = fills.length - 1; i >= 0; i--) {
      const f = fills[i];
      f.radius += f.speed;
      f.alpha  -= 0.007;
      if (f.alpha <= 0) { fills.splice(i, 1); continue; }

      const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.radius);
      g.addColorStop(0,    `rgba(0, 210, 100, ${f.alpha * 0.2})`);
      g.addColorStop(0.4,  `rgba(6, 59, 38,  ${f.alpha * 0.12})`);
      g.addColorStop(0.75, `rgba(0, 255, 135,${f.alpha * 0.04})`);
      g.addColorStop(1,    'transparent');
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
      ctx.fillStyle = g;
      ctx.fill();
    }

    // Draw ONE ring per click — color lerps from brownish gold → emerald green
    for (let i = rings.length - 1; i >= 0; i--) {
      const r = rings[i];
      r.radius += r.speed;
      r.alpha  -= 0.006;

      if (r.alpha <= 0 || r.radius >= r.maxRadius) { rings.splice(i, 1); continue; }

      // Progress 0 = start (gold), 1 = end (green)
      const progress = Math.min(r.radius / r.maxRadius, 1);

      // Gold: rgb(184, 134, 11) → Green: rgb(0, 200, 120)
      const red   = Math.round(184 * (1 - progress));
      const green = Math.round(134 + (200 - 134) * progress);
      const blue  = Math.round(11  + (120 - 11)  * progress);

      ctx.save();
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${red}, ${green}, ${blue}, ${r.alpha})`;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();
    }

    requestAnimationFrame(draw);
  }

  draw();
}
