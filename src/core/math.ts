import type { FloorNumber, Vec3Like } from './types';

export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function dist2D(a: Vec3Like, b: Vec3Like): number {
  const dx = a.x - b.x;
  const dz = a.z - b.z;
  return Math.hypot(dx, dz);
}

export function dist3D(a: Vec3Like, b: Vec3Like): number {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  const dz = a.z - b.z;
  return Math.hypot(dx, dy, dz);
}

export function getFloorFromY(y: number): FloorNumber {
  if (y >= 6.0) return 3;
  if (y >= 2.0) return 2;
  if (y >= -2.0) return 1;
  return 0;
}

export function formatFloorLabel(floor: FloorNumber): string {
  return floor === 0 ? 'B1' : `${floor}F`;
}

export function normalizeAngle(rad: number): number {
  let a = rad;
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

export function lerpAngle(a: number, b: number, t: number): number {
  const diff = normalizeAngle(b - a);
  return normalizeAngle(a + diff * t);
}

export function getRoomLabel(floor: FloorNumber, x: number, z: number): string {
  if (floor === 0) {
    if (x >= 8.5 && z >= 1.2) return 'B1 储煤石阶厅';
    if (x >= 4.0 && z < 1.0) return 'B1 锅炉房';
    if (x >= 4.0 && z >= 1.0) return 'B1 储煤石阶厅';
    if (z >= 3.0 && x < 4.0) return 'B1 排水暗渠';
    if (x < -4.0 && z < 3.0) return 'B1 旧地牢';
    return 'B1 中央酒窖';
  }
  if (floor === 1) {
    if (x >= 8.6 && z >= 1.5 && z <= 8.8) return '1F-B1 地下石阶';
    if (x <= -8.8 && z >= -9.5 && z <= -3.0) return '1F-B1 储藏暗阶';
    if (x >= 4.8 && x <= 8.2 && z >= -7.2 && z <= 1.2) return '1F-2F 主楼梯';
    if (x < -4.0 && z >= -2.0) return '1F 厨房';
    if (x < -4.0 && z < -2.0) return '1F 储藏室';
    if (z < -4.0 && x >= -4.0 && x <= 8.0) return '1F 北回廊';
    if (x > 8.0 && z < 1.5) return '1F 东礼拜堂';
    if (x > 8.0) return '1F 东南下地阶口';
    if (z >= 4.0) return '1F 大门前厅';
    return '1F 中央大厅';
  }
  if (floor === 2) {
    if (x >= -8.2 && x <= -4.8 && z >= -7.2 && z <= 1.2) return '2F-3F 阁楼楼梯';
    if (x < -4.0 && z >= 1.0) return '2F 主卧室';
    if (x >= 4.0 && x <= 8.0 && z >= 2.0 && z <= 4.6) return '2F 书柜暗室';
    if (x > 4.0 && z >= 2.0) return '2F 书房';
    if (x > 8.0 && z >= -5.0 && z < 2.0) return '2F 浴室';
    if (z < -7.0) return '2F 北回廊';
    if (x < -8.0 && z < 1.0) return '2F 西走廊';
    return '2F 中央回廊';
  }
  if (x >= 3.0 && z < 1.0) return '3F 配电室';
  if (x >= 3.0 && z >= 1.0) return '3F 阁楼工具区';
  if (x < -5.0 && z >= 1.0) return '3F 楼梯平台';
  return '3F 阁楼杂物间';
}
