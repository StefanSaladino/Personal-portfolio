// One length of film. Arc length determines frame registration, independently
// of perspective. The artwork is built once, then only uniforms change.
const vertex = `#version 300 es
in vec2 strip;
uniform vec2 aim;
uniform float advance;
uniform float illumination;
uniform float enter;
out vec2 uv;
out vec3 surface;
void main() {
  float t = strip.x;
  float fold = (1.0-enter);
  float angle = t + (aim.x * .09 - sin(illumination*3.14159)*.09) * fold;
  float twist = .25 * sin(t * 1.1 + .5) + aim.y * .12;
  float v = (strip.y - .5) * .310;
  float radius = .356 + v * sin(twist) + .018 * sin(t * 1.75);
  float x = radius * sin(angle) - v * cos(angle) * .28;
  float y = t*.124 + v * cos(twist) - .025 * sin(t*1.6) - .007;
  float z = radius * cos(angle);
  float pitch = .09 + aim.y * .08;
  vec2 yz = mat2(cos(pitch),sin(pitch),-sin(pitch),cos(pitch)) * vec2(y,z);
  float roll = .206 + aim.x*.06;
  vec2 xy = mat2(cos(roll),sin(roll),-sin(roll),cos(roll)) * vec2(x,yz.x);
  float w = 1.- yz.y*.54;
  float frame = t/1.025 + .5 + advance;
  vec2 unwound = vec2(t * .45,v * 1.17);
  vec2 pos = mix(xy,unwound,enter);
  w = mix(w,1.,enter);
  gl_Position = vec4(pos.x*2.,-pos.y*2.,-yz.y,w);
  uv = vec2(frame,strip.y);
  surface = vec3(angle, yz.y, t);
}`;

const fragment = `#version 300 es
precision highp float;
uniform sampler2D frames;
uniform float rasterSize;
uniform float illumination;
uniform float enter;
in vec2 uv;
in vec3 surface;
out vec4 color;
float sq(float x){return x*x;}
void main(){
  float frame = mod(floor(uv.x),8.);
  vec2 tile = vec2(mod(frame,4.),floor(frame/4.));
  vec2 scale = vec2(.25,.5);
  vec2 st = vec2(fract(uv.x),uv.y);
  vec4 stock = textureGrad(frames,(tile+st)*scale,dFdx(uv)*scale,dFdy(uv)*scale);
  if(stock.a < .5) discard;
  float angle = surface.x;
  float across = cos(angle);
  float bank = sin(angle);
  float rim = min(st.y,1.-st.y);
  float shine = .20 * exp(-sq((bank+.53)*5.)) + .48 * exp(-sq((bank-.86)*10.));
  float depth = smoothstep(-.42,.48,surface.y);
  float key = .36 + .77 * depth;
  key *= .52 + .5*smoothstep(.01,.88,abs(across));
  vec3 tint = mix(vec3(.79,.83,.92),vec3(1.02,1.,.99),depth);
  vec3 lit = stock.rgb * key * tint;
  lit += (.008 + shine * (.17+.56*depth)) * vec3(1.,.94,.84);
  lit += vec3(1.,.24,.046) * (.52*exp(-sq((bank+.89)*8.)) + .135*exp(-sq((bank-.66)*6.))) * (.41+depth);
  lit += vec3(.72,.67,.59)*(1.-smoothstep(.0,.007,rim))*(.35+shine+depth*.48);
  float lamp = exp(-sq((bank-mix(-1.6,1.6,illumination)) * 5.));
  lit += vec3(1.,.73,.47)*lamp*.27*depth;
  lit *= 1.-smoothstep(3.4,5.8,abs(surface.z));
  float row = gl_FragCoord.y / rasterSize;
  float fade = smoothstep(0.0,.18,row) * (1.-smoothstep(.84,1.,row));
  float alpha = mix(fade,1.,enter);
  color = vec4(mix(lit,stock.rgb,enter)*alpha,alpha);
}`;

// The contact sheet holds eight real project photographs or interface details.
const negatives = [
  ["lion.webp", 0, 0, 1, 1, "BOOMER"],
  ["calibre.webp", 0.33, 0.11, 0.486, 0.585, "CALIBRE"],
  ["ridge.jpg", 0.02, 0, 0.95, 1, "OLTRE"],
  ["kitchen.webp", 0, 0.05, 1, 0.84, "WHITE FOREST"],
  ["longonot-clean.webp", 0.555, 0.21, 0.44, 0.554, "LONGONOT"],
  ["espresso.webp", 0, 0.235, 1, 0.43, "STICAZZI"],
  ["listener.webp", 0, 0.15, 1, 0.435, "ÆTHER"],
  ["threshold.webp", 0.3, 0.265, 0.7, 0.67, "THRESHOLD"],
] as const;

