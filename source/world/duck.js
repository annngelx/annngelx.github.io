import * as THREE from 'three';
import { groom } from './cover/fur.js';
import { clamp, noise1, smooth } from './util.js';

function joint(parent, x, y, z) {
  const pivot = new THREE.Group();
  pivot.position.set(x, y, z);
  parent.add(pivot);
  return pivot;
}

// Build in physical units before combing. In particular the fluffy cheek edges
// and the tiny feathers around the eye should not scale with the head radius.
function form(parent, mat, at, radii, segments, sculpt) {
  const geo = new THREE.SphereGeometry(1, segments, segments * 0.625 | 0);
  if (sculpt) {
    const p = geo.attributes.position, colors = [], tint = new THREE.Color();
    for (let i = 0; i < p.count; i++) {
      tint.setScalar(1);
      p.setXYZ(i, ...sculpt(p.getX(i), p.getY(i), p.getZ(i), tint));
      colors.push(tint.r, tint.g, tint.b);
    }
    geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geo.computeVertexNormals();
  }
  geo.scale(...radii);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(...at);
  mesh.castShadow = true;
  parent.add(mesh);
  return mesh;
}

export function duckling(quality = 'high') {
  const root = new THREE.Group();
  root.name = 'Duckling';
  root.userData.moving = true;
  const body = joint(root, 0, 0, 0);
  body.scale.x = 0.94;
  const head = joint(body, 0.011, 0.298, -0.038);
  const skin = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.96 });
  const amber = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.48 });
  const eyes = new THREE.MeshStandardMaterial({ color: 0x241815, roughness: 0.16 });
  const shine = new THREE.MeshBasicMaterial({ color: 0xfffcf0 });
  const shade = new THREE.Color(0xdbe8d7), cream = new THREE.Color(0xfff9e1);
  const blush = new THREE.Color(0xffad93), smile = new THREE.Color(0x9e4621);
  const detail = quality === 'low' ? 24 : 40;

  const down = (mesh, flow = 'body', mask = null) =>
    groom(mesh, { length: 0.012, density: 0.75, flow, quality, mask });

  // Flatten the belly where it rests on the seat and warm the breast.
  down(form(body, skin, [0, 0.133, 0.01], [0.136, 0.133, 0.145], detail,
    (x, y, z, c) => {
      c.copy(shade).lerp(cream, smooth(-0.93, 0.1, y - z * 0.23));
      c.multiplyScalar(1 - 0.17 * smooth(0.44, 0.8, y));
      return [x * (1 - 0.14 * y), y + 0.038 * smooth(-0.65, -1, y), z * (1 - 0.09 * y)];
    }), 'body', (x, y) => smooth(-0.128, -0.117, y));

  down(form(head, skin, [0, 0, 0], [0.116, 0.109, 0.108], detail + 8,
    (x, y, z, c) => {
      const cheek = Math.exp(-(((Math.abs(x) - 0.65) / 0.22) ** 2 + ((y + 0.2) / 0.15) ** 2));
      c.copy(shade).lerp(cream, smooth(-1, -0.3, y));
      if (z < 0) c.lerp(blush, 0.68 * cheek);
      return [x * (1 + 0.052 * smooth(0.3, -0.36, y)), y, z];
    }), 'head', (x, y, z) => {
      if (z > -0.064) return 1;
      const eye = smooth(0.013, 0.03, Math.hypot(Math.abs(x) - 0.055, y - 0.008));
      const beak = smooth(0.022, 0.043, Math.hypot(x * 0.42, y + 0.022));
      return eye * beak;
    });

  // The two small crests bend back into a point instead of sticking straight up.
  for (const side of [-1, 1]) {
    const tuft = form(head, skin, [0.011 * side, 0.103, 0.003],
      [0.011, side > 0 ? 0.031 : 0.022, 0.018], 14, (x, y, z, c) => {
        c.copy(cream);
        return [x * (1 - y * 0.62), y, z * (1 - y * 0.75) + 1.2 * y * y];
      });
    tuft.rotation.z = side * 0.28;
    down(tuft, 'ear');
  }

  // Gently curved upper and lower mandibles with a shaded smile between them.
  for (const top of [true, false]) {
    form(head, amber, [0, top ? -0.025 : -0.027, -0.118],
      [top ? 0.049 : 0.046, top ? 0.022 : 0.014, top ? 0.048 : 0.045], detail,
      (x, y, z, c) => {
        const height = top ? y : -y;
        c.setHex(top ? 0xffb62a : 0xf58b1c);
        c.lerp(smile, 0.85 * smooth(0.17, -0.1, height));
        if (top && y > 0) {
          const nostril = Math.hypot(Math.abs(x) - 0.31, (z + 0.18) * 0.7);
          c.lerp(smile, 0.76 * smooth(0.125, 0, nostril));
        }
        const curve = 0.005 * x * x + 0.003 * z;
        return [x * (1 - 0.24 * z), y * (height < 0 ? 0.06 : 1) + curve / (top ? 0.022 : 0.014), z];
      });
  }

  const wings = [], lids = [];
  for (const side of [-1, 1]) {
    const eye = joint(head, side * 0.055, 0.008, -0.096);
    eye.rotation.y = -side * 0.47;
    form(eye, eyes, [0, 0, 0], [0.0123, 0.0143, 0.0087], 20);
    form(eye, shine, [0.003, 0.005, -0.0075], [0.003, 0.003, 0.0017], 10);
    lids.push(eye);

    // Webbed toes, slightly upturned and splayed apart in a seated pose.
    const foot = form(root, amber, [side * 0.06, 0, -0.087], [0.039, 0.029, 0.061], 28,
      (x, y, z, c) => {
        c.setHex(0xffae29);
        const web = smooth(-0.1, -0.72, z);
        return [x * (1 - 0.32 * z), y, z - web * 0.11 * Math.cos(8 * x)];
      });
    foot.rotation.set(0.25, -side * 0.21, 0, 'YXZ');
    foot.position.y = -new THREE.Box3().setFromObject(foot, true).min.y;

    const shoulder = joint(body, side * 0.112, 0.197, -0.007);
    const wing = form(shoulder, skin, [side * 0.013, -0.061, 0.023], [0.033, 0.087, 0.087], 24,
      (x, y, z, c) => {
        c.copy(shade).lerp(cream, smooth(-0.82, 0.45, y - z * 0.24));
        return [x * (1 - 0.28 * z), y * (1 - 0.38 * z) - 0.22 * z, z];
      });
    down(wing);
    wings.push(shoulder);
  }

  function update(t, dt, { joy = 0, gaze = 0, nuzzle = 0 } = {}) {
    const happy = clamp(joy);
    const puff = Math.sin(t * 2.85);
    const wiggle = Math.sin(t * 15.5) * happy;
    const look = noise1(0.79 * t + 2, 64);
    body.scale.y = 1 + 0.009 * puff + 0.025 * wiggle;
    body.rotation.z = 0.014 * look + 0.044 * wiggle - 0.20 * nuzzle;
    head.rotation.set(
      0.155 + 0.047 * noise1(t * 0.8, 73) + 0.09 * happy,
      -0.24 + 0.11 * look - 0.26 * clamp(gaze, -1, 1),
      -0.12 + 0.076 * noise1(t * 0.57, 17) - 0.05 * wiggle, 'YXZ'
    );
    const cycle = (t + 1.6) % 8.9;
    const blink = Math.min(Math.abs(cycle - 3.47), Math.abs(cycle - 7.68), Math.abs(cycle - 8.01));
    for (let i = 0; i < 2; i++) {
      lids[i].scale.y = 0.07 + 0.93 * smooth(0.018, 0.117, blink) * (1 - nuzzle);
      wings[i].rotation.z = (2 * i - 1) * (0.045 + puff * 0.018 + happy * 0.96 + wiggle * 0.2);
    }
  }

  update(0, 0);
  return { root, update };
}
