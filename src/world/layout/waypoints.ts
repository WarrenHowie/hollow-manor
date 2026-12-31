import type { FloorNumber, WaypointNode } from '../../core/types.ts';

/**
 * Stage 4 Expanded 4-Floor + Enclosed Backyard Navigation Graph (~128 waypoints).
 * - Connects B1, 1F Main House, 1F Foggy Backyard, 2F Living + Servant Wall Cavity, and 3F Attic Wings.
 * - Wires `shortcutId` onto gated shortcut nodes (boarded doors, secret doors, 3F plank bridge, B1 sewer)
 *   so Stalker A* automatically respects closed/open barriers!
 * - Every edge is strictly clear of permanent walls & furniture for Stalker radius 0.42m.
 */
export function createWaypoints(): WaypointNode[] {
  const nodes: WaypointNode[] = [];
  const byId = new Map<string, WaypointNode>();

  const add = (
    id: string,
    floor: FloorNumber,
    room: string,
    x: number,
    y: number,
    z: number,
    opts?: {
      doorId?: string;
      shortcutId?: string;
      isStair?: boolean;
      stalkerSpawnCandidate?: boolean;
    }
  ) => {
    const node: WaypointNode = {
      id,
      floor,
      room,
      x,
      y,
      z,
      neighbors: [],
      ...opts,
    };
    nodes.push(node);
    byId.set(id, node);
  };

  const link = (aId: string, bId: string) => {
    const a = byId.get(aId);
    const b = byId.get(bId);
    if (!a || !b) {
      throw new Error(`Invalid waypoint link: ${aId} <-> ${bId}`);
    }
    if (!a.neighbors.includes(bId)) a.neighbors.push(bId);
    if (!b.neighbors.includes(aId)) b.neighbors.push(aId);
  };

  // =========================================================================
  // B1 BASEMENT (y = -4.0)
  // =========================================================================
  add('wp_b1_dungeon_n', 0, 'B1 旧地牢', -16.1, -4.0, -8.8);
  add('wp_b1_dungeon_ne', 0, 'B1 旧地牢', -14.1, -4.0, -8.6);
  add('wp_b1_dungeon_c', 0, 'B1 旧地牢', -13.6, -4.0, -1.0);
  add('wp_b1_dungeon_mid', 0, 'B1 旧地牢', -14.8, -4.0, -1.0);
  add('wp_b1_dungeon_e', 0, 'B1 旧地牢', -10.5, -4.0, 0.0);
  add('wp_b1_dungeon_door', 0, 'B1 旧地牢', -8.0, -4.0, 0.0, { doorId: 'door_b1_dungeon_crypt' });

  add('wp_b1_laundry_n', 0, 'B1 洗衣与酒窖', -13.0, -4.0, 3.0);
  add('wp_b1_laundry_e', 0, 'B1 洗衣与酒窖', -9.6, -4.0, 2.8);
  add('wp_b1_laundry_mid', 0, 'B1 洗衣与酒窖', -13.2, -4.0, 7.2);
  add('wp_b1_laundry_s', 0, 'B1 洗衣与酒窖', -15.0, -4.0, 10.6);
  add('wp_b1_laundry_door', 0, 'B1 洗衣与酒窖', -8.0, -4.0, 2.8, { doorId: 'door_b1_laundry_crypt' });

  add('wp_b1_crypt_w', 0, 'B1 中央石柱拱廊', -6.6, -4.0, 0.0);
  add('wp_b1_crypt_sw', 0, 'B1 中央石柱拱廊', -6.6, -4.0, 2.8);
  add('wp_b1_crypt_c', 0, 'B1 中央石柱拱廊', -2.0, -4.0, -0.4);
  add('wp_b1_crypt_s', 0, 'B1 中央石柱拱廊', 0.0, -4.0, 2.8);
  add('wp_b1_crypt_e', 0, 'B1 中央石柱拱廊', 2.8, -4.0, 0.4);

  add('wp_b1_vault_door', 0, 'B1 保险箱秘室', -2.0, -4.0, -2.0, { doorId: 'door_b1_vault_crypt' });
  add('wp_b1_vault_c', 0, 'B1 保险箱秘室', -2.0, -4.0, -5.8);

  add('wp_b1_sewer_door', 0, 'B1 排水暗渠', 0.0, -4.0, 4.0, { doorId: 'door_b1_crypt_sewer' });
  add('wp_b1_sewer_entry', 0, 'B1 排水暗渠', 0.0, -4.0, 5.6);
  add('wp_b1_sewer_mid', 0, 'B1 排水暗渠', 0.0, -4.0, 8.8, { shortcutId: 'steam_valve_b1' });
  add('wp_b1_sewer_exit', 0, 'B1 排水暗渠', 0.0, -4.0, 12.2, { shortcutId: 'sewer_gate_b1' });

  add('wp_b1_boiler_door', 0, 'B1 高压锅炉房', 4.0, -4.0, 0.4, { doorId: 'door_b1_boiler_crypt' });
  add('wp_b1_boiler_w', 0, 'B1 高压锅炉房', 6.8, -4.0, 0.4);
  add('wp_b1_boiler_c', 0, 'B1 高压锅炉房', 10.0, -4.0, -4.5);
  add('wp_b1_boiler_valve', 0, 'B1 高压锅炉房', 14.2, -4.0, -4.2);
  add('wp_b1_boiler_shed_entry', 0, 'B1 高压锅炉房', 13.4, -4.0, -9.2);

  add('wp_b1_coal_n', 0, 'B1 车库检修地沟', 10.0, -4.0, 2.0);
  add('wp_b1_coal_mid', 0, 'B1 车库检修地沟', 9.2, -4.0, 7.6);
  add('wp_b1_coal_s', 0, 'B1 车库检修地沟', 12.2, -4.0, 10.8);
  add('wp_b1_east_stair_bot', 0, 'B1 车库检修地沟', 16.0, -4.0, 10.2, { isStair: true });

  // B1 -> 1F Stairway Intermediate & Exact Top Nodes (3 staircases)
  add('wp_stair_b1_1f_east_mid', 0, '1F 老车库', 16.0, -2.0, 6.6, { isStair: true });
  add('wp_stair_b1_1f_east_lip', 1, '1F 老车库', 16.0, 0.0, 3.55, { isStair: true });

  add('wp_stair_b1_1f_west_bot', 0, 'B1 旧地牢', -16.1, -4.0, -8.2, { isStair: true });
  add('wp_stair_b1_1f_west_mid', 0, '1F 西冷库暗阶', -16.1, -2.0, -5.0, { isStair: true });
  add('wp_stair_b1_1f_west_lip', 1, '1F 西冷库暗阶', -16.1, 0.0, -1.95, {
    isStair: true,
    shortcutId: 'secret_fireplace_1f',
  });

  add('wp_stair_b1_1f_shed_bot', 0, 'B1 后院暗阶通道', 13.4, -4.0, -10.4, { isStair: true });
  add('wp_stair_b1_1f_shed_mid', 0, 'B1 后院暗阶通道', 13.4, -2.0, -13.3, {
    isStair: true,
    shortcutId: 'boarded_shed_cellar',
  });
  add('wp_stair_b1_1f_shed_lip', 1, '1F 后院工具棚', 13.4, 0.0, -16.25, {
    isStair: true,
    shortcutId: 'boarded_shed_cellar',
  });

  // =========================================================================
  // 1F MAIN HOUSE & ENCLOSED BACKYARD (y = 0.0)
  // =========================================================================
  add('wp_1f_foyer_spawn', 1, '1F 大门前厅', 0.0, 0.0, 10.2);
  add('wp_1f_foyer_exit', 1, '1F 大门前厅', 0.0, 0.0, 12.2);
  add('wp_1f_foyer_mid', 1, '1F 挑空中央大厅', 0.0, 0.0, 5.2);
  add('wp_1f_foyer_c', 1, '1F 挑空中央大厅', 0.0, 0.0, 0.0);
  add('wp_1f_foyer_n', 1, '1F 挑空中央大厅', 0.0, 0.0, -6.5);
  add('wp_1f_foyer_nw', 1, '1F 挑空中央大厅', -5.4, 0.0, -5.5);
  add('wp_1f_foyer_ne', 1, '1F 挑空中央大厅', 5.2, 0.0, -5.0);
  add('wp_1f_foyer_sw', 1, '1F 挑空中央大厅', -6.8, 0.0, 6.5);
  add('wp_1f_foyer_se', 1, '1F 挑空中央大厅', 6.8, 0.0, 7.2);

  // 1F West Wing (Dining + Kitchen + Cold Pantry Stairhead)
  add('wp_1f_dining_door', 1, '1F 大餐厅', -10.0, 0.0, -5.5, { doorId: 'door_1f_dining_foyer' });
  add('wp_1f_dining_e', 1, '1F 大餐厅', -11.0, 0.0, -5.5);
  add('wp_1f_dining_ne', 1, '1F 大餐厅', -11.0, 0.0, -7.6);
  add('wp_1f_dining_n', 1, '1F 大餐厅', -13.4, 0.0, -7.8);
  add('wp_1f_dining_se', 1, '1F 大餐厅', -11.2, 0.0, -2.6);
  add('wp_1f_dining_sc', 1, '1F 大餐厅', -12.6, 0.0, -2.6);
  add('wp_1f_dining_s', 1, '1F 大餐厅', -12.6, 0.0, -0.4);
  add('wp_1f_fireplace_door', 1, '1F 大餐厅', -14.6, 0.0, -0.4, { shortcutId: 'secret_fireplace_1f' });
  add('wp_1f_pantry_stair_top', 1, '1F 西冷库暗阶', -16.1, 0.0, -0.4, {
    isStair: true,
    shortcutId: 'secret_fireplace_1f',
  });

  add('wp_1f_kitchen_dining_door', 1, '1F 屠宰厨房', -12.4, 0.0, 2.0, { doorId: 'door_1f_kitchen_dining' });
  add('wp_1f_kitchen_n', 1, '1F 屠宰厨房', -12.4, 0.0, 4.4);
  add('wp_1f_kitchen_e', 1, '1F 屠宰厨房', -11.2, 0.0, 6.5);
  add('wp_1f_kitchen_door', 1, '1F 屠宰厨房', -10.0, 0.0, 6.5, { doorId: 'door_1f_kitchen_foyer' });
  add('wp_1f_kitchen_se', 1, '1F 屠宰厨房', -11.4, 0.0, 10.6);
  add('wp_1f_kitchen_s', 1, '1F 屠宰厨房', -14.0, 0.0, 10.6);

  // 1F East Wing (Chapel + Old Garage + East B1 Stairhead)
  add('wp_1f_chapel_door', 1, '1F 东礼拜堂', 10.0, 0.0, -5.0, { doorId: 'door_1f_chapel_foyer' });
  add('wp_1f_chapel_mid', 1, '1F 东礼拜堂', 11.6, 0.0, -5.0);
  add('wp_1f_chapel_n', 1, '1F 东礼拜堂', 11.6, 0.0, -7.2);
  add('wp_1f_chapel_ne', 1, '1F 东礼拜堂', 15.0, 0.0, -7.2);
  add('wp_1f_chapel_s', 1, '1F 东礼拜堂', 12.2, 0.0, 0.4);

  add('wp_1f_garage_chapel_door', 1, '1F 老车库', 12.2, 0.0, 2.0, { doorId: 'door_1f_garage_chapel' });
  add('wp_1f_garage_n', 1, '1F 老车库', 13.6, 0.0, 2.9);
  add('wp_1f_east_stair_top', 1, '1F 老车库', 16.0, 0.0, 2.9, { isStair: true });
  add('wp_1f_garage_door', 1, '1F 老车库', 10.0, 0.0, 7.2, { doorId: 'door_1f_garage_foyer' });
  add('wp_1f_garage_mid', 1, '1F 老车库', 13.5, 0.0, 7.2);

  // 1F Enclosed Foggy Backyard (North of z = -10.0)
  add('wp_1f_yard_door', 1, '1F 迷雾后院', 0.0, 0.0, -10.0, { shortcutId: 'boarded_backyard_door' });
  add('wp_1f_yard_c', 1, '1F 迷雾后院', 0.0, 0.0, -12.6);
  add('wp_1f_yard_gate', 1, '1F 迷雾后院', 0.0, 0.0, -16.4);
  add('wp_1f_yard_sw', 1, '1F 迷雾后院', -4.5, 0.0, -11.8);
  add('wp_1f_yard_w', 1, '1F 迷雾后院', -8.2, 0.0, -14.0);
  add('wp_1f_greenhouse', 1, '1F 荒废玻璃花房', -14.4, 0.0, -14.0);
  add('wp_1f_yard_e', 1, '1F 迷雾后院', 7.4, 0.0, -14.2);
  add('wp_1f_shed_door', 1, '1F 后院工具棚', 10.0, 0.0, -14.2, { doorId: 'door_1f_shed_yard' });
  add('wp_1f_shed_mid', 1, '1F 后院工具棚', 11.1, 0.0, -14.2);
  add('wp_1f_shed_n', 1, '1F 后院工具棚', 11.1, 0.0, -16.9);
  add('wp_1f_shed_stair_top', 1, '1F 后院工具棚', 13.4, 0.0, -16.9, {
    isStair: true,
    shortcutId: 'boarded_shed_cellar',
  });

  // 1F -> 2F Twin Staircases (West Servant & East Grand)
  add('wp_1f_wstair_bot', 1, '1F-2F 西仆人楼梯', -8.2, 0.0, 2.2, { isStair: true });
  add('wp_1f_wstair_mid', 1, '1F-2F 西仆人楼梯', -8.2, 2.0, -2.5, { isStair: true });
  add('wp_1f_wstair_lip', 2, '1F-2F 西仆人楼梯', -8.2, 4.0, -6.55, { isStair: true });

  add('wp_1f_estair_bot', 1, '1F-2F 东主楼梯', 7.7, 0.0, 2.2, { isStair: true });
  add('wp_1f_estair_mid', 1, '1F-2F 东主楼梯', 7.7, 2.0, -2.5, { isStair: true });
  add('wp_1f_estair_lip', 2, '1F-2F 东主楼梯', 7.7, 4.0, -6.55, { isStair: true });

  // =========================================================================
  // 2F LIVING LAYER & SERVANT WALL CAVITY (y = 4.0)
  // =========================================================================
  add('wp_2f_north_w', 2, '2F 北回廊', -8.2, 4.0, -7.8, { isStair: true });
  add('wp_2f_north_c', 2, '2F 北回廊', -1.0, 4.0, -7.8);
  add('wp_2f_north_e', 2, '2F 北回廊', 7.7, 4.0, -7.8, { isStair: true, stalkerSpawnCandidate: true });
  add('wp_2f_gallery_c', 2, '2F 中央挑空回廊', 0.4, 4.0, 2.6);
  add('wp_2f_gallery_w', 2, '2F 中央挑空回廊', -6.8, 4.0, 6.0);
  add('wp_2f_gallery_e', 2, '2F 中央挑空回廊', 7.2, 4.0, 6.5);

  // 2F West Wing (Master Bedroom + Nursery)
  add('wp_2f_master_door', 2, '2F 主卧室', -10.0, 4.0, 6.0, { doorId: 'door_2f_master_gallery' });
  add('wp_2f_master_c', 2, '2F 主卧室', -12.6, 4.0, 5.4);
  add('wp_2f_master_sw', 2, '2F 主卧室', -12.0, 4.0, 11.4);
  add('wp_2f_nursery_door', 2, '2F 诡异育儿室', -13.6, 4.0, 2.0, { doorId: 'door_2f_nursery_master' });
  add('wp_2f_nursery_c', 2, '2F 诡异育儿室', -12.5, 4.0, -1.6, { stalkerSpawnCandidate: true });
  add('wp_2f_nursery_nw', 2, '2F 诡异育儿室', -12.5, 4.0, -7.2, { stalkerSpawnCandidate: true });

  // 2F Servant Wall Cavity (West Wardrobe Secret Door -> 20m Cavity -> Study South)
  add('wp_2f_cavity_door_w', 2, '2F 仆人夹墙秘道', -10.0, 4.0, 12.6, {
    shortcutId: 'secret_wardrobe_cavity_2f',
  });
  add('wp_2f_cavity_mid', 2, '2F 仆人夹墙秘道', 0.0, 4.0, 12.0);
  add('wp_2f_cavity_east', 2, '2F 仆人夹墙秘道', 10.0, 4.0, 12.4);

  // 2F East Wing (Grand Study + Secret Room + Bathroom/Trophy Room)
  add('wp_2f_study_door', 2, '2F 大书房', 10.0, 4.0, 6.5, { doorId: 'door_2f_study_gallery' });
  add('wp_2f_study_c', 2, '2F 大书房', 12.9, 4.0, 6.5);
  add('wp_2f_study_n', 2, '2F 大书房', 12.9, 4.0, 3.2);
  add('wp_2f_study_w', 2, '2F 大书房', 10.9, 4.0, 6.5);
  add('wp_2f_study_sw', 2, '2F 大书房', 10.9, 4.0, 11.4);
  add('wp_2f_study_s', 2, '2F 大书房', 12.4, 4.0, 11.4);
  add('wp_2f_bookcase_door', 2, '2F 书柜暗室', 14.0, 4.0, 6.5, { shortcutId: 'secret_bookcase_2f' });
  add('wp_2f_secret_room', 2, '2F 书柜暗室', 15.6, 4.0, 6.5, { shortcutId: 'secret_bookcase_2f' });

  add('wp_2f_trophy_study_door', 2, '2F 浴室与藏品室', 12.0, 4.0, 2.0, { doorId: 'door_2f_trophy_study' });
  add('wp_2f_trophy_s', 2, '2F 浴室与藏品室', 12.0, 4.0, 0.2);
  add('wp_2f_trophy_mid', 2, '2F 浴室与藏品室', 14.8, 4.0, -4.0, { stalkerSpawnCandidate: true });
  add('wp_2f_trophy_n', 2, '2F 浴室与藏品室', 14.6, 4.0, -8.4);
  add('wp_2f_trophy_door_n', 2, '2F 浴室与藏品室', 10.0, 4.0, -8.4, { doorId: 'door_2f_trophy_north' });

  // 2F -> 3F Staircases (West Main Attic + East Boarded Narrow Stair)
  add('wp_2f_3f_wstair_bot', 2, '2F-3F 西阁楼楼梯', -4.4, 4.0, -7.8, { isStair: true });
  add('wp_2f_3f_wstair_mid', 2, '2F-3F 西阁楼楼梯', -4.4, 6.0, -3.2, { isStair: true });
  add('wp_2f_3f_wstair_lip', 3, '2F-3F 西阁楼楼梯', -4.4, 8.0, 0.85, { isStair: true });

  add('wp_2f_3f_estair_bot', 2, '2F 浴室与藏品室', 11.9, 4.0, -0.3, {
    isStair: true,
    shortcutId: 'boarded_east_attic',
  });
  add('wp_2f_3f_estair_mid', 2, '2F 浴室与藏品室', 11.9, 6.0, -4.2, {
    isStair: true,
    shortcutId: 'boarded_east_attic',
  });
  add('wp_2f_3f_estair_lip', 3, '3F 东翼配电室', 11.9, 8.0, -7.25, {
    isStair: true,
    shortcutId: 'boarded_east_attic',
  });

  // =========================================================================
  // 3F ATTIC WINGS & COLLAPSED CHASM (y = 8.0)
  // =========================================================================
  add('wp_3f_wstair_top', 3, '3F 西翼钟楼阁楼', -4.4, 8.0, 2.4, { isStair: true });
  add('wp_3f_west_c', 3, '3F 西翼钟楼阁楼', -8.4, 8.0, 2.4);
  add('wp_3f_west_n', 3, '3F 西翼钟楼阁楼', -8.4, 8.0, -8.4, { stalkerSpawnCandidate: true });
  add('wp_3f_west_nw', 3, '3F 西翼钟楼阁楼', -14.4, 8.0, -5.5, { stalkerSpawnCandidate: true });
  add('wp_3f_west_s', 3, '3F 西翼钟楼阁楼', -12.6, 8.0, 8.6);

  add('wp_3f_west_bridge_door', 3, '3F 西翼钟楼阁楼', -3.0, 8.0, 2.4, { doorId: 'door_3f_west_bridge' });
  add('wp_3f_bridge_nw', 3, '3F 北侧连廊', -2.0, 8.0, -8.4);
  add('wp_3f_bridge_n', 3, '3F 北侧连廊', -0.4, 8.0, -5.5);
  add('wp_3f_bridge_mid', 3, '3F 北侧连廊', 0.6, 8.0, -2.0);
  add('wp_3f_bridge_rim', 3, '3F 北侧连廊', 0.6, 8.0, 2.6);
  add('wp_3f_plank_vault', 3, '3F 断桥阁楼秘库', 0.6, 8.0, 11.2, { shortcutId: 'plank_bridge_3f' });

  add('wp_3f_elec_door', 3, '3F 东翼配电室', 5.0, 8.0, -2.0, { doorId: 'door_3f_elec_west' });
  add('wp_3f_elec_w', 3, '3F 东翼配电室', 8.2, 8.0, -2.0, { stalkerSpawnCandidate: true });
  add('wp_3f_elec_sw', 3, '3F 东翼配电室', 8.2, 8.0, 1.5);
  add('wp_3f_elec_nw', 3, '3F 东翼配电室', 8.2, 8.0, -7.8);
  add('wp_3f_elec_breaker', 3, '3F 东翼配电室', 15.2, 8.0, 1.5, { stalkerSpawnCandidate: true });
  add('wp_3f_elec_n', 3, '3F 东翼配电室', 11.9, 8.0, -8.4, { isStair: true });
  add('wp_3f_elec_chute', 3, '3F 东翼配电室', 15.2, 8.0, -8.2);
  add('wp_3f_elec_s', 3, '3F 东翼配电室', 12.2, 8.0, 8.6);

  // =========================================================================
  // BIDIRECTIONAL EDGES (100% clear of all walls, pillars, and props)
  // =========================================================================
  // B1 edges (route clear of slope_b1_to_1f_west x[-17.4,-14.8] z[-8.0,-2.0])
  link('wp_b1_dungeon_n', 'wp_stair_b1_1f_west_bot');
  link('wp_b1_dungeon_n', 'wp_b1_dungeon_ne');
  link('wp_b1_dungeon_ne', 'wp_b1_dungeon_c');
  link('wp_b1_dungeon_c', 'wp_b1_dungeon_mid');
  link('wp_b1_dungeon_c', 'wp_b1_dungeon_e');
  link('wp_b1_dungeon_mid', 'wp_b1_dungeon_e');
  link('wp_b1_dungeon_e', 'wp_b1_dungeon_door');
  link('wp_b1_dungeon_door', 'wp_b1_crypt_w');
  link('wp_b1_dungeon_mid', 'wp_b1_laundry_n');
  link('wp_b1_laundry_n', 'wp_b1_laundry_mid');
  link('wp_b1_laundry_mid', 'wp_b1_laundry_s');
  link('wp_b1_laundry_n', 'wp_b1_laundry_e');
  link('wp_b1_laundry_e', 'wp_b1_laundry_door');
  link('wp_b1_laundry_door', 'wp_b1_crypt_sw');

  link('wp_b1_crypt_w', 'wp_b1_crypt_sw');
  link('wp_b1_crypt_w', 'wp_b1_crypt_c');
  link('wp_b1_crypt_sw', 'wp_b1_crypt_s');
  link('wp_b1_crypt_c', 'wp_b1_crypt_s');
  link('wp_b1_crypt_c', 'wp_b1_crypt_e');
  link('wp_b1_crypt_c', 'wp_b1_vault_door');
  link('wp_b1_vault_door', 'wp_b1_vault_c');
  link('wp_b1_crypt_s', 'wp_b1_sewer_door');
  link('wp_b1_sewer_door', 'wp_b1_sewer_entry');
  link('wp_b1_sewer_entry', 'wp_b1_sewer_mid');
  link('wp_b1_sewer_mid', 'wp_b1_sewer_exit');
  link('wp_b1_crypt_e', 'wp_b1_boiler_door');

  link('wp_b1_boiler_door', 'wp_b1_boiler_w');
  link('wp_b1_boiler_w', 'wp_b1_boiler_c');
  link('wp_b1_boiler_c', 'wp_b1_boiler_valve');
  link('wp_b1_boiler_c', 'wp_b1_boiler_shed_entry');
  link('wp_b1_boiler_shed_entry', 'wp_stair_b1_1f_shed_bot');
  link('wp_b1_boiler_w', 'wp_b1_coal_n');
  link('wp_b1_coal_n', 'wp_b1_coal_mid');
  link('wp_b1_coal_mid', 'wp_b1_coal_s');
  link('wp_b1_coal_s', 'wp_b1_east_stair_bot');

  // B1 <-> 1F Stair edges
  link('wp_b1_east_stair_bot', 'wp_stair_b1_1f_east_mid');
  link('wp_stair_b1_1f_east_mid', 'wp_stair_b1_1f_east_lip');
  link('wp_stair_b1_1f_east_lip', 'wp_1f_east_stair_top');

  link('wp_stair_b1_1f_west_bot', 'wp_stair_b1_1f_west_mid');
  link('wp_stair_b1_1f_west_mid', 'wp_stair_b1_1f_west_lip');
  link('wp_stair_b1_1f_west_lip', 'wp_1f_pantry_stair_top');
  link('wp_1f_pantry_stair_top', 'wp_1f_fireplace_door');
  link('wp_1f_fireplace_door', 'wp_1f_dining_s');

  link('wp_stair_b1_1f_shed_bot', 'wp_stair_b1_1f_shed_mid');
  link('wp_stair_b1_1f_shed_mid', 'wp_stair_b1_1f_shed_lip');
  link('wp_stair_b1_1f_shed_lip', 'wp_1f_shed_stair_top');
  link('wp_1f_shed_stair_top', 'wp_1f_shed_n');
  link('wp_1f_shed_n', 'wp_1f_shed_mid');

  // 1F Foyer & Wings edges
  link('wp_1f_foyer_exit', 'wp_1f_foyer_spawn');
  link('wp_1f_foyer_spawn', 'wp_1f_foyer_mid');
  link('wp_1f_foyer_mid', 'wp_1f_foyer_c');
  link('wp_1f_foyer_c', 'wp_1f_foyer_n');
  link('wp_1f_foyer_n', 'wp_1f_foyer_nw');
  link('wp_1f_foyer_n', 'wp_1f_foyer_ne');
  link('wp_1f_foyer_mid', 'wp_1f_foyer_sw');
  link('wp_1f_foyer_mid', 'wp_1f_foyer_se');
  link('wp_1f_foyer_sw', 'wp_1f_wstair_bot');
  link('wp_1f_foyer_se', 'wp_1f_estair_bot');
  link('wp_1f_foyer_c', 'wp_1f_wstair_bot');
  link('wp_1f_foyer_c', 'wp_1f_estair_bot');

  link('wp_1f_foyer_nw', 'wp_1f_dining_door');
  link('wp_1f_dining_door', 'wp_1f_dining_e');
  link('wp_1f_dining_e', 'wp_1f_dining_ne');
  link('wp_1f_dining_ne', 'wp_1f_dining_n');
  link('wp_1f_dining_e', 'wp_1f_dining_se');
  link('wp_1f_dining_se', 'wp_1f_dining_sc');
  link('wp_1f_dining_sc', 'wp_1f_dining_s');
  link('wp_1f_dining_s', 'wp_1f_kitchen_dining_door');
  link('wp_1f_kitchen_dining_door', 'wp_1f_kitchen_n');
  link('wp_1f_kitchen_n', 'wp_1f_kitchen_e');
  link('wp_1f_kitchen_e', 'wp_1f_kitchen_door');
  link('wp_1f_kitchen_door', 'wp_1f_foyer_sw');
  link('wp_1f_kitchen_e', 'wp_1f_kitchen_se');
  link('wp_1f_kitchen_se', 'wp_1f_kitchen_s');

  link('wp_1f_foyer_ne', 'wp_1f_chapel_door');
  link('wp_1f_chapel_door', 'wp_1f_chapel_mid');
  link('wp_1f_chapel_mid', 'wp_1f_chapel_n');
  link('wp_1f_chapel_n', 'wp_1f_chapel_ne');
  link('wp_1f_chapel_mid', 'wp_1f_chapel_s');
  link('wp_1f_chapel_s', 'wp_1f_garage_chapel_door');
  link('wp_1f_garage_chapel_door', 'wp_1f_garage_n');
  link('wp_1f_garage_n', 'wp_1f_east_stair_top');
  link('wp_1f_garage_n', 'wp_1f_garage_mid');
  link('wp_1f_garage_mid', 'wp_1f_garage_door');
  link('wp_1f_garage_door', 'wp_1f_foyer_se');

  // 1F Backyard edges
  link('wp_1f_foyer_n', 'wp_1f_yard_door');
  link('wp_1f_yard_door', 'wp_1f_yard_c');
  link('wp_1f_yard_c', 'wp_1f_yard_gate');
  link('wp_1f_yard_c', 'wp_1f_yard_sw');
  link('wp_1f_yard_sw', 'wp_1f_yard_w');
  link('wp_1f_yard_w', 'wp_1f_greenhouse');
  link('wp_1f_yard_c', 'wp_1f_yard_e');
  link('wp_1f_yard_e', 'wp_1f_shed_door');
  link('wp_1f_shed_door', 'wp_1f_shed_mid');

  // 1F <-> 2F Twin Stair edges
  link('wp_1f_wstair_bot', 'wp_1f_wstair_mid');
  link('wp_1f_wstair_mid', 'wp_1f_wstair_lip');
  link('wp_1f_wstair_lip', 'wp_2f_north_w');

  link('wp_1f_estair_bot', 'wp_1f_estair_mid');
  link('wp_1f_estair_mid', 'wp_1f_estair_lip');
  link('wp_1f_estair_lip', 'wp_2f_north_e');

  // 2F edges
  link('wp_2f_north_w', 'wp_2f_3f_wstair_bot');
  link('wp_2f_3f_wstair_bot', 'wp_2f_north_c');
  link('wp_2f_north_c', 'wp_2f_north_e');
  link('wp_2f_north_c', 'wp_2f_gallery_c');
  link('wp_2f_gallery_c', 'wp_2f_gallery_w');
  link('wp_2f_gallery_c', 'wp_2f_gallery_e');
  link('wp_2f_gallery_w', 'wp_2f_gallery_e');

  link('wp_2f_gallery_w', 'wp_2f_master_door');
  link('wp_2f_master_door', 'wp_2f_master_c');
  link('wp_2f_master_c', 'wp_2f_master_sw');
  link('wp_2f_master_c', 'wp_2f_nursery_door');
  link('wp_2f_nursery_door', 'wp_2f_nursery_c');
  link('wp_2f_nursery_c', 'wp_2f_nursery_nw');

  link('wp_2f_master_sw', 'wp_2f_cavity_door_w');
  link('wp_2f_cavity_door_w', 'wp_2f_cavity_mid');
  link('wp_2f_cavity_mid', 'wp_2f_cavity_east');
  link('wp_2f_cavity_east', 'wp_2f_study_s');

  link('wp_2f_gallery_e', 'wp_2f_study_door');
  link('wp_2f_study_door', 'wp_2f_study_w');
  link('wp_2f_study_w', 'wp_2f_study_c');
  link('wp_2f_study_w', 'wp_2f_study_sw');
  link('wp_2f_study_sw', 'wp_2f_study_s');
  link('wp_2f_study_c', 'wp_2f_study_n');
  link('wp_2f_study_n', 'wp_2f_trophy_study_door');
  link('wp_2f_study_c', 'wp_2f_bookcase_door');
  link('wp_2f_bookcase_door', 'wp_2f_secret_room');
  link('wp_2f_trophy_study_door', 'wp_2f_trophy_s');
  link('wp_2f_trophy_s', 'wp_2f_trophy_mid');
  link('wp_2f_trophy_mid', 'wp_2f_trophy_n');
  link('wp_2f_trophy_n', 'wp_2f_trophy_door_n');
  link('wp_2f_trophy_door_n', 'wp_2f_north_e');

  // 2F <-> 3F Stair edges
  link('wp_2f_3f_wstair_bot', 'wp_2f_3f_wstair_mid');
  link('wp_2f_3f_wstair_mid', 'wp_2f_3f_wstair_lip');
  link('wp_2f_3f_wstair_lip', 'wp_3f_wstair_top');

  link('wp_2f_trophy_s', 'wp_2f_3f_estair_bot');
  link('wp_2f_3f_estair_bot', 'wp_2f_3f_estair_mid');
  link('wp_2f_3f_estair_mid', 'wp_2f_3f_estair_lip');
  link('wp_2f_3f_estair_lip', 'wp_3f_elec_n');

  // 3F edges
  link('wp_3f_wstair_top', 'wp_3f_west_c');
  link('wp_3f_wstair_top', 'wp_3f_west_bridge_door');
  link('wp_3f_west_c', 'wp_3f_west_n');
  link('wp_3f_west_c', 'wp_3f_west_s');
  link('wp_3f_west_n', 'wp_3f_west_nw');
  link('wp_3f_west_n', 'wp_3f_bridge_nw');
  link('wp_3f_bridge_nw', 'wp_3f_bridge_n');

  link('wp_3f_west_bridge_door', 'wp_3f_bridge_rim');
  link('wp_3f_bridge_n', 'wp_3f_bridge_mid');
  link('wp_3f_bridge_mid', 'wp_3f_bridge_rim');
  link('wp_3f_bridge_rim', 'wp_3f_plank_vault');
  link('wp_3f_bridge_mid', 'wp_3f_elec_door');

  link('wp_3f_elec_door', 'wp_3f_elec_w');
  link('wp_3f_elec_w', 'wp_3f_elec_nw');
  link('wp_3f_elec_nw', 'wp_3f_elec_n');
  link('wp_3f_elec_w', 'wp_3f_elec_sw');
  link('wp_3f_elec_sw', 'wp_3f_elec_breaker');
  link('wp_3f_elec_sw', 'wp_3f_elec_s');
  link('wp_3f_elec_n', 'wp_3f_elec_chute');
  link('wp_3f_elec_breaker', 'wp_3f_elec_chute');
  link('wp_3f_elec_breaker', 'wp_3f_elec_s');

  return nodes;
}
