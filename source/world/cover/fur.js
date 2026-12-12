import * as THREE from 'three';
import { clamp, makeRand, smooth } from '../util.js';

// A small tapered ribbon per hair. Its width faces the camera, but its light
// follows the skin normal. Only the tips catch the extra grazing highlight.
function coatMaterial(skin) {
  const mat = skin.clone();
  mat.name = 'Kitten • silk';
  mat.vertexColors = true;
  mat.side = THREE.FrontSide;
  mat.flatShading = mat.transparent = false;
  mat.depthWrite = true;
  mat.customProgramCacheKey = () => 'kitten-silk';
  mat.onBeforeCompile = shader => {
    shader.vertexShader = /* glsl */`
      attribute vec3 root;
      attribute vec4 strand;
      varying float vNap;
    ` + shader.vertexShader
      .replace('#include <begin_vertex>', /* glsl */`
        float u = position.y;
        vec3 transformed = root + strand.xyz * u + normal * (length(strand.xyz) * 0.38 * u * (1.0 - u));
        vColor.rgb *= 0.85 + 0.34 * u;
        vNap = u;
      `)
      .replace('#include <project_vertex>', /* glsl */`
        vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
        vec3 across = cross(mvPosition.xyz, mat3(modelViewMatrix) * strand.xyz);
        across *= inversesqrt(max(dot(across, across), 1e-12));
        mvPosition.xyz += across * (position.x * strand.w * length(modelViewMatrix[0].xyz));
        gl_Position = projectionMatrix * mvPosition;
      `);
    shader.fragmentShader = 'varying float vNap;\n' + shader.fragmentShader
      .replace('#include <opaque_fragment>', /* glsl */`
        float edge = 1.0 - abs(dot(normal, normalize(vViewPosition)));
        outgoingLight += diffuseColor.rgb * (edge * edge * (0.07 + 0.19 * vNap));
        #include <opaque_fragment>
      `);
  };
  return mat;
}

