import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { createRequire } from 'node:module';
import { beforeAll, describe, expect, it } from 'vitest';
import { creatures, knowledgeCards } from '@mythicalb/wisdom-duel-engine/catalog';
import type { PendingEffect } from '../../src/game/types.js';
import { i18n } from '../../src/i18n/i18n.js';
import {
  KNOWN_PENDING_TYPES,
  localizeCardName,
  localizeCardReference,
  localizeCardText,
  localizePendingPrompt,
} from '../../src/i18n/engineText.js';
import en from '../../src/i18n/locales/en.js';
import de from '../../src/i18n/locales/de.js';
import es from '../../src/i18n/locales/es.js';
import fr from '../../src/i18n/locales/fr.js';

// The engine's pending-prompt templates live in its compiled output; reading the
// shipped files lets the tests fail when an engine upgrade changes the templates
// the compatibility map matches against (plan-il8n.md Phase 4, step 37).
const require = createRequire(import.meta.url);
// Resolve the engine entry (dist/index.js); the package exports map has no
// `./package.json` subpath, so resolving it directly would go through `./*`.
const engineDist = join(
  dirname(dirname(require.resolve('@mythicalb/wisdom-duel-engine'))),
  'dist',
  'game',
);
const engineTemplateSource = ['passives.js', 'state.js']
  .map((file) => readFileSync(join(engineDist, file), 'utf8'))
  .join('\n');

/** The engine `pendingEffect.type` union; a new engine type fails `satisfies` here. */
const ENGINE_PENDING_TYPES = [
  'chooseKnowledgeToRotate',
  'chooseOpponentHandDiscard',
  'chooseOpponentKnowledgeDiscard',
  'chooseCreatureToRotate',
  'chooseMarketDiscard',
  'chooseMarketDraw',
  'discardToHandLimit',
] as const satisfies readonly PendingEffect['type'][];

const engineCardIds = [...creatures, ...knowledgeCards].map((card) => card.id).sort();

// Fixed-language translation functions keep the shared instance on English.
const tEn = i18n.t.bind(i18n);
let tDe!: typeof i18n.t;

