import * as T from './lib/three.js'
import { ISLANDS, SECRET, CONTACT, FILM } from './data.js'
import { MODELS, airship, drone, mat, glow, put, box, ball, cyl, tor, face } from './models.js'
import * as S from './sound.js'
import { ui } from './ui.js'
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), $ = s => document.querySelector(s)
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, touch = matchMedia('(pointer: coarse)').matches
const canvas = $('#world'), clamp = (x, a, b) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t
function seeded(n) { return () => { n = n * 16807 % 2147483647; return n / 2147483647 } }

const R = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' })
let ratio = Math.min(devicePixelRatio || 1, touch ? 1.6 : 2); R.setPixelRatio(ratio)
R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.12; R.shadowMap.enabled = !touch; R.shadowMap.type = T.PCFShadowMap
const scene = new T.Scene(), cam = new T.PerspectiveCamera(58, 1, .3, 1600); scene.fog = new T.Fog('#ffd9a0', 90, 470)
const hemi = new T.HemisphereLight('#ffffff', '#8a7fb8', 1.7), sun = new T.DirectionalLight('#fff1d6', 2.7)
sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -62, right: 62, top: 62, bottom: -62, near: 10, far: 260 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .5
scene.add(hemi, sun, sun.target)

// ---------- sky: colours melt from one time into the next
const sky = new T.Mesh(new T.SphereGeometry(1200, 32, 20), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, toneMapped: false,
  uniforms: { a: { value: new T.Color() }, b: { value: new T.Color() }, c: { value: new T.Color() }, s: { value: 0 }, t: { value: 0 }, d: { value: V(.5, .32, -.8).normalize() } },
  vertexShader: 'varying vec3 p; void main(){ p = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
  fragmentShader: `varying vec3 p; uniform vec3 a,b,c,d; uniform float s,t;
  float h(vec3 q){ return fract(sin(dot(q,vec3(12.98,78.23,37.71)))*43758.5453); }
  void main(){ vec3 n = normalize(p); float y = n.y; vec3 k = mix(b, a, smoothstep(-.02,.62,y)); k = mix(k, c, smoothstep(.16,-.12,y)*.75);
  float u = max(dot(n,d),0.); k += c*(pow(u,220.)*1.4 + pow(u,9.)*.22);
  vec3 g = floor(n*150.); float r = h(g); vec3 f = fract(n*150.)-.5; k += s*step(.988,r)*smoothstep(.45,.0,length(f))*(.55+.45*sin(t*2.+r*900.))*smoothstep(-.05,.3,y);
  gl_FragColor = vec4(k,1.);
  #include <colorspace_fragment>
  }` }))
scene.add(sky)