/** Groom a smooth indexed skin in its own coordinates. No per-frame CPU updates. */
export function groom(skinMesh, { length = 0.015, density = 1, flow = 'head', quality = 'high', mask = null } = {}) {
  const skin = skinMesh.geometry, index = skin.index;
  const { position, normal, color } = skin.attributes;
  if (!index || !normal || length <= 0 || density <= 0) return null;
  const low = quality === 'low';
  const countPerArea = low ? 12500 : quality === 'mid' ? 24500 : 38000;
  const random = makeRand(17317 + position.count);
  const a = new THREE.Vector3(), b = a.clone(), c = a.clone();
  const point = a.clone(), n = a.clone(), comb = a.clone(), tint = a.clone();
  // Stratify the roots by triangle area, including where small triangles
  // cluster at the poles. The cumulative walk is linear in faces + hairs.
  const cumulative = new Float64Array(index.count / 3);
  let area = 0;
  for (let i = 0; i < index.count; i += 3) {
    a.fromBufferAttribute(position, index.getX(i));
    b.fromBufferAttribute(position, index.getX(i + 1)).sub(a);
    c.fromBufferAttribute(position, index.getX(i + 2)).sub(a);
    area += 0.5 * b.cross(c).length();
    cumulative[i / 3] = area;
  }
  const total = Math.min(low ? 24000 : 75000, Math.round(area * density * countPerArea));
  if (!total) return null;
  const roots = new Float32Array(total * 3), strands = new Float32Array(total * 4);
  const normals = new Int16Array(total * 3), colors = new Float32Array(total * 3);
  const halfWidth = (low ? 0.0016 : quality === 'mid' ? 0.00105 : 0.00083) * Math.sqrt(length / 0.015);
  let face = 0, used = 0;
  let ia, ib, ic, r, s;
  const sample = (out, attr) => out.fromBufferAttribute(attr, ia).multiplyScalar(1 - r)
    .addScaledVector(b.fromBufferAttribute(attr, ib), r - s).addScaledVector(c.fromBufferAttribute(attr, ic), s);
  for (let i = 0; i < total; i++) {
    const seek = area * (i + random()) / total;
    while (cumulative[face] <= seek) face++;
    ia = index.getX(3 * face); ib = index.getX(3 * face + 1); ic = index.getX(3 * face + 2);
    r = Math.sqrt(random()); s = r * random();
    sample(point, position);
    const { x, y, z } = point;
    const weight = mask ? clamp(mask(x, y, z)) : 1;
    if (weight <= 0.03 || random() > Math.sqrt(weight)) continue;
    sample(n, normal).normalize();
    let loft = 1;
    if (flow === 'head') {
      // Sweep away from the nose, lifting over the brow and fanning down
      // at each cheek. The long guard hairs break up the lower silhouette.
      const cheek = smooth(0.25, 0.86, Math.abs(n.x)) * smooth(0.38, -0.2, n.y);
      comb.set(n.x * 1.6, smooth(-0.2, 0.4, n.y) * 1.25 - 0.58 - cheek * 0.4, 0.58);
      loft = 0.82 + 0.70 * cheek + 0.2 * Math.max(0, n.y);
    } else if (flow === 'ear') {
      comb.set(n.x * 0.28, 1, 0.08); loft = 0.68;
    } else if (flow === 'paw') {
      comb.set(n.x * 0.22, -1, -0.65); loft = 0.56;
    } else {
      comb.set(n.x * 0.38, -1, 0.42);
    }
    // Nearby roots share a little wave and colour variation. Small individual
    // deviations keep the silhouette from breaking into regular clumps.
    const wave = Math.sin(107 * x + 41 * z + 2 * Math.sin(y * 43)) * Math.cos(77 * y - 65 * z);
    comb.x += 0.18 * wave + (random() - 0.5) * 0.44;
    comb.y += (random() - 0.5) * 0.36;
    comb.z += (random() - 0.5) * 0.4;
    comb.addScaledVector(n, -comb.dot(n)).normalize();
    const size = length * loft * weight * (0.63 + random() * 0.65 + wave * 0.1);
    comb.multiplyScalar(0.68 + 0.35 * random()).addScaledVector(n, 0.47 + 0.34 * random()).normalize().multiplyScalar(size);
    point.toArray(roots, used * 3);
    comb.toArray(strands, used * 4);
    strands[used * 4 + 3] = halfWidth * (0.74 + 0.52 * random()) * Math.sqrt(weight);
    if (color) sample(tint, color); else tint.setScalar(1);
    tint.multiplyScalar(0.94 + random() * 0.13 + 0.03 * wave).toArray(colors, used * 3);
    n.multiplyScalar(32767).toArray(normals, used * 3);
    used++;
  }
  if (!used) return null;
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(low
    ? [-1, 0, 0, 1, 0, 0, 0, 1, 0]
    : [-1, 0, 0, 1, 0, 0, -0.61, 0.48, 0, 0.61, 0.48, 0, 0, 1, 0], 3));
  if (!low) g.setIndex([0, 1, 2, 2, 1, 3, 2, 3, 4]);
  g.instanceCount = used;
  g.setAttribute('root', new THREE.InstancedBufferAttribute(roots.subarray(0, 3 * used), 3));
  g.setAttribute('strand', new THREE.InstancedBufferAttribute(strands.subarray(0, 4 * used), 4));
  g.setAttribute('normal', new THREE.InstancedBufferAttribute(normals.subarray(0, 3 * used), 3, true));
  g.setAttribute('color', new THREE.InstancedBufferAttribute(colors.subarray(0, 3 * used), 3));
  if (!skin.boundingSphere) skin.computeBoundingSphere();
  g.boundingSphere = skin.boundingSphere.clone();
  g.boundingSphere.radius += length * 2.5;
  const fur = new THREE.Mesh(g, coatMaterial(skinMesh.material));
  fur.name = 'Kitten fur • ' + flow;
  fur.userData.keep = true;
  fur.castShadow = fur.receiveShadow = false;
  fur.layers.set(1); // keep the solid skin, not thousands of subpixel strands, in the water reflection
  skinMesh.add(fur);
  return fur;
}
