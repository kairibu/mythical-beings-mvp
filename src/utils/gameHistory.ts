import { getDisplayCardById } from './cardCatalog.js';
import type { TFunction } from 'i18next';
import { localizeCardName } from '../i18n/engineText.js';
import type { PublicMatchEvent } from '@mythicalb/wisdom-duel-engine/competitive';

/** Match event types → message keys, resolved at render time with the caller's `t`. */
const matchEventKeys = {
  draw_knowledge: 'history.drawKnowledge',
  rotate_creature: 'history.rotateCreature',
  summon_knowledge: 'history.summonKnowledge',
  rotate_knowledge: 'history.rotateKnowledge',
  resolve_pending_effect: 'history.resolveEffect',
  end_turn: 'history.endTurn',
  resign: 'history.resign',
  reconnect_window: 'history.reconnectWindow',
  turn_timeout: 'history.turnTimeout',
  timeout: 'history.timeout',
  suspend: 'history.suspend',
  resume: 'history.resume',
} as const satisfies Record<PublicMatchEvent['type'], string>;

export const formatMatchEvent = (type: PublicMatchEvent['type'] | undefined, t: TFunction): string =>
  type ? t(matchEventKeys[type]) : t('history.start');

/**
 * Stable tokens the app pushes into the engine-owned `GameState.log`. The engine log
 * itself stays English (see the engine-text limitation); these tokens are translated
 * at render time so they follow the active language.
 */
const logTokens = {
  '@training.resigned': 'training.concededPractice',
} as const;

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * Rewrites the engine's creature-zone ID in summon sentences into a localized
 * display name. Without a `t` the engine-provided English name is kept.
 */
const localizeTargetName = (target: string, t?: TFunction): string => {
  const card = getDisplayCardById(target);
  if (!card) return target;
  return t ? localizeCardName(t, card.id, card.name) : card.name;
};

const YOU_VERB_FORMS: Record<string, string> = {
  absorbs: 'absorb',
  deals: 'deal',
  discards: 'discard',
  draws: 'draw',
  ends: 'end',
  gains: 'gain',
  has: 'have',
  is: 'are',
  loses: 'lose',
  receives: 'receive',
  rotates: 'rotate',
  selects: 'select',
  starts: 'start',
  plays: 'play',
  summons: 'play',
  takes: 'take',
  uses: 'use',
  wins: 'win',
};

/**
 * Rewrites engine-owned log sentences for display. This is an explicit English-only
 * limitation: the engine emits raw prose instead of structured message IDs, so these
 * regexes only normalise English text and are never a localization contract.
 */
export const formatGameHistoryEntry = (
  log: string,
  playerLabels: Record<string, string> = {},
  t?: TFunction,
) => {
  const token = (logTokens as Record<string, 'training.concededPractice'>)[log];
  if (token) return t ? t(token) : log;
  let formatted = log
    .replace(/^\[(?:Apparition|Appearance|On play)\]\s*/i, 'On play · ')
    .replace(/^\[(?:Final|On final rotation)\]\s*/i, 'On final rotation · ')
    .replace(/^\[[^\]]+\]\s*/, '')
    .replace(/^(.+) summoned (.+) onto (.+)\.$/, (_, actor, card, target) =>
      `${actor} played ${card} on ${localizeTargetName(target, t)}.`)
    .replace(/^(.+) replaced (.+) with (.+) onto (.+)\.$/, (_, actor, previous, card, target) =>
      `${actor} played ${card} on ${localizeTargetName(target, t)}, replacing ${previous}.`)
    .replace(/\b(summons|summon) (.+) onto (.+)\.$/, (_, verb, card, target) =>
      `${verb === 'summons' ? 'plays' : 'play'} ${card} on ${localizeTargetName(target, t)}.`)
    .replace(/\bDudugera allows summoning (.+) onto itself without spending an action\./, 'Playing $1 on Dudugera uses no action.')
    .replace(/\bKappa allows summoning aquatic knowledge (.+) without spending an action\./, 'Kappa lets you play $1 without spending an action.')
    .replace(/^Game \S+ initialized\./, 'Game initialized.');

  const [firstPlayerLabel, secondPlayerLabel] = Object.values(playerLabels);
  if (firstPlayerLabel) formatted = formatted.replace(/\bPlayer 1\b/g, firstPlayerLabel);
  if (secondPlayerLabel) formatted = formatted.replace(/\bPlayer 2\b/g, secondPlayerLabel);

  Object.entries(playerLabels)
    .sort(([left], [right]) => right.length - left.length)
    .forEach(([playerId, label]) => {
      if (!playerId || !label) return;
      const playerPattern = new RegExp(
        `(^|[^\\w-])${escapeRegExp(playerId)}([^\\w-]|$)`,
        'g',
      );
      formatted = formatted.replace(
        playerPattern,
        (_match, before: string, after: string) => `${before}${label}${after}`,
      );
    });

  formatted = formatted
    .replace(/Player You\b/g, 'You')
    .replace(/Player Bot\b/g, 'Bot');

  return formatted.replace(
    /\bYou (absorbs|deals|discards|draws|ends|gains|has|is|loses|receives|rotates|selects|starts|plays|summons|takes|uses|wins)\b/g,
    (_match, verb: string) => `You ${YOU_VERB_FORMS[verb]}`,
  );
};