// ---------- islands
const ARROW = mat('#ff4a36', { emissive: '#ff2f1c', emissiveIntensity: .55, fog: false }), WORLD = [], THINGS = [], PORTALS = [], LETTERS = [], hits = []
const noise = (x, z, s) => Math.sin(x * .13 + s) * Math.cos(z * .11 - s * 2) + .5 * Math.sin(x * .27 - z * .21 + s * 3)
let px = 0
ISLANDS.forEach((d, i) => {
  if (i) px += ISLANDS[i - 1].r + d.r + 92
  const g = new T.Group(), rnd = seeded(77 + i * 991), s = i * 4.7
  g.position.set(px, Math.sin(i * 1.3) * 12 + i * 2.5, Math.sin(i * .85) * 78); scene.add(g)
  const edge = a => d.r * (1 + .09 * Math.sin(a * 3 + s) + .06 * Math.sin(a * 5 - s) + .03 * Math.sin(a * 9 + s * 2))
  const height = (x, z) => { const r = Math.hypot(x, z), e = r / edge(Math.atan2(z, x)); return e > 1 ? -60 : 1.1 * noise(x, z, s) * clamp(e * 1.4, .2, 1) + (e > .82 ? -(e - .82) * 9 : 0) }
  // top and rock in one mesh with a colour for every face
  const P = [], C = [], A = 60, rings = 12, col = d.ground.map(c => new T.Color(c)), tmp = new T.Color()
  const pt = (k, q) => { const a = q / A * Math.PI * 2, r = edge(a) * k / rings * .999, x = Math.cos(a) * r, z = Math.sin(a) * r; return [x, height(x, z), z] }
  const lo = [[1, 0], [.93, -4], [.74, -11], [.5, -19], [.22, -28], [0, -35]].map(([k, y], n) => q => { const a = q / A * Math.PI * 2, j = 1 + .16 * Math.sin(a * 7 + n * 2 + s) * (n ? 1 : 0), r = edge(a) * k * j; return n ? [Math.cos(a) * r, y * d.r / 30 + 2 * Math.sin(a * 4 + n), Math.sin(a) * r] : pt(rings, q) })
  const tri = (a, b, c, base) => { P.push(...a, ...b, ...c); tmp.copy(base).offsetHSL((rnd() - .5) * .018, 0, (rnd() - .5) * .05); for (let n = 0; n < 3; n++) C.push(tmp.r, tmp.g, tmp.b) }
  for (let q = 0; q < A; q++) {
    for (let k = 0; k < rings; k++) { const a = pt(k, q), b = pt(k + 1, q), c = pt(k + 1, q + 1), e = pt(k, q + 1), t = (a[1] + c[1]) / 2 > .35 || k > rings - 2 ? col[1] : col[0]; tri(a, c, b, t); if (k) tri(a, e, c, t) }
    for (let n = 0; n < lo.length - 1; n++) { const a = lo[n](q), b = lo[n](q + 1), c = lo[n + 1](q + 1), e = lo[n + 1](q); tri(a, b, c, col[2]); tri(a, c, e, col[2]) }
  }
  const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(P, 3)); geo.setAttribute('color', new T.Float32BufferAttribute(C, 3)); geo.computeVertexNormals()
  const land = new T.Mesh(geo, mat('#ffffff', { vertexColors: true, roughness: .95 })); land.receiveShadow = true; g.add(land)
  const isl = { d, i, g, height, at: g.position, things: [], ticks: [], seen: 0 }; WORLD.push(isl)
  // things stand on a ring, or two rings when there are many
  const n = d.things.length, spots = []
  d.things.forEach((t, k) => {
    const two = n > 6, outer = !two || k < 6, m = outer ? (two ? 6 : n) : n - 6
    const a = (outer ? k : k - 6) / m * Math.PI * 2 + (outer ? .9 : .45) + (n === 1 ? .7 : 0), r = t.center ? 0 : n === 1 ? 5 : outer ? d.r * .62 : d.r * .27
    const x = Math.cos(a) * r, z = Math.sin(a) * r, y = height(x, z), h = new T.Group(); h.position.set(x, y, z)
    if (t.center) spots.push([5, 4], [-5, 4], [5, -5], [-5, -5])
    const base = put(h, cyl(3.5, 4, .7, 24), '#fff6e6', 0, .1, 0); put(h, tor(3.55, .13, 40), glow(d.accent, .9), 0, .45, 0, Math.PI / 2)
    const mod = new T.Group(); mod.position.y = .5; const tick = MODELS[t.model](mod); h.add(mod); h.rotation.y = Math.atan2(-1, .3)
    const arrow = put(h, new T.ConeGeometry(.8, 1.7, 4), ARROW, 0, 10, 0, Math.PI); arrow.castShadow = false
    g.add(h); base.castShadow = false
    const hit = new T.Mesh(new T.CylinderGeometry(4, 4, 10, 8), new T.MeshBasicMaterial({ visible: false })); hit.position.y = 5; h.add(hit)
    const o = { t, isl, h, arrow, tall: { trophy: 7, heli: 7, peaks: 6.6, dome: 6.8, jet: 6, boom: 6, cubes: 6.6, tea: 6, lamps: 6.6, machine: 9, brain: 6.4, rocket: 8, coil: 6.4, lighthouse: 11, arm: 9.6, helix: 8, shield: 7.8 }[t.model] || 7.2, pos: V(x, y, z).add(g.position), id: i + '-' + k }; hit.userData.thing = o; hits.push(hit); THINGS.push(o); isl.things.push(o); if (tick) isl.ticks.push(tick); spots.push([x, z], [x - 7, z + 2], [x - 13, z + 4])
  })
  // trees, rocks and flowers fill the space between
  const free = (min, k = .9) => { for (let q = 0; q < 40; q++) { const a = rnd() * 6.283, r = Math.sqrt(rnd()) * d.r * k, x = Math.cos(a) * r, z = Math.sin(a) * r; if (spots.every(([u, v]) => Math.hypot(u - x, v - z) > min) && Math.hypot(x - d.r * .78, z) > 9) return [x, z] } return null }
  const M = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler()
  const crowd = (geo, m, list, sh = true) => { const o = new T.InstancedMesh(geo, m, list.length); list.forEach(([x, y, z, sc, ry = 0, rx = 0, sy = sc], k) => o.setMatrixAt(k, M.compose(V(x, y, z), Q.setFromEuler(E.set(rx, ry, 0)), V(sc, sy, sc)))); o.castShadow = sh; o.receiveShadow = true; g.add(o) }
  const trees = []; for (let k = 0; k < d.r * 1.15; k++) { const p = free(6.5); if (p) trees.push([p[0], height(...p), p[1], .75 + rnd() * .7, rnd() * 6]) }
  const up = (q, y) => trees.map(([x, h, z, s, r]) => [x, h + y * s, z, s * q, r]), trunk = c => crowd(cyl(.16, .26, 2, 6), mat(c), up(1, 1))
  const K = { round: () => { trunk('#8a5a3c'); crowd(ball(1.35, 1), mat('#4fa84f'), up(1, 2.7)); crowd(ball(.85, 1), mat('#74c45c'), trees.map(([x, h, z, s]) => [x + .6 * s, h + 3.4 * s, z, s])) }, blossom: () => { trunk('#6d4a56'); crowd(ball(1.35, 1), mat('#ff9ec4'), up(1, 2.8)); crowd(ball(.9, 1), mat('#ffd0e2'), trees.map(([x, h, z, s]) => [x - .5 * s, h + 3.6 * s, z, s])) },
    pine: () => { trunk('#5d4033'); crowd(new T.ConeGeometry(1.35, 2.2, 8), mat('#2f8a63'), up(1, 2.4)); crowd(new T.ConeGeometry(1, 1.9, 8), mat('#3da176'), up(1, 3.6)) }, snow: () => { trunk('#5d4a55'); crowd(new T.ConeGeometry(1.35, 2.2, 8), mat('#5d8fb0'), up(1, 2.4)); crowd(new T.ConeGeometry(1.02, 1.9, 8), mat('#ffffff'), up(1, 3.55)) },
    cactus: () => { crowd(new T.CapsuleGeometry(.42, 2, 5, 9), mat('#4f9a5c'), up(1, 1.3)); crowd(new T.CapsuleGeometry(.24, .8, 4, 8), mat('#5fae69'), trees.map(([x, h, z, s]) => [x + .7 * s, h + 1.9 * s, z, s])) }, palm: () => { crowd(cyl(.14, .25, 4, 6), mat('#a8744c'), up(1, 2)); for (let f = 0; f < 6; f++) crowd(new T.ConeGeometry(.42, 2.6, 3), mat(f % 2 ? '#3fae5e' : '#5cc76a'), trees.map(([x, h, z, s, r]) => { const a = r + f * 1.047; return [x + Math.sin(a) * 1.15 * s, h + 3.85 * s, z + Math.cos(a) * 1.15 * s, s, a, 1.85] }), f < 2) },
    crystal: () => { crowd(new T.OctahedronGeometry(.8, 0), glow(d.accent, .45), up(1, 1.2).map(o => [...o.slice(0, 5), 0, o[3] * 2.2])); crowd(new T.OctahedronGeometry(.45, 0), glow('#a593ff', .6), trees.map(([x, h, z, s]) => [x + .9 * s, h + .6 * s, z + .4, s, 1, 0, s * 1.8])) } }
  K[d.tree]()
  const rock = [], bloom = []; for (let k = 0; k < d.r * .6; k++) { const p = free(5); if (p) rock.push([p[0], height(...p) + .1, p[1], .4 + rnd() * .8, rnd() * 6]) } for (let k = 0; k < d.r * 4; k++) { const p = free(4.4, .95); if (p) bloom.push([p[0], height(...p) + .12, p[1], .5 + rnd() * .6]) }
  crowd(new T.DodecahedronGeometry(.9, 0), mat(d.ground[2]), rock); crowd(ball(.2, 0), glow(d.accent, .35), bloom, false)
  // the years, big over the island
  const sign = face(38, 11, (x, w, h) => { x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round'; x.font = `800 ${h * .52}px Bricolage, sans-serif`; x.lineWidth = h * .1; x.strokeStyle = 'rgba(16,20,52,.55)'; x.strokeText(d.years, w / 2, h * .36, w * .96); x.fillStyle = '#fff'; x.fillText(d.years, w / 2, h * .36, w * .96); if (d.title !== d.years) { x.font = `700 ${h * .21}px Bricolage, sans-serif`; x.lineWidth = h * .06; x.strokeText(d.title, w / 2, h * .8); x.fillStyle = d.accent; x.fillText(d.title, w / 2, h * .8) } }, 1024)
  sign.position.set(0, 27 + d.r * .16, 0); sign.material.fog = false; g.add(sign); isl.sign = sign
  // a portal to the next time
  if (i < ISLANDS.length - 1) {
    const p = new T.Group(), nx = ISLANDS[i + 1]; p.position.set(d.r + 15, 9, 0); p.rotation.y = -Math.PI / 2
    put(p, tor(8, .75, 48), '#fff3dc'); put(p, tor(8.9, .22, 48), glow(nx.accent, 1.8)); for (let k = 0; k < 12; k++) put(p, box(.7, 1.5, .9), glow(nx.accent, .7), Math.sin(k * Math.PI / 6) * 8, Math.cos(k * Math.PI / 6) * 8, 0, 0, 0, -k * Math.PI / 6)
    const m = new T.Mesh(new T.CircleGeometry(7.6, 48), new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, toneMapped: false, uniforms: { t: { value: 0 }, a: { value: new T.Color(nx.accent) }, b: { value: new T.Color(nx.sky[0]) } }, vertexShader: 'varying vec2 v; void main(){ v = uv*2.-1.; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying vec2 v; uniform float t; uniform vec3 a,b; void main(){ float r=length(v), g=atan(v.y,v.x); float w=sin(g*5.+r*13.-t*4.)*.5+.5; float w2=sin(g*3.-r*20.+t*3.)*.5+.5; vec3 c=mix(b,a,w*w2+.12); c+=pow(1.-r,3.)*1.1; gl_FragColor=vec4(c,.86-.25*w2); }' })); p.add(m); isl.ticks.push(t => m.material.uniforms.t.value = calm ? 0 : t)
    const to = face(15, 3.4, (x, w, h) => { x.fillStyle = 'rgba(16,20,52,.82)'; x.beginPath(); x.roundRect(0, 0, w, h, h / 2); x.fill(); x.font = `800 ${h * .56}px Bricolage, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#fff'; x.fillText(nx.years, w / 2, h * .53, w * .9) }, 512); to.position.y = 12; p.add(to); to.rotation.y = Math.PI; to.material.side = T.FrontSide
    const chev = [0, 1, 2].map(k => { const o = put(p, new T.ConeGeometry(1, 1.8, 4), glow(nx.accent, 1), 0, 0, 5 + k * 3.4, -Math.PI / 2); o.position.y = -9.6; o.castShadow = false; return o }); isl.ticks.push(t => chev.forEach((o, k) => o.position.z = 13 - ((t * 5 + k * 3.4) % 10.2)))
    g.add(p); PORTALS.push({ i, pos: p.position.clone().add(g.position) })
  }
  if (d.lab) labScreen(isl)
})
// ---------- the idea machine: small drones put a toy together, piece by piece
const KNOW = [['robot', /robot|\bai\b|bot|android|helper|assistant/], ['rocket', /rocket|space|mars|moon|time|fly to|star/], ['castle', /castle|kingdom|city|tower|palace|temple/], ['car', /car|drive|race|truck|traffic|bike/], ['gamepad', /game|play|roblox|minecraft|arcade/], ['airship', /ship|plane|balloon|airship|drone|boat/], ['home', /home|house|room|smart|shop|school/], ['phone', /phone|app\b|apps|mobile|social|chat/], ['browser', /web|browser|site|internet|page|store/], ['camera', /film|movie|video|camera|animation|cartoon/], ['globe', /world|earth|globe|map|climate|travel/], ['satellite', /satellite|farm|plant|weather|crop/], ['shield', /secur|hack|safe|protect|password/], ['book', /book|learn|teach|study|exam/], ['coin', /money|coin|bitcoin|bank|pay|trade/], ['laptop', /computer|laptop|software|program|tool/], ['board', /circuit|hardware|arduino|chip|sensor|electr/], ['arm', /hand|arm|bionic|body|medical|health|doctor/], ['radio', /music|radio|song|news|podcast|sound/], ['coil', /lightning|energy|power|tesla/], ['brain', /brain|mind|think|idea/]]
const shop = { crew: [], parts: [], g: null, t: -1, tick: null }
function build(text) {
  const M = THINGS.find(o => o.t.build), low = ' ' + text.toLowerCase() + ' ', k = KNOW.find(([, r]) => r.test(low)), name = k ? k[0] : 'rocket'
  if (!shop.crew.length) for (const c of ['#4fdcc6', '#ffc857', '#ff7a66', '#a593ff', '#62a8ff', '#ff9ec4']) { const d = drone(c); M.h.add(d); d.position.set(0, 9, 0); shop.crew.push(d) }
  if (shop.g) { M.h.remove(shop.g); shop.g.traverse(o => o.geometry?.dispose()) }
  const g = name === 'airship' ? airship() : new T.Group(); shop.tick = name === 'airship' ? null : MODELS[name](g); g.position.y = name === 'airship' ? 1.6 : .5; g.scale.setScalar(name === 'airship' ? .85 : 1.12); shop.tick?.(.5); M.h.add(g)
  const list = []; g.traverse(o => { if (o.isMesh || o.isLine) list.push(o) }); const tmp = V(); list.forEach(o => o.userData.y = o.getWorldPosition(tmp).y); list.sort((a, b) => a.userData.y - b.userData.y)
  const span = calm ? .1 : Math.min(5.5, 1.6 + list.length * .16); shop.parts = list.map((o, i) => { const a = i * 2.4, r = 5 + i % 3; return { o, p: o.position.clone(), q: o.quaternion.clone(), s: o.scale.clone(), f: V(Math.cos(a) * r, 5 + i % 4, Math.sin(a) * r), d: i / list.length * span, on: false } }); for (const p of shop.parts) p.o.scale.setScalar(.0001)
  shop.g = g; shop.t = 0; shop.end = span + 1.1; shop.done = false; S.sfx.warp(); return !!k
}
function work(dt, t) {
  if (shop.t < 0) return; shop.t += dt; const busy = shop.t < shop.end, act = []
  if (busy) for (const p of shop.parts) { const u = clamp((shop.t - p.d) / 1, 0, 1); if (u <= 0) continue; if (!p.on) { p.on = true; if (Math.random() < .5) S.sfx.ring(Math.random() * 9 | 0) } const e = 1 - (1 - u) ** 3; p.o.position.lerpVectors(p.f, p.p, e); p.o.quaternion.copy(p.q); if (u < 1) { p.o.rotateY((1 - e) * 5); p.o.rotateX((1 - e) * 3); act.push(p) } p.o.scale.copy(p.s).multiplyScalar(Math.max(.0001, Math.min(1, e * 1.15))) }
  else { if (!shop.done) { shop.done = true; for (const p of shop.parts) { p.o.position.copy(p.p); p.o.quaternion.copy(p.q); p.o.scale.copy(p.s) } S.sfx.win(); ui.built() } shop.tick?.(calm ? 2 : t) }
  shop.crew.forEach((d, i) => { const p = busy && act[i % (act.length || 1)]; if (p) { p.o.getWorldPosition(tv); d.parent.worldToLocal(tv); tv.y += .8 } else { const a = t * .8 + i * 1.047; tv.set(Math.cos(a) * 5.4, 8 + Math.sin(t * 2 + i) * .5, Math.sin(a) * 5.4) } d.position.lerp(tv, 1 - Math.exp(-dt * 6)); d.rotation.y = -t * .8 - i; d.userData.r.forEach(r => r.rotation.y = t * 40) })
}
const X0 = WORLD[0].at.x, X1 = WORLD.at(-1).at.x

// ---------- BionicLab: someone searches, and the answer appears
function labScreen(isl) {
  const s = face(30, 17, () => { }, 1024); s.position.set(-3, 15, -isl.d.r * .9); isl.g.add(s); put(isl.g, box(31, 18, .6), '#0c1630', -3, 15, -isl.d.r * .9 - .45); for (const x of [-14, 8]) put(isl.g, cyl(.4, .5, 10, 8), '#33445f', x, 2.5, -isl.d.r * .9 - .4)
  const { ctx: x, w, h, tex } = s.userData, q = 'who owns bioniclab.si ?'; let last = -1, typed = 0
  const lines = ['BionicLab.si belongs to Aaditya Shah.', 'Bionics, superintelligence and AI.', 'The domain can be leased.', 'Fly closer to make an offer.']
  isl.ticks.push(t => {
    const f = Math.floor(t * 12); if (f === last) return; last = f; const k = f % 210, n = clamp(k - 10, 0, q.length)
    if (n > typed && isl.near) S.sfx.key(); typed = n
    x.fillStyle = '#0a1230'; x.fillRect(0, 0, w, h); x.fillStyle = '#182450'; x.beginPath(); x.roundRect(w * .06, h * .1, w * .88, h * .17, h * .085); x.fill()
    x.strokeStyle = '#22d9ff'; x.lineWidth = 7; x.beginPath(); x.arc(w * .115, h * .178, h * .028, 0, 7); x.moveTo(w * .127, h * .2); x.lineTo(w * .139, h * .222); x.stroke()
    x.textBaseline = 'middle'; x.textAlign = 'left'; x.font = `600 ${h * .072}px Bricolage, sans-serif`; x.fillStyle = '#fff'; x.fillText(q.slice(0, n) + (f % 8 < 4 ? '|' : ''), w * .17, h * .19)
    if (k > 40 && k < 54) for (let i = 0; i < 4; i++) { x.fillStyle = ['#22d9ff', '#ff7a66', '#ffc857', '#a593ff'][i]; x.beginPath(); x.arc(w * (.42 + i * .05), h * .55 + Math.sin(k + i) * 16, 14, 0, 7); x.fill() }
    lines.forEach((l, i) => { const a = clamp((k - 54 - i * 9) / 7, 0, 1); if (!a) return; x.globalAlpha = a; x.font = `${i ? 500 : 800} ${h * (i ? .07 : .078)}px Bricolage, sans-serif`; x.fillStyle = i ? '#c5d2f5' : '#22d9ff'; x.fillText(l, w * .08, h * (.4 + i * .145) + (1 - a) * 26); x.globalAlpha = 1 }); tex.needsUpdate = true
  })
}

// ---------- clouds
{
  const rnd = seeded(4242), n = touch ? 330 : 620, o = new T.InstancedMesh(ball(1, 1), new T.MeshStandardMaterial({ color: '#ffffff', roughness: 1, emissive: '#ffffff', emissiveIntensity: .12 }), n), M = new T.Matrix4(), Q = new T.Quaternion()
  let k = 0; while (k < n) { const low = rnd() < .84, x = mix(X0 - 260, X1 + 260, rnd()), z = (rnd() - .5) * 620, y = low ? -52 - rnd() * 16 : 34 + rnd() * 55; if (!low && WORLD.some(i => Math.hypot(i.at.x - x, i.at.z - z) < i.d.r + 45)) continue; for (let p = 0, m = 3 + rnd() * 4 | 0; p < m && k < n; p++) { const s = (low ? 15 : 5) * (.5 + rnd()); o.setMatrixAt(k++, M.compose(V(x + (rnd() - .5) * s * 3.2, y + rnd() * s * .3, z + (rnd() - .5) * s * 2), Q, V(s * 1.5, s * .62, s))) } }
  o.frustumCulled = false; scene.add(o); scene.userData.clouds = o
}
// ---------- rain, snow, petals, sparks: one cloud of points that follows you
const AIR = { dust: ['#fff3c4', .2, .4, .5, .7], ember: ['#ffb070', 1.4, .8, .45, .9], firefly: ['#fffbb0', .3, .9, .6, 1], rain: ['#b9d2ff', -46, 0, .55, .75], petal: ['#ffd3e5', -2.4, 2, .6, 1], snow: ['#ffffff', -3.4, 1.2, .55, 1], star: ['#dfe6ff', .1, .2, .45, .9] }
const NP = touch ? 420 : 900, dot = (() => { const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d'), g = x.createRadialGradient(16, 16, 0, 16, 16, 16); g.addColorStop(0, '#fff'); g.addColorStop(.4, '#ffffffcc'); g.addColorStop(1, '#fff0'); x.fillStyle = g; x.fillRect(0, 0, 32, 32); return new T.CanvasTexture(c) })()
const air = new T.Points(new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(Array.from({ length: NP * 3 }, () => (Math.random() - .5) * 90), 3)), new T.PointsMaterial({ map: dot, size: .5, transparent: true, depthWrite: false, opacity: .8 })); air.frustumCulled = false; scene.add(air)

// ---------- letters of the secret dream
const got = new Set(JSON.parse(localStorage.getItem('letters') || '[]'))
SECRET.split('').forEach((c, k) => {
  const i = WORLD[k * (WORLD.length - 1) / 11 + .001 | 0], a = 3.6 + k * 1.9, r = i.d.r * (.98 + (k % 3) * .12), g = new T.Group()
  put(g, cyl(1.5, 1.5, .35, 28), mat('#ffc857', { metalness: .45, roughness: .3 }), 0, 0, 0, Math.PI / 2); put(g, tor(1.5, .16), glow('#fff2b0', .9))
  for (const s of [0, Math.PI]) { const f = face(2.2, 2.2, (x, w) => { x.font = `800 ${w * .82}px Bricolage, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#6a2a10'; x.fillText(c, w / 2, w * .54) }, 128); f.rotation.y = s; f.position.z = s ? -.2 : .2; f.material.side = T.FrontSide; g.add(f) }
  g.position.set(i.at.x + Math.cos(a) * r, i.at.y + 9 + (k % 3) * 4, i.at.z + Math.sin(a) * r); g.visible = !got.has(k); scene.add(g); LETTERS.push({ g, k })
})
// ---------- the ring race around the arena
const RACE = []; { const i = WORLD.find(w => w.d.race); for (let k = 0; k < 10; k++) { const a = -Math.PI * .5 + k * Math.PI * .2, r = i.d.r + 14 + Math.sin(k * 2.2) * 6, o = put(scene, tor(5.4, .42, 40), new T.MeshStandardMaterial({ color: '#ffc857', emissive: '#ffc857', emissiveIntensity: k ? .3 : 1.5 }), i.at.x + Math.cos(a) * r, i.at.y + 10 + Math.sin(k * 1.7) * 5, i.at.z + Math.sin(a) * r, 0, -a, 0); o.castShadow = false; RACE.push(o) } }
let race = null

// ---------- ship
const ship = airship(); ship.scale.setScalar(.92); scene.add(ship)
const pointer = new T.Shape([[0, 1.5], [1.05, .1], [.42, .1], [.42, -1.2], [-.42, -1.2], [-.42, .1], [-1.05, .1]].map(p => new T.Vector2(...p))), guide = put(scene, new T.ExtrudeGeometry(pointer, { depth: .3, bevelEnabled: false }).rotateX(Math.PI / 2), ARROW); guide.castShadow = false
const trail = Array.from({ length: 26 }, () => { const m = new T.Mesh(ball(.34, 1), new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, depthWrite: false })); scene.add(m); return { m, life: 0 } }); let puff = 0
const pos = V(), vel = V(); let yaw = Math.PI / 2, turn = 0, power = 0, lift = 0, now = 0, view = { x: 0, y: 0, hold: 0 }, playing = false, auto = null, warp = null, cool = 0, near = null, here = 0
const start = i => { const w = WORLD[i]; pos.set(w.at.x - w.d.r - 26, w.at.y + 13, w.at.z + 7); yaw = Math.PI / 2 + .12; vel.set(0, 0, 0); turn = lift = 0; power = .35 }
start(0)
const camAt = V(), look = V(); let snap = true
const tunnel = new T.Mesh(new T.CylinderGeometry(9, 2.4, 90, 40, 1, true), new T.ShaderMaterial({ side: T.BackSide, transparent: true, depthTest: false, depthWrite: false, toneMapped: false, uniforms: { t: { value: 0 }, o: { value: 0 }, a: { value: new T.Color() }, b: { value: new T.Color() } }, vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying vec2 v; uniform float t,o; uniform vec3 a,b; void main(){ float l=pow(sin(v.x*90.+sin(v.y*6.-t*9.)*2.)*.5+.5,6.); float s=sin(v.x*37.+floor(v.x*20.)*5.-v.y*26.-t*34.)*.5+.5; vec3 c=mix(b,a,s)+l*.6; gl_FragColor=vec4(c,o); }' })); tunnel.rotation.x = Math.PI / 2; tunnel.position.z = -40; tunnel.renderOrder = 99; tunnel.visible = false; cam.add(tunnel); scene.add(cam)

// ---------- hands on the wheel
const keys = {}, stick = { x: 0, y: 0 }, hold = {}
const MAP = { arrowup: 'f', w: 'f', arrowdown: 'b', s: 'b', arrowleft: 'l', a: 'l', arrowright: 'r', d: 'r', ' ': 'u', e: 'u', q: 'n', c: 'n', shift: 'x' }
addEventListener('keydown', e => { if (!playing || e.metaKey || e.ctrlKey || e.altKey || ui.modal() || e.target.matches?.('input')) return; const k = MAP[e.key.toLowerCase()]; if (k && !(e.key === ' ' && e.target.closest?.('button,a'))) { keys[k] = 1; auto = null; e.preventDefault() } })
addEventListener('keyup', e => { const k = MAP[e.key.toLowerCase()]; if (k) keys[k] = 0 }); addEventListener('blur', () => { for (const k in keys) keys[k] = 0; for (const k in hold) hold[k] = 0 })
let drag = null; canvas.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, m: 0 }; canvas.setPointerCapture(e.pointerId) })
canvas.addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.m += Math.abs(dx) + Math.abs(dy); drag.x = e.clientX; drag.y = e.clientY; view.x -= dx * .006; view.y = clamp(view.y + dy * .004, -.35, .9); view.hold = 1.2 })
const ray = new T.Raycaster()
canvas.addEventListener('pointerup', e => { if (drag && drag.m < 8 && playing) { ray.setFromCamera(new T.Vector2(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2), cam); const h = ray.intersectObjects(hits.filter(o => o.userData.thing.isl.g.visible))[0]; if (h) goTo(h.object.userData.thing) } drag = null }); canvas.addEventListener('pointercancel', () => drag = null)
{
  const pad = $('#stick'), nub = pad.firstElementChild; let id = null
  const mv = e => { const b = pad.getBoundingClientRect(), r = b.width / 2; let x = (e.clientX - b.left - r) / r, y = (e.clientY - b.top - r) / r; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l } stick.x = x; stick.y = y; nub.style.transform = `translate(${x * r * .6}px,${y * r * .6}px)`; auto = null }
  pad.addEventListener('pointerdown', e => { id = e.pointerId; pad.setPointerCapture(id); mv(e) }); pad.addEventListener('pointermove', e => { if (e.pointerId === id) mv(e) }); const up = () => { id = null; stick.x = stick.y = 0; nub.style.transform = '' }; pad.addEventListener('pointerup', up); pad.addEventListener('pointercancel', up)
  document.querySelectorAll('[data-hold]').forEach(b => { const k = b.dataset.hold; b.addEventListener('pointerdown', e => { e.preventDefault(); hold[k] = 1; auto = null }); for (const n of ['pointerup', 'pointerleave', 'pointercancel']) b.addEventListener(n, () => hold[k] = 0) })
}

