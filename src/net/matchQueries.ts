import type { GameMode, VersusRole } from '../core/types.ts';
import type { CoopRoomState, RoomMember } from './protocol.ts';

export interface MatchQueryContext {
  getGameMode: () => GameMode;
  getRoomState: () => CoopRoomState;
}

export interface MatchQueries {
  isMultiplayerMatch: () => boolean;
  isCoopMatch: () => boolean;
  isVersusMatch: () => boolean;
  isCoopHost: () => boolean;
  isCoopGuest: () => boolean;
  isMultiplayerHost: () => boolean;
  isMultiplayerGuest: () => boolean;
  getLocalVersusRole: () => VersusRole | null;
  isLocalVersusStalker: () => boolean;
  isLocalVersusSurvivor: () => boolean;
  getRemoteMember: () => RoomMember | null;
}

export function createMatchQueries(ctx: MatchQueryContext): MatchQueries {
  const isMultiplayerMatch = (): boolean => {
    const mode = ctx.getGameMode();
    return (mode === 'coop' || mode === 'versus') && ctx.getRoomState().inMatch;
  };
  const isCoopMatch = (): boolean =>
    ctx.getGameMode() === 'coop' && ctx.getRoomState().inMatch;
  const isVersusMatch = (): boolean =>
    ctx.getGameMode() === 'versus' && ctx.getRoomState().inMatch;
  const isCoopHost = (): boolean =>
    isCoopMatch() && ctx.getRoomState().role === 'host';
  const isCoopGuest = (): boolean =>
    isCoopMatch() && ctx.getRoomState().role === 'guest';
  const isMultiplayerHost = (): boolean =>
    isMultiplayerMatch() && ctx.getRoomState().role === 'host';
  const isMultiplayerGuest = (): boolean =>
    isMultiplayerMatch() && ctx.getRoomState().role === 'guest';

  const getLocalVersusRole = (): VersusRole | null => {
    const rs = ctx.getRoomState();
    if (ctx.getGameMode() !== 'versus' || !rs.role) return null;
    return rs.role === rs.stalkerSeat ? 'stalker' : 'survivor';
  };
  const isLocalVersusStalker = (): boolean =>
    isVersusMatch() && getLocalVersusRole() === 'stalker';
  const isLocalVersusSurvivor = (): boolean =>
    isVersusMatch() && getLocalVersusRole() === 'survivor';

  const getRemoteMember = (): RoomMember | null => {
    const rs = ctx.getRoomState();
    if (!rs.peerId) return null;
    return rs.members.find((m) => m.peerId !== rs.peerId) ?? null;
  };

  return {
    isMultiplayerMatch,
    isCoopMatch,
    isVersusMatch,
    isCoopHost,
    isCoopGuest,
    isMultiplayerHost,
    isMultiplayerGuest,
    getLocalVersusRole,
    isLocalVersusStalker,
    isLocalVersusSurvivor,
    getRemoteMember,
  };
}