beforeAll(() => {
  i18n.addResourceBundle('de', 'translation', de, true, true);
  tDe = i18n.getFixedT('de', 'translation');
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
    expect(localizeCardName(tDe, 'aerial3', 'Owl')).toBe('Eule');
    expect(localizeCardName(tDe, 'aerial3', 'ignored')).toBe('Eule');
    expect(localizeCardText(tDe, 'dudugera', 'ignored')).toBe(
      'Das Ausspielen einer Wissenskarte auf Dudugera verbraucht keine Aktion.',
    );
    // Creature proper nouns stay the same, but resolve through the catalog.
    expect(localizeCardName(tDe, 'tarasca', 'ignored')).toBe('Tarasca');
  });

  it('falls back to engine-provided values for unknown IDs', () => {
    expect(localizeCardName(tDe, 'not-a-card', 'Engine Fallback')).toBe('Engine Fallback');
    expect(localizeCardText(tEn, 'not-a-card', 'Engine text')).toBe('Engine text');
  });

  it('localizes engine card references given by name or ID', () => {
    expect(localizeCardReference(tDe, 'aerial3')).toBe('Eule');
    expect(localizeCardReference(tDe, 'Owl')).toBe('Eule');
    expect(localizeCardReference(tEn, 'Unknown beast')).toBe('Unknown beast');
  });

  it('covers every engine pending-effect type', () => {
    expect([...KNOWN_PENDING_TYPES].sort()).toEqual([...ENGINE_PENDING_TYPES].sort());
  });

  it('localizes the known prompt templates in German', () => {
    expect(localizePendingPrompt(tDe, pending('chooseKnowledgeToRotate', 'Lafaic: choose one other Knowledge card to rotate.')))
      .toBe('Lafaic: Wähle eine andere Wissenskarte zum Drehen.');
    expect(localizePendingPrompt(tDe, pending('chooseCreatureToRotate', 'Tulpar: choose one of your creatures to rotate.')))
      .toBe('Tulpar: Wähle eines deiner Wesen zum Drehen.');
    expect(localizePendingPrompt(tDe, pending('chooseMarketDiscard', 'Inkanyamba: you may discard one card from the Market.')))
      .toBe('Inkanyamba: Du darfst eine Karte vom Markt abwerfen.');
    expect(localizePendingPrompt(tDe, pending('discardToHandLimit', 'Choose a card to discard until your hand has 5 cards.')))
      .toBe('Wähle eine Karte zum Abwerfen, bis deine Hand 5 Karten hat.');
  });

  it('localizes the parameterized prompt templates and re-localizes card names', () => {
    expect(localizePendingPrompt(tDe, pending(
      'chooseOpponentKnowledgeDiscard',
      'Pele: choose an opposing Knowledge card with a lower Wisdom requirement than Earthquake.',
      { sourceKnowledgeId: 'terrestrial3', sourceKnowledgeName: 'Pele' },
    ))).toBe('Pele: Wähle eine gegnerische Wissenskarte mit geringerem Weisheitsbedarf als Erdbeben.');
    expect(localizePendingPrompt(tDe, pending(
      'chooseOpponentHandDiscard',
      'Serpent: choose one opponent hand card to discard.',
      { sourceKnowledgeId: 'terrestrial2', sourceKnowledgeName: 'Serpent' },
    ))).toBe('Schlange: Wähle eine Handkarte des Gegners zum Abwerfen.');
    expect(localizePendingPrompt(tDe, pending(
      'chooseMarketDraw',
      'Delphinidae: choose one Market card to draw.',
      { sourceKnowledgeId: 'aquatic4', sourceKnowledgeName: 'Delphinidae' },
    ))).toBe('Delphinidae: Wähle eine Marktkarte zum Ziehen.');
  });

  it('localizes source-name prompts from projections that omit the source fields', () => {
    // Competitive projections ship only `type` and `prompt`.
    expect(localizePendingPrompt(tDe, pending('chooseOpponentHandDiscard', 'Serpent: choose one opponent hand card to discard.')))
      .toBe('Schlange: Wähle eine Handkarte des Gegners zum Abwerfen.');
  });

  it('passes unknown prompts and drifted templates through in English', () => {
    const unknown = localizePendingPrompt(tDe, pending(
      'chooseOpponentKnowledgeDiscard' as PendingEffect['type'],
      'New creature: choose something entirely new.',
    ));
    expect(unknown).toBe('New creature: choose something entirely new.');

    // The hand-limit template changed shape on the engine side: no translation.
    expect(localizePendingPrompt(tDe, pending('discardToHandLimit', 'Discard down to five cards.')))
      .toBe('Discard down to five cards.');
  });

  it('returns the English wording under the English catalog', () => {
    expect(localizePendingPrompt(tEn, pending('chooseOpponentHandDiscard', 'Serpent: choose one opponent hand card to discard.', { sourceKnowledgeId: 'terrestrial2' })))
      .toBe('Serpent: choose one opponent hand card to discard.');
    expect(localizePendingPrompt(tEn, pending('discardToHandLimit', 'Choose a card to discard until your hand has 5 cards.')))
      .toBe('Choose a card to discard until your hand has 5 cards.');
  });

  it('matches the prompt templates the shipped engine emits', () => {
    // These substrings are the exact pieces the compatibility map matches; if an
    // engine upgrade rewords a template, this check fails and the map must be
    // updated (unknown prompts then degrade to English at runtime).
    expect(engineTemplateSource).toContain('Lafaic: choose one other Knowledge card to rotate.');
    expect(engineTemplateSource).toContain('Tulpar: choose one of your creatures to rotate.');
    expect(engineTemplateSource).toContain('Inkanyamba: you may discard one card from the Market.');
    expect(engineTemplateSource).toContain('Choose a card to discard until your hand has 5 cards.');
    expect(engineTemplateSource).toContain(
      'Pele: choose an opposing Knowledge card with a lower Wisdom requirement than ',
    );
    expect(engineTemplateSource).toContain('choose one opponent hand card to discard.');
    expect(engineTemplateSource).toContain('choose one Market card to draw.');
  });
});