// ---------- travel
function goTo(o) { if (o.isl.i !== here) { travel(o.isl.i, o); return } auto = { o, t: 0 }; S.sfx.click() }
function travel(i, then) { if (warp || i < 0 || i >= WORLD.length) return; race = null; warp = { t: 0, i, then, from: here, done: false }; auto = null; near = null; ui.close(); S.sfx.warp(); tunnel.material.uniforms.a.value.set(ISLANDS[i].accent); tunnel.material.uniforms.b.value.set(ISLANDS[i].sky[0]); ui.warp(ISLANDS[i]) }
function arrive(i) { here = i; S.setRoot(ISLANDS[i].root); ui.place(i); S.sfx.land() }
// ---------- the film: the airship flies the story by itself, nobody has to steer
const film = { on: false, list: FILM.map(n => THINGS.find(o => o.t.name === n)).filter(Boolean), i: 0, t: 0, at: -1, hold: 0 }
function scene_(i) { film.i = i; film.t = 0; film.at = -1; film.built = false; near = null; ui.caption(); const o = film.list[i]; if (!o) { stop(true); return } goTo(o) }
function watch() { race = null; ui.race(); for (const k in keys) keys[k] = 0; film.on = true; film.i = -1; if (warp) warp.then = null }
function stop(end) { if (!film.on) return; film.on = false; auto = null; if (warp) warp.then = null; near = null; view.x = view.y = 0; ui.filmed(end) }
function direct(dt) {
  if (!film.on || warp) return; if (film.i < 0) { if (here === film.list[0].isl.i) ui.warp(ISLANDS[here]); scene_(0); return } film.t += dt; const o = film.list[film.i]
  if (film.at < 0) { if (o.isl.i === here && Math.hypot(o.pos.x - pos.x, o.pos.z - pos.z) < 13 || film.t > 22) { film.at = 0; auto = null; near = o; film.hold = o.t.build ? 11 : Math.max(4.5, o.t.text.length / 18 + 2); ui.caption(o.t); S.sfx.open() } return }
  film.at += dt; if (o.t.build && !film.built && film.at > 1.2) { film.built = true; build('a castle in the sky') }
  if (film.at > film.hold) scene_(film.i + 1)
}
function visit(o) { near = o; const v = new Set(JSON.parse(localStorage.getItem('found') || '[]')); v.add(o.id); localStorage.setItem('found', JSON.stringify([...v])); o.seen = true; ui.show(o.t, o.isl.d, v.size, THINGS.length); S.sfx.open() }
{ const v = new Set(JSON.parse(localStorage.getItem('found') || '[]')); THINGS.forEach(o => o.seen = v.has(o.id)) }

