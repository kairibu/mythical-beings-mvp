import { creatures, knowledgeCards } from '@mythicalb/wisdom-duel-engine/catalog';
import { engineMessageText } from '@mythicalb/wisdom-duel-engine/messages';
import type { EngineCueId, EngineErrorId, EnginePendingId } from '@mythicalb/wisdom-duel-engine/messages';
import type { PendingEffect } from '../../src/game/types.js';
import { i18n } from '../../src/i18n/i18n.js';
import {
  localizeCardName,
  localizeCardText,
  localizeEngineMessage,
  localizePendingChoice,
  localizePendingPrompt,
  localizePendingPromptSource,
} from '../../src/i18n/engineText.js';
import en from '../../src/i18n/locales/en.js';
import de from '../../src/i18n/locales/de.js';
import es from '../../src/i18n/locales/es.js';
import fr from '../../src/i18n/locales/fr.js';

const engineCardIds = [...creatures, ...knowledgeCards].map((card) => card.id).sort();

// Every engine message ID the app can receive, pinned to the engine's ID unions: a new
// engine ID fails `satisfies` here until it is listed, and the parity test below then
// requires a translation in all four locales.
const ENGINE_ERROR_IDS = {
  'engine.error.envelope_shape': true,
  'engine.error.protocol_version_unsupported': true,
  'engine.error.match_id_invalid': true,
  'engine.error.command_id_invalid': true,
  'engine.error.expected_version_invalid': true,
  'engine.error.command_shape': true,
  'engine.error.multiplayer_disabled': true,
  'engine.error.authentication_required': true,
  'engine.error.match_not_available': true,
  'engine.error.not_a_participant': true,
  'engine.error.command_id_reused': true,
  'engine.error.match_already_finished': true,
  'engine.error.turn_deadline_expired': true,
  'engine.error.version_conflict': true,
  'engine.error.command_not_legal': true,
  'engine.error.internal_error': true,
  'engine.error.current_player_not_found': true,
  'engine.error.pending_effect_must_resolve_first': true,
  'engine.error.pending_effect_wrong_player': true,
  'engine.error.pending_effect_id_mismatch': true,
  'engine.error.no_pending_effect': true,
  'engine.error.not_players_turn': true,
  'engine.error.not_action_phase': true,
  'engine.error.no_actions_left': true,
  'engine.error.player_not_found': true,
  'engine.error.summon_missing_payload': true,
  'engine.error.target_creature_not_found': true,
  'engine.error.target_field_slot_not_found': true,
  'engine.error.slot_blocked_by_hurricane': true,
  'engine.error.card_not_in_hand': true,
  'engine.error.insufficient_creature_wisdom': true,
  'engine.error.rotate_missing_payload': true,
  'engine.error.creature_not_found': true,
  'engine.error.creature_max_rotation': true,
  'engine.error.draw_missing_payload': true,
  'engine.error.card_not_in_market': true,
} as const satisfies Record<EngineErrorId, true>;

const ENGINE_PENDING_IDS = {
  'engine.pending.discard_to_hand_limit': true,
  'engine.pending.opponent_hand_discard': true,
  'engine.pending.opposing_knowledge_discard': true,
  'engine.pending.market_draw': true,
  'engine.pending.knowledge_rotate': true,
  'engine.pending.pele_discard_lower_wisdom': true,
  'engine.pending.tulpar_creature_rotate': true,
  'engine.pending.lafaic_knowledge_rotate': true,
  'engine.pending.inkanyamba_market_discard': true,
} as const satisfies Record<EnginePendingId, true>;

const ENGINE_CUE_IDS = {
  'engine.cue.zone_hand': true,
  'engine.cue.zone_power': true,
  'engine.cue.zone_actions': true,
  'engine.cue.zone_action_phase': true,
  'engine.cue.zone_market': true,
  'engine.cue.zone_deck': true,
  'engine.cue.zone_discard': true,
  'engine.cue.generic_card': true,
  'engine.cue.card_effect': true,
  'engine.cue.label_next_turn': true,
  'engine.cue.reason.forced_discard': true,
  'engine.cue.reason.final_rotation': true,
  'engine.cue.reason.knowledge_phase': true,
  'engine.cue.reason.hand_limit': true,
  'engine.cue.reason.free_draw': true,
  'engine.cue.reason.free_rotation': true,
  'engine.cue.reason.replaced': true,
  'engine.cue.reason.played_on': true,
  'engine.cue.reason.wisdom_bonus_active': true,
  'engine.cue.reason.wisdom_bonus_ended': true,
  'engine.cue.reason.play_blocked': true,
  'engine.cue.reason.play_restored': true,
  'engine.cue.reason.knowledge_step_zero_damage': true,
  'engine.cue.reason.knowledge_step_defense_no_attack': true,
  'engine.cue.reason.knowledge_step_zero_creature_wisdom': true,
} as const satisfies Record<EngineCueId, true>;

