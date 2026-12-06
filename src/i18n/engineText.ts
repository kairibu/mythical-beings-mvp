import type { TFunction } from 'i18next';
import { creatures, knowledgeCards } from '@mythicalb/wisdom-duel-engine/catalog';
import en from './locales/en.js';
import type { PendingEffect } from '../game/types.js';

/**
 * Localization boundary for engine-owned text (plan-il8n.md Phase 4).
 *
 * The engine emits card names, card rules text and pending-effect prompts as raw
 * English strings. This module resolves them against the `cardNames.*`,
 * `cardText.*` and `engine.pending.*` catalog keys at display time:
 *
 * - `localizeCardName` / `localizeCardText` translate known engine card IDs and fall
 *   back to the engine-provided value for anything else.
 * - `localizePendingPrompt` keys the seven known prompt templates off the engine's
 *   stable `pendingEffect.type` union and passes unknown or drifted prompts through
 *   in English unchanged.
 *
 * The prompt matching is a documented compatibility layer, not a localization
 * contract: it verifies the exact English templates so engine template drift
 * degrades to the raw text instead of mistranslating. Structured engine message IDs
 * remain follow-up engine work.
 */

type LocalizableCardId = keyof typeof en.cardNames;
const NAME_IDS = new Set<string>(Object.keys(en.cardNames) as LocalizableCardId[]);
const TEXT_IDS = new Set<string>(Object.keys(en.cardText) as LocalizableCardId[]);

/** Engine card name → catalog ID, for engine text that interpolates names instead of IDs. */
const NAME_TO_ID = new Map(
  [...creatures, ...knowledgeCards].map((card) => [card.name, card.id] as const),
);

const localizeBySection = (
  t: TFunction,
  ids: Set<string>,
  section: 'cardNames' | 'cardText',
  id: string,
  fallback: string,
): string => {
  if (!ids.has(id)) return fallback;
  return t(`${section}.${id}` as `${typeof section}.${LocalizableCardId}`);
};

/** Translates an engine card ID, falling back to the engine-provided name. */
export function localizeCardName(t: TFunction, id: string, fallback: string): string {
  return localizeBySection(t, NAME_IDS, 'cardNames', id, fallback);
}

/** Translates an engine card's rules text, falling back to the engine-provided text. */
export function localizeCardText(t: TFunction, id: string, fallback: string): string {
  return localizeBySection(t, TEXT_IDS, 'cardText', id, fallback);
}

/**
 * Localizes an engine card reference that may be an ID or a display name
 * (the engine interpolates names into prompts; snapshots carry IDs).
 * Exported for callers that hold engine names, e.g. choice labels.
 */
export function localizeCardReference(t: TFunction, value: string): string {
  const id = NAME_IDS.has(value) ? value : NAME_TO_ID.get(value);
  return id ? localizeCardName(t, id, value) : value;
}

const localizeEngineCardReference = localizeCardReference;

type PendingPromptSpec =
  | { kind: 'static'; key: PendingPromptKey; template: string }
  | { kind: 'sourceName'; key: PendingPromptKey; suffix: string }
  | { kind: 'playedName' };

type PendingPromptKey =
  | 'engine.pending.lafaic'
  | 'engine.pending.tulpar'
  | 'engine.pending.inkanyamba'
  | 'engine.pending.handLimit'
  | 'engine.pending.opponentHandDiscard'
  | 'engine.pending.marketDraw';
type StaticPendingPromptKey =
  | 'engine.pending.lafaic'
  | 'engine.pending.tulpar'
  | 'engine.pending.inkanyamba'
  | 'engine.pending.handLimit';

/**
 * The seven pending-effect prompt templates the engine emits (engine `passives.js`
 * and `state.js`), keyed by its stable `pendingEffect.type` union:
 *
 * - `static`: the engine emits one fixed English sentence per type.
 * - `sourceName`: `<source card name><suffix>`, e.g. "Serpent: choose one opponent
 *   hand card to discard." The name is re-localized from `sourceKnowledgeId` when
 *   available, otherwise from the prompt text itself.
 * - `playedName` (Pele): the just-played knowledge's name is interpolated at the end,
 *   "Pele: choose an opposing Knowledge card with a lower Wisdom requirement than
 *   <name>." It is extracted from the raw prompt and localized via the catalog.
 */
const PENDING_PROMPTS: Record<PendingEffect['type'], PendingPromptSpec> = {
  chooseKnowledgeToRotate: {
    kind: 'static',
    key: 'engine.pending.lafaic',
    template: 'Lafaic: choose one other Knowledge card to rotate.',
  },
  chooseOpponentKnowledgeDiscard: { kind: 'playedName' },
  chooseCreatureToRotate: {
    kind: 'static',
    key: 'engine.pending.tulpar',
    template: 'Tulpar: choose one of your creatures to rotate.',
  },
  chooseMarketDiscard: {
    kind: 'static',
    key: 'engine.pending.inkanyamba',
    template: 'Inkanyamba: you may discard one card from the Market.',
  },
  discardToHandLimit: {
    kind: 'static',
    key: 'engine.pending.handLimit',
    template: 'Choose a card to discard until your hand has 5 cards.',
  },
  chooseOpponentHandDiscard: {
    kind: 'sourceName',
    key: 'engine.pending.opponentHandDiscard',
    suffix: ': choose one opponent hand card to discard.',
  },
  chooseMarketDraw: {
    kind: 'sourceName',
    key: 'engine.pending.marketDraw',
    suffix: ': choose one Market card to draw.',
  },
};

/** Exposed for the engine-upgrade coverage check in `tests/i18n/engineText.test.ts`. */
export const KNOWN_PENDING_TYPES = Object.keys(PENDING_PROMPTS) as PendingEffect['type'][];

const PELE_TEMPLATE =
  /^Pele: choose an opposing Knowledge card with a lower Wisdom requirement than (.+)\.$/;

/**
 * Minimal prompt source: the engine's `PendingEffect` plus the competitive
 * projection's narrower `ProjectedPendingEffect` (which omits the source fields).
 */
type PendingPromptSource = Pick<PendingEffect, 'type' | 'prompt'>
  & Partial<Pick<PendingEffect, 'sourceKnowledgeId' | 'sourceKnowledgeName'>>;

/**
 * Translates a pending-effect prompt through the compatibility map. Unknown effect
 * types, missing interpolation data or engine template drift return the raw
 * engine-owned English prompt unchanged.
 */
export function localizePendingPrompt(t: TFunction, pending: PendingPromptSource): string {
  const spec = PENDING_PROMPTS[pending.type];
  const raw = pending.prompt;
  if (!spec) return raw;

  if (spec.kind === 'static') {
    return raw === spec.template ? t(spec.key as StaticPendingPromptKey) : raw;
  }

  if (spec.kind === 'playedName') {
    const match = PELE_TEMPLATE.exec(raw);
    if (!match) return raw;
    return t('engine.pending.pele', { name: localizeEngineCardReference(t, match[1]) });
  }

  // `<source card name><suffix>`: the name is read back from the template itself so
  // competitive projections that omit `sourceKnowledgeName` still localize. The name
  // is authoritative; the engine's `sourceKnowledgeId` can point at the triggering
  // knowledge even when the source is a creature.
  if (!raw.endsWith(spec.suffix)) return raw;
  const rawName = raw.slice(0, raw.length - spec.suffix.length);
  const reference = NAME_TO_ID.has(rawName) ? rawName : pending.sourceKnowledgeId ?? rawName;
  return t(spec.key, { name: localizeEngineCardReference(t, reference) });
}