const cA = new T.Color(), cB = new T.Color(), sideways = V(), fwd = V(), want = V(), tv = V(); let bolt = 0, nextBolt = 5
function paint(dt, t) {
  let i = 0; while (i < WORLD.length - 1 && pos.x > (WORLD[i].at.x + WORLD[i + 1].at.x) / 2) i++
  const a = WORLD[i], left = pos.x < a.at.x, b = WORLD[clamp(i + (left ? -1 : 1), 0, WORLD.length - 1)], span = Math.abs(b.at.x - a.at.x) || 1, k = T.MathUtils.smoothstep(Math.abs(pos.x - a.at.x) / span, .3, .7)
  const u = sky.material.uniforms, sp = snap ? 1 : 1 - Math.exp(-dt * 3); ['a', 'b', 'c'].forEach((n, q) => u[n].value.lerp(cA.set(a.d.sky[q]).lerp(cB.set(b.d.sky[q]), k), sp))
  const lum = u.b.value.r * .3 + u.b.value.g * .55 + u.b.value.b * .15, dark = 1 - T.MathUtils.smoothstep(lum, .04, .4); u.s.value = dark; u.t.value = t
  bolt = Math.max(0, bolt - dt * 3); if (a.d.air === 'rain' && !calm && (nextBolt -= dt) < 0) { nextBolt = 5 + Math.random() * 8; bolt = 1; if (playing) S.sfx.thunder() }
  scene.fog.color.copy(u.b.value).lerp(u.c.value, .25); sun.color.copy(u.c.value).lerp(cA.set('#fff3df'), .72); sun.intensity = mix(2.8, 1.5, dark) + bolt * 5; hemi.color.copy(u.b.value).lerp(cA.set('#ffffff'), .55); hemi.groundColor.copy(u.a.value).lerp(cA.set('#c9b8d8'), .4); hemi.intensity = mix(1.75, 1.5, dark)
  const cl = scene.userData.clouds.material; cl.color.copy(u.b.value).lerp(cA.set('#ffffff'), mix(.62, .1, dark)); cl.emissive.copy(cl.color)
  const [c, vy, sway, size, op] = AIR[a.d.air]; air.material.color.lerp(cA.set(c), .05); air.material.size = size; air.material.opacity = op; const p = air.geometry.attributes.position; if (!calm) for (let q = 0; q < NP; q++) { let y = p.getY(q) + vy * dt; if (y < -45) y += 90; if (y > 45) y -= 90; p.setY(q, y); if (sway) p.setX(q, p.getX(q) + Math.sin(t + q) * sway * dt) } p.needsUpdate = true
  // keep the particles around you without them seeming to stick to you
  for (const ax of ['x', 'y', 'z']) { const s = ax === 'x' ? 0 : ax === 'y' ? 1 : 2, d = pos[ax] - air.position[ax]; air.position[ax] = pos[ax]; for (let q = 0; q < NP; q++) { let v = p.array[q * 3 + s] - d; v = ((v + 45) % 90 + 90) % 90 - 45; p.array[q * 3 + s] = v } }
  return a
}

