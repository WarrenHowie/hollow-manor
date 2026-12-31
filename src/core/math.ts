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
    if (z < -10.0) return 'B1 后院暗阶通道';
    if (x < -8.0 && z < 2.0) return 'B1 旧地牢';
    if (x < -8.0) return 'B1 洗衣与酒窖';
    if (x >= 4.0 && z < 2.0) return 'B1 高压锅炉房';
    if (x >= 6.0 && z >= 2.0) return 'B1 车库检修地沟';
    if (z < -2.0) return 'B1 保险箱室';
    if (z >= 4.0) return 'B1 排水暗渠';
    return 'B1 中央石柱拱廊';
  }
  if (floor === 1) {
    if (z < -10.0) {
      if (x < -11.0) return '1F 荒废玻璃花房';
      if (x > 10.0) return '1F 后院工具棚';
      return '1F 迷雾后院';
    }
    if (x <= -14.6 && z < 2.0) return '1F 西冷库暗阶';
    if (x < -10.0 && z < 2.0) return '1F 大餐厅';
    if (x < -10.0) return '1F 屠宰厨房';
    if (x > 10.0 && z < 2.0) return '1F 东礼拜堂';
    if (x > 10.0) return '1F 老车库';
    if (x >= 6.0 && x <= 9.4 && z >= -6.8 && z <= 1.8) return '1F-2F 东主楼梯';
    if (x >= -9.8 && x <= -6.6 && z >= -6.8 && z <= 1.8) return '1F-2F 西仆人楼梯';
    if (z >= 6.5) return '1F 大门前厅';
    return '1F 挑空中央大厅';
  }
  if (floor === 2) {
    if (z >= 11.2 && x >= -10.0 && x <= 10.0) return '2F 仆人夹墙秘道';
    if (x < -10.0 && z < 2.0) return '2F 诡异育儿室';
    if (x < -10.0) return '2F 主卧室';
    if (x >= 14.0 && z >= 2.0 && z <= 10.0) return '2F 书柜暗室';
    if (x > 10.0 && z >= 2.0) return '2F 大书房';
    if (x > 10.0) return '2F 浴室与藏品室';
    if (x >= -6.0 && x <= -2.8 && z >= -7.4 && z <= 1.0) return '2F-3F 西阁楼楼梯';
    if (z < -6.8) return '2F 北回廊';
    return '2F 中央挑空回廊';
  }
  if (x < -3.0) return '3F 西翼钟楼阁楼';
  if (x > 5.0) return '3F 东翼配电室';
  if (z >= 9.4) return '3F 断桥阁楼秘库';
  if (z >= 4.8) return '3F 塌陷断桥深坑';
  return '3F 北侧连廊';
}