const ENGINE_MESSAGE_IDS = [
  ...Object.keys(ENGINE_ERROR_IDS),
  ...Object.keys(ENGINE_PENDING_IDS),
  ...Object.keys(ENGINE_CUE_IDS),
];

// Fixed-language translation functions keep the shared instance on English.
const tEn = i18n.t.bind(i18n);
const catalogs = { de, es, fr } as const;
const fixedT = {} as Record<keyof typeof catalogs, typeof i18n.t>;

beforeAll(() => {
  for (const [locale, catalog] of Object.entries(catalogs)) {
    i18n.addResourceBundle(locale, 'translation', catalog, true, true);
    fixedT[locale as keyof typeof catalogs] = i18n.getFixedT(locale, 'translation');
  }
});

const pending = (type: PendingEffect['type'], prompt: string, extra: Partial<PendingEffect> = {}): PendingEffect =>
  ({ type, prompt, playerId: 'p1', sourcePlayerId: 'p1', choices: [], ...extra } as PendingEffect);

describe('engine text boundary', () => {
  it('covers exactly the engine catalog IDs in every locale', () => {
    for (const catalog of [en, de, es, fr]) {
      expect(Object.keys(catalog.cardNames).sort()).toEqual(engineCardIds);
      expect(Object.keys(catalog.cardText).sort()).toEqual(engineCardIds);
    }
  });

  it('keeps the English values identical to the engine catalog', () => {
    for (const card of [...creatures, ...knowledgeCards]) {
      expect(en.cardNames[card.id as keyof typeof en.cardNames]).toBe(card.name);
      expect(en.cardText[card.id as keyof typeof en.cardText]).toBe(
        'passiveAbility' in card ? card.passiveAbility : card.effect,
      );
    }
  });

  it('localizes card names and rules text in German', () => {
    expect(localizeCardName(fixedT.de, 'aerial3', 'Owl')).toBe('Eule');
    expect(localizeCardName(fixedT.de, 'aerial3', 'ignored')).toBe('Eule');
    expect(localizeCardText(fixedT.de, 'dudugera', 'ignored')).toBe(
      'Das Ausspielen einer Wissenskarte auf Dudugera verbraucht keine Aktion.',
    );
    // Creature proper nouns stay the same, but resolve through the catalog.
    expect(localizeCardName(fixedT.de, 'tarasca', 'ignored')).toBe('Tarasca');
  });

  it('falls back to engine-provided values for unknown IDs', () => {
    expect(localizeCardName(fixedT.de, 'not-a-card', 'Engine Fallback')).toBe('Engine Fallback');
    expect(localizeCardText(tEn, 'not-a-card', 'Engine text')).toBe('Engine text');
  });

  it('translates every engine error and pending ID in all four locales', () => {
    for (const id of ENGINE_MESSAGE_IDS) {
      for (const t of [tEn, fixedT.de, fixedT.es, fixedT.fr]) {
        const text = localizeEngineMessage(t, { id: id as EngineErrorId | EnginePendingId | EngineCueId });
        expect({ id, text }, `${id} resolves`).toSatisfy(({ text }) => typeof text === 'string' && text.length > 0 && text !== id);
      }
    }
  });

  it('keeps the English pending prompts equal to the engine prompt wording', () => {
    // The English prompts are the migration's reference text: they render exactly what
    // the engine's English `prompt` compat field says (card IDs resolved to names).
    // Error texts are the app's own, user-facing wording of the engine IDs.
    const ids = { creatureId: 'tulpar', knowledgeId: 'aerial3' };
    const names = { creatureId: 'Tulpar', knowledgeId: 'Owl' };
    for (const id of Object.keys(ENGINE_PENDING_IDS)) {
      const message = { id: id as EnginePendingId, params: ids };
      expect(localizeEngineMessage(tEn, message)).toBe(engineMessageText({ ...message, params: names }));
    }
  });

  it('renders rejection reasons from the engine message ID', () => {
    expect(localizeEngineMessage(fixedT.de, { id: 'engine.error.no_actions_left' })).toBe('Keine Aktionen mehr in diesem Zug.');
    expect(localizeEngineMessage(fixedT.fr, { id: 'engine.error.not_action_phase' })).toBe('Vous ne pouvez agir que pendant la phase d’action.');
    expect(localizeEngineMessage(tEn, { id: 'engine.error.creature_max_rotation', params: { creatureId: 'tarasca' } }))
      .toBe('Tarasca is already at maximum rotation.');
    expect(localizeEngineMessage(fixedT.de, { id: 'engine.error.creature_max_rotation', params: { creatureId: 'tarasca' } }))
      .toBe('Tarasca ist bereits maximal gedreht.');
  });

  it('interpolates card references as localized names and other params verbatim', () => {
    expect(localizeEngineMessage(fixedT.de, { id: 'engine.pending.opponent_hand_discard', params: { knowledgeId: 'terrestrial2' } }))
      .toBe('Schlange: Wähle eine Handkarte des Gegners zum Abwerfen.');
    expect(localizeEngineMessage(fixedT.es, {
      id: 'engine.pending.pele_discard_lower_wisdom',
      params: { creatureId: 'pele', knowledgeId: 'terrestrial3' },
    })).toBe('Pele: elige una carta de Conocimiento rival con un requisito de Sabiduría menor que Terremoto.');
    expect(localizeEngineMessage(fixedT.de, { id: 'engine.error.turn_deadline_expired', params: { seconds: 3 } }))
      .toBe('Die Zeit für diesen Zug ist abgelaufen.');
  });

  it('renders IDs this catalog does not know as the raw ID', () => {
    // Only possible when the app runs against a newer engine than its catalog:
    // the raw ID is diagnosable, while guessing prose could mistranslate.
    expect(localizeEngineMessage(fixedT.de, { id: 'engine.error.future_reason' as EngineErrorId, params: { creatureId: 'tulpar' } }))
      .toBe('engine.error.future_reason');
    expect(localizeEngineMessage(fixedT.de, { id: 'engine.log.game_winner' as EngineErrorId, params: { winnerId: 'p1' } }))
      .toBe('engine.log.game_winner');
  });

  it('renders presentation-cue labels and reasons from their message IDs', () => {
    expect(localizeEngineMessage(fixedT.de, { id: 'engine.cue.zone_market' })).toBe('Markt');
    expect(localizeEngineMessage(fixedT.es, { id: 'engine.cue.generic_card' })).toBe('una carta');
    expect(localizeEngineMessage(tEn, { id: 'engine.cue.reason.forced_discard' })).toBe('Forced discard');
    expect(localizeEngineMessage(fixedT.fr, { id: 'engine.cue.reason.forced_discard' })).toBe('Défausse forcée');
    expect(localizeEngineMessage(fixedT.de, {
      id: 'engine.cue.reason.knowledge_step_defense_no_attack',
      params: { defense: 2, rotation: 90 },
    })).toBe('2 Verteidigung bei 90°, kein Angriff');
    // Card references inside cue reasons resolve as localized names.
    expect(localizeEngineMessage(tEn, { id: 'engine.cue.reason.played_on', params: { creatureId: 'tarasca' } }))
      .toBe('Tarasca');
  });

  it('renders pending prompts from their structured message', () => {
    const effect = pending('chooseOpponentHandDiscard', 'Serpent: choose one opponent hand card to discard.', {
      promptMessage: { id: 'engine.pending.opponent_hand_discard', params: { knowledgeId: 'terrestrial2' } },
    });
    expect(localizePendingPrompt(fixedT.de, effect)).toBe('Schlange: Wähle eine Handkarte des Gegners zum Abwerfen.');
    expect(localizePendingPromptSource(fixedT.de, effect)).toBe('Schlange');
    expect(localizePendingPrompt(tEn, pending('discardToHandLimit', 'ignored', {
      promptMessage: { id: 'engine.pending.discard_to_hand_limit' },
    }))).toBe('Choose a card to discard until your hand has 5 cards.');
    expect(localizePendingPromptSource(tEn, pending('discardToHandLimit', 'x', {
      promptMessage: { id: 'engine.pending.discard_to_hand_limit' },
    }))).toBeUndefined();
  });

  it('passes the raw prompt through only when no structured message exists', () => {
    // Pre-migration snapshots carry no `promptMessage`; the English text is shown as-is
    // and never parsed. A structured message always wins over the English text.
    expect(localizePendingPrompt(fixedT.de, pending('chooseKnowledgeToRotate', 'Lafaic: choose one other Knowledge card to rotate.')))
      .toBe('Lafaic: choose one other Knowledge card to rotate.');
    expect(localizePendingPrompt(fixedT.de, pending('chooseKnowledgeToRotate', 'Whatever the engine wrote.', {
      promptMessage: { id: 'engine.pending.lafaic_knowledge_rotate', params: { creatureId: 'lafaic' } },
    }))).toBe('Lafaic: Wähle eine andere Wissenskarte zum Drehen.');
  });

  it('labels pending choices by catalog ID and keeps engine labels otherwise', () => {
    expect(localizePendingChoice(fixedT.de, { label: 'Owl', cardId: 'aerial3' })).toBe('Eule');
    expect(localizePendingChoice(fixedT.de, { label: 'Hidden card 1' })).toBe('Hidden card 1');
    expect(localizePendingChoice(fixedT.de, { label: 'Unknown', cardId: 'not-a-card' })).toBe('Unknown');
  });
});