function step(dt, t) {
  now = t
  // what the pilot wants
  let tx = (keys.r ? 1 : 0) - (keys.l ? 1 : 0) + stick.x, ty = (keys.f ? 1 : 0) - (keys.b ? .7 : 0) - stick.y, ly = (keys.u || hold.up ? 1 : 0) - (keys.n || hold.down ? 1 : 0), boost = keys.x || hold.boost
  if (!playing) { tx = 0; ty = 0; ly = 0; power = .35; vel.set(0, 0, 0) }
  if (auto) {
    auto.t += dt; const o = auto.o; tv.copy(o.pos); tv.y += 7.5; const d = Math.hypot(tv.x - pos.x, tv.z - pos.z), aim = Math.atan2(tv.x - pos.x, tv.z - pos.z); let da = ((aim - yaw + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI
    tx = clamp(-da * 2.4, -1, 1); ty = Math.abs(da) > 1.2 ? .12 : clamp((d - 9) / 22, 0, 1); ly = clamp((tv.y - pos.y) / 4, -1, 1); if (d < 12 || auto.t > 16) auto = null
  }
  power += (clamp(ty, -.6, 1) * (boost ? 1.9 : 1) - power) * (1 - Math.exp(-dt * 1.7)); turn += (clamp(tx, -1, 1) - turn) * (1 - Math.exp(-dt * 4)); lift += (ly - lift) * (1 - Math.exp(-dt * 3))
  yaw -= turn * dt * 1.35; fwd.set(Math.sin(yaw), 0, Math.cos(yaw)); want.copy(fwd).multiplyScalar(power * 27); want.y = lift * 13; vel.lerp(want, 1 - Math.exp(-dt * 2.2)); pos.addScaledVector(vel, dt)
  // stay in the sky, over the ground and near the islands
  let ground = -999, base = 0, best = 1e9; for (const w of WORLD) { const x = pos.x - w.at.x, z = pos.z - w.at.z, d = Math.hypot(x, z); if (d < best) { best = d; base = w.at.y } if (d < w.d.r * 1.2) ground = Math.max(ground, w.at.y + Math.max(w.height(x, z), -3)) }
  if (pos.y < ground + 4.6) { pos.y += (ground + 4.6 - pos.y) * (1 - Math.exp(-dt * 9)); vel.y = Math.max(0, vel.y) } if (pos.y < base - 24) pos.y += (base - 24 - pos.y) * dt * 3; if (pos.y > base + 62) pos.y += (base + 62 - pos.y) * dt * 3
  for (const o of WORLD[here].things) { const x = pos.x - o.pos.x, z = pos.z - o.pos.z, d = Math.hypot(x, z); if (d < 4.6 && pos.y - o.pos.y < o.tall + 1) { const p = (4.6 - d) / (d || 1); pos.x += x * p; pos.z += z * p } }
  if (pos.x < X0 - 110) pos.x += (X0 - 110 - pos.x) * dt * 2; if (pos.x > X1 + 110) pos.x += (X1 + 110 - pos.x) * dt * 2; const lim = WORLD[here].at.z; if (Math.abs(pos.z - lim) > 190) pos.z += (lim + Math.sign(pos.z - lim) * 190 - pos.z) * dt * 2
  // portals, letters, rings
  cool -= dt
  if (film.on && !warp) { let c = 0; for (const w of WORLD) if (Math.abs(w.at.x - pos.x) < Math.abs(WORLD[c].at.x - pos.x)) c = w.i; if (c !== here) arrive(c) }
  if (playing && !warp && !film.on) {
    for (const p of PORTALS) if (cool < 0 && Math.abs(pos.x - p.pos.x) < 1.6 && Math.hypot(pos.y + 1 - p.pos.y, pos.z - p.pos.z) < 8) { travel(vel.x >= 0 ? p.i + 1 : p.i); break }
    for (const l of LETTERS) if (l.g.visible && l.g.position.distanceToSquared(tv.copy(pos).setY(pos.y + 1.5)) < 24) { l.g.visible = false; got.add(l.k); localStorage.setItem('letters', JSON.stringify([...got])); S.sfx.letter(); ui.letters(got); ui.toast(got.size < SECRET.length ? `Letter found. ${SECRET.length - got.size} more and you know my secret dream.` : 'You found them all!', 4); if (got.size === SECRET.length) { S.sfx.win(); ui.secret() } }
    const nx = race ? race.n : 0, r = RACE[nx]; if (WORLD[here].d.race && r.position.distanceTo(tv.copy(pos).setY(pos.y + 1.2)) < 5.6) { if (!race) race = { n: 0, t }; race.n++; S.sfx.ring(race.n); if (race.n === RACE.length) { const s = t - race.t, b = +localStorage.getItem('race') || 1e9; if (s < b) localStorage.setItem('race', s); ui.toast(`Race done in ${s.toFixed(1)} seconds. ${s < b ? 'New best!' : 'Your best: ' + b.toFixed(1)}`, 6); S.sfx.win(); race = null; ui.race() } }
    if (race) { ui.race(race.n, RACE.length, t - race.t); if (t - race.t > 120) { race = null; ui.race() } }
    let c = 0; for (const w of WORLD) if (Math.abs(w.at.x - pos.x) < Math.abs(WORLD[c].at.x - pos.x)) c = w.i; if (c !== here) arrive(c)
    let n = null, nd = 1e9; for (const o of WORLD[here].things) { const d = Math.hypot(o.pos.x - pos.x, o.pos.z - pos.z); if (d < nd) { nd = d; n = o } } if (n && nd < 13 && pos.y - n.pos.y < 26) { if (n !== near && (!auto || auto.o === n)) visit(n) } else if (near && nd > 20) { near = null; ui.close() }
  }
  RACE.forEach((o, k) => { const on = k === (race ? race.n : 0); o.material.emissiveIntensity = on ? 1.4 + Math.sin(t * 6) * .5 : .2; o.visible = !!WORLD[here].d.race && !film.on && (!race || k >= race.n) })
  // ship body
  ship.position.set(pos.x, pos.y + (calm ? 0 : Math.sin(t * 1.4) * .22), pos.z); ship.rotation.set(-lift * .22 + power * .05, yaw, turn * .28, 'YXZ'); ship.userData.props.forEach(p => p.rotation.z += dt * (6 + Math.abs(power) * 34))
  const yr = clamp((pos.x - X0) / (X1 - X0), 0, 1); ship.userData.hands.forEach(h => { h[0].rotation.z = -yr * 40 - t * .1; h[1].rotation.z = -yr * 6.28 })
  if ((puff -= dt * (1 + Math.abs(power) * 6)) < 0) { puff = .55; const p = trail.find(q => q.life <= 0); if (p) { p.life = 1; p.m.position.copy(pos).addScaledVector(fwd, -2.4).add(tv.set((Math.random() - .5) * 2.8, .1, (Math.random() - .5))) } } for (const p of trail) if (p.life > 0) { p.life -= dt * .8; p.m.material.opacity = Math.max(0, p.life) * .5; p.m.scale.setScalar(1.6 - p.life) }
  // the golden arrow shows the nearest thing you have not seen, or the portal
  let g = null, gd = 1e9; if (race) g = RACE[race.n].position; else { for (const o of WORLD[here].things) if (!o.seen) { const d = o.pos.distanceTo(pos); if (d < gd) { gd = d; g = o.pos } } if (!g && PORTALS[here]) g = PORTALS[here].pos } guide.visible = !!g && playing && !warp && !near && !film.on; if (g) { guide.position.set(pos.x, pos.y + 5.9 + Math.sin(t * 4) * .15, pos.z); guide.lookAt(g.x, mix(guide.position.y, g.y + 4, .3), g.z); guide.rotateX(-.75) }
  S.fly(clamp(Math.hypot(vel.x, vel.z) / 45, 0, 1), lift)
}
let focus = 0, shown = null
function lens(dt) {
  if (view.hold > 0) view.hold -= dt; else { const k = Math.exp(-dt * 2.4); view.x *= k; view.y *= k }
  const tall = innerHeight > innerWidth, far = (tall ? 21 : 16.5) + Math.abs(power) * 3 + (playing ? 0 : tall ? 17 : 5), a = yaw + Math.PI + (film.on ? Math.sin(now * .3) * .55 : playing ? view.x : (tall ? -.3 : -.62) + Math.sin(now * .22) * .22), up = playing ? 6.4 + view.y * 16 : 3.4
  want.set(pos.x + Math.sin(a) * far, pos.y + up, pos.z + Math.cos(a) * far); let gr = -999; for (const w of WORLD) { const x = want.x - w.at.x, z = want.z - w.at.z; if (Math.hypot(x, z) < w.d.r) gr = w.at.y + w.height(x, z) } want.y = Math.max(want.y, gr + 2.5)
  // you stopped at something: walk around it so it is seen well
  const still = playing && near && Math.abs(power) < .3 && view.hold <= 0; focus = mix(focus, still ? 1 : 0, 1 - Math.exp(-dt * 2.2))
  if (near) shown = near; if (focus > .01 && shown) { const o = shown.pos, f = shown.h.rotation.y, side = Math.sin(Math.atan2(pos.x - o.x, pos.z - o.z) - f) > 0 ? -1 : 1, a = f + side * (.5 - (film.on ? Math.max(0, film.at) * .075 : 0)), r = (tall ? 19 : 14) + shown.tall * .35; tv.set(o.x + Math.sin(a) * r, o.y + shown.tall * .75 + 3.5, o.z + Math.cos(a) * r); want.lerp(tv, focus) }
  if (snap) camAt.copy(want); else camAt.lerp(want, 1 - Math.exp(-dt * 5)); tv.copy(pos).addScaledVector(fwd, playing ? 9 : 5); tv.y += playing ? 2.2 : 1.8; if (focus > .01 && shown) tv.lerp(want.copy(shown.pos).setY(shown.pos.y + shown.tall * .55), focus); if (snap) look.copy(tv); else look.lerp(tv, 1 - Math.exp(-dt * 7)); snap = false; cam.position.copy(camAt); cam.lookAt(look)
  // leave room for the title and the card
  const wide = innerWidth > 820; let ox = 0, oy = 0; if (!playing) { if (wide) ox = -innerWidth * .3; else oy = innerHeight * .29 } else if (film.on) oy = innerHeight * (near ? .15 : .02); else if (near) { if (wide) ox = 170; else oy = innerHeight * .13 } view.ox = mix(view.ox ?? ox, ox, 1 - Math.exp(-dt * 4)); view.oy = mix(view.oy ?? oy, oy, 1 - Math.exp(-dt * 4)); cam.setViewOffset(innerWidth, innerHeight, view.ox, view.oy, innerWidth, innerHeight)
}
function size() { R.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth / innerHeight; cam.fov = innerHeight > innerWidth ? 68 : 58; cam.updateProjectionMatrix() } addEventListener('resize', size); size()

let lastT = 0, T0 = 0, slow = 0, frames = 0
function frame(ms) {
  const t = ms / 1000, raw = t - lastT; lastT = t
  if (document.hidden) return
  // a slow computer gets fewer pixels, never fewer things
  if (++frames > 90 && raw < .3) { slow = mix(slow, raw, .03); if (slow > .03 && ratio > .7) { ratio = Math.max(.7, ratio * .82); R.setPixelRatio(ratio); size(); if (ratio < 1.1) R.shadowMap.enabled = false; slow = .018; frames = 0 } }
  tick(clamp(raw, .001, .05))
}
function tick(dt, draw = true) {
  T0 += dt
  if (warp) { warp.t += dt; const L = calm ? .5 : 1.5, k = warp.t / L; tunnel.visible = true; tunnel.material.uniforms.t.value = T0; tunnel.material.uniforms.o.value = T.MathUtils.smoothstep(k, 0, .3) * (1 - T.MathUtils.smoothstep(k, .7, 1)); if (!warp.done && k > .5) { warp.done = true; start(warp.i); snap = true; view.x = view.y = 0; cool = 2; arrive(warp.i) } if (k >= 1) { const th = warp.then; warp = null; tunnel.visible = false; if (th) goTo(th) } }
  direct(dt); step(dt, T0); paint(dt, T0); lens(dt)
  for (const w of WORLD) { const d = Math.abs(w.at.x - pos.x); w.g.visible = d < 430; w.near = d < 80; if (d < 230) { w.ticks.forEach(f => f(calm ? 2 : T0)); w.things.forEach((o, k) => { o.arrow.position.y = o.tall + 2.6 + Math.abs(Math.sin(T0 * 2.6 + k)) * 1.1; o.arrow.rotation.y = T0 * 2; o.arrow.visible = !film.on; o.arrow.scale.setScalar(o.seen ? .55 : 1) }) } w.sign.rotation.y = Math.atan2(cam.position.x - w.at.x, cam.position.z - w.at.z) }
  if (WORLD[here].d.things.some(x => x.build)) work(dt, T0)
  for (const l of LETTERS) if (l.g.visible) l.g.rotation.y = T0 * 1.6 + l.k
  sun.target.position.copy(pos); sun.position.set(pos.x + 55, pos.y + 88, pos.z - 70); sky.position.copy(cam.position); if (draw) { ui.map(pos, yaw); R.render(scene, cam) }
}
document.fonts.load('800 40px Bricolage').catch(() => { }).finally(() => { R.setAnimationLoop(frame); ui.ready() })
ui.wire({ play() { if (playing) return; S.start(); playing = true; start(0); snap = true; ui.place(0); ui.letters(got); S.setRoot(ISLANDS[0].root) }, travel, watch, stop, progress: () => film.on ? (Math.max(0, film.i) + (film.at > 0 ? clamp(film.at / film.hold, 0, 1) : 0)) / film.list.length : 0, build, workshop() { goTo(THINGS.find(o => o.t.build)) }, open: k => goTo(THINGS.find(o => o.id === k)), islands: WORLD.map(w => ({ x: w.at.x, z: w.at.z, r: w.d.r, things: w.things.map(o => ({ x: o.pos.x, z: o.pos.z, id: o.id, name: o.t.name, o })) })), sound: S, close() { near && (near.seen = true) } })
window.world = { keys, run(s, d = 1 / 60) { for (let i = 0, n = Math.round(s / d); i < n; i++) tick(d, i === n - 1) }, travel, goTo: k => goTo(THINGS.find(o => o.id === k)), put(x, y, z, a) { pos.set(x, y, z); if (a != null) yaw = a }, info: () => ({ here, pos: pos.toArray().map(Math.round), playing, warp: !!warp, near: near?.t.name, got: got.size, calls: R.info.render.calls, tris: R.info.render.triangles, ratio, slow }), PORTALS, LETTERS, RACE, THINGS, film }
