// Shared by the page and by the renderer, so both see the same room.
export const MAT_TOP = 0.07,
  WALL = -4.15,
  DESK = { x0: -5.7, x1: 11, z0: -4.1, z1: 3.75 };
export const PLACE = {
  essay: [-2.55, 1.5, 0.2],
  laptop: [0.95, 0.3, -0.14],
  stack: [3.35, 1.55, -0.2],
  lamp: [3.0, -2.35, 0],
  campus: [-2.75, -1.95, 0],
};
export const STAND_TOP = 0.31,
  CAMPUS_SCALE = 1.03;
// az and el aim the camera, dist and look place it, half is the picture's half height at one unit away
export const VIEW = {
  wide: {
    az: -0.12,
    el: 0.435,
    dist: 24,
    look: [0.35, 2.0, -0.6],
    plate: { x0: -0.72, x1: 0.42, y0: -0.27, y1: 0.31, w: 2736 },
  },
  tall: {
    az: -0.12,
    el: 0.47,
    dist: 30,
    look: [0.2, 1.75, -0.6],
    plate: { x0: -0.215, x1: 0.215, y0: -0.44, y1: 0.42, w: 1130 },
  },
};
/** The fixed camera a picture was rendered from: where it stands and which way it faces. */
export function plateCamera(kind) {
  const v = VIEW[kind],
    ce = Math.cos(v.el),
    out = [Math.sin(v.az) * ce, Math.sin(v.el), Math.cos(v.az) * ce],
    pos = out.map((n, i) => v.look[i] + n * v.dist),
    F = out.map((n) => -n),
    R = [Math.cos(v.az), 0, -Math.sin(v.az)];
  const U = [R[1] * F[2] - R[2] * F[1], R[2] * F[0] - R[0] * F[2], R[0] * F[1] - R[1] * F[0]],
    { x0, x1, y0, y1 } = v.plate;
  const see = (p) => {
    const d = p.map((n, i) => n - pos[i]),
      dot = (q) => d[0] * q[0] + d[1] * q[1] + d[2] * q[2],
      z = dot(F);
    return [dot(R) / z, dot(U) / z, z];
  };
  // the part of the view that each campus picture covers
  const [tx, ty, depth] = see([PLACE.campus[0], STAND_TOP, PLACE.campus[1]]),
    k = 24 / v.dist;
  return {
    ...v,
    pos,
    F,
    R,
    U,
    rect: [x0, y0, x1, y1],
    see,
    campus: { rect: [tx - 0.088 * k, ty - 0.05 * k, tx + 0.088 * k, ty + 0.106 * k], depth },
  };
}
// the part of each room picture that the curtains' picture covers
export const CLOTH = { wide: [0.7168, 0.4161, 0.9561, 0.9273], tall: [0.6971, 0.4968, 0.8391, 0.7722] };