async function contactSheet() {
  const sheet = document.createElement("canvas");
  const width = 900,
    height = 690;
  sheet.width = 4 * width;
  sheet.height = 2 * height;
  const ink = sheet.getContext("2d")!;
  await Promise.all(
    negatives.map(async ([file, x, y, w, h, title], i) => {
      const img = new Image();
      img.src = "/work-media/" + file;
      await img.decode();
      ink.save();
      ink.translate((i % 4) * width, Math.floor(i / 4) * height);
      const base = ink.createLinearGradient(0, 0, 0, height);
      base.addColorStop(0, "#3b3835");
      base.addColorStop(0.13, "#141414");
      base.addColorStop(0.86, "#101011");
      base.addColorStop(1, "#332f2a");
      ink.fillStyle = base;
      ink.fillRect(0, 0, width, height);
      ink.drawImage(img, x * img.width, y * img.height, w * img.width, h * img.height, 11, 78, 878, 534);
      ink.fillStyle = "#e99e52";
      ink.font = "bold 16px monospace";
      for (const side of [0, 1]) {
        const line = side ? height - 44 : 16;
        for (let n = 0; n < 12; n++) {
          ink.save();
          ink.globalCompositeOperation = "destination-out";
          ink.beginPath();
          ink.roundRect(17 + n * 75, line, 41, 28, 5);
          ink.fill();
          ink.restore();
        }
        const baseline = side ? 635 : 66;
        ink.fillText("SS   •   35MM", 22, baseline);
        ink.fillText("0" + (i + 1) + "   ▶", 343, baseline);
        ink.fillText(title, 683, baseline);
        ink.fillStyle = "#f3b26d";
      }
      ink.restore();
    }),
  );
  return sheet;
}

export async function makeFilm(canvas: HTMLCanvasElement) {
  const compact = matchMedia("(max-width: 760px), (max-aspect-ratio: 4/5)").matches;
  const gl = canvas.getContext("webgl2", { antialias: !compact, alpha: true, powerPreference: "default" });
  if (!gl) return null;
  const sheet = await contactSheet();
  const program = gl.createProgram()!;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS))
      throw Error(gl.getShaderInfoLog(shader) || "Film shader");
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error("Film projection");
  gl.useProgram(program);
  const vertices = [];
  for (let s = -576; s <= 576; s++) vertices.push(s / 96, 0, s / 96, 1);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);
  const location = gl.getAttribLocation(program, "strip");
  gl.enableVertexAttribArray(location);
  gl.vertexAttribPointer(location, 2, gl.FLOAT, false, 0, 0);
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, sheet);
  gl.generateMipmap(gl.TEXTURE_2D);
  // Texture data is now resident in WebGL; release the CPU-side 3600x1380 backing store.
  sheet.width = sheet.height = 1;
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.enable(gl.DEPTH_TEST);
  const aim = gl.getUniformLocation(program, "aim");
  const illumination = gl.getUniformLocation(program, "illumination");
  const advance = gl.getUniformLocation(program, "advance");
  const enter = gl.getUniformLocation(program, "enter");
  const rasterSize = gl.getUniformLocation(program, "rasterSize");
  return {
    draw(x: number, y: number, frame: number, travel: number, light = 1, crop = 0) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.disable(gl.SCISSOR_TEST);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      // Crop in the framebuffer rather than regenerating a CSS clipping layer.
      const insetX = Math.floor(canvas.width * .275 * crop);
      const insetY = Math.floor(canvas.height * .3594 * crop);
      if (crop > 0) {
        gl.enable(gl.SCISSOR_TEST);
        gl.scissor(insetX, insetY, canvas.width - 2 * insetX, canvas.height - 2 * insetY);
      }
      gl.uniform1f(rasterSize, canvas.height);
      gl.uniform2f(aim, x, y);
      gl.uniform1f(advance, frame);
      gl.uniform1f(illumination, light);
      gl.uniform1f(enter, travel);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, vertices.length / 2);
      gl.disable(gl.SCISSOR_TEST);
    },
    dispose() {
      gl.deleteBuffer(buffer);
      gl.deleteTexture(texture);
      gl.deleteProgram(program);
    },
  };
}
