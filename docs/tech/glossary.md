# Terminology glossary — Mythical Beings (Wisdom Duel)

Reference for the **special terms** of the card game: the card-game terminology
and the mythical-being / card names, as they appear in the English source
catalog `src/i18n/locales/en.ts` (sections `cards.*`, `cardNames.*`,
`cardText.*`, `engine.pending.*` — see `src/i18n/engineText.ts`).

**Purpose:** future reference. When a special term in a target language is
misunderstood or reads awkwardly, it can be mapped back to the English original
here, and an improvement can be found and then applied in the catalog
(`de.ts` / `es.ts` / `fr.ts`).

- **Source of truth:** the English catalog (`en.ts`). Engine-owned English text
  is not changed; translations flow through the existing i18n boundary.
- **Target languages:** German (`de`), Spanish (`es`), French (`fr`) — the
  supported non-English locales.
- **Mythical-being names are not translated** (recorded decision, 2026-12-06):
  Tarasca, Zhar Ptitsa, Adaro, … stay in the original in every language, both in
  this glossary and in the catalogs.
- **Register convention in the rule text:** German `du`, Spanish `tú`,
  French `vous` (as used throughout `cardText.*`).
- **The "current" columns record what the catalogs use today** (drafted from
  the catalogs at commit `e4d1239`). The glossary is the alignment reference:
  where a catalog diverges from a glossary row, the follow-up alignment step
  corrects the catalog (not this document) unless the glossary itself is wrong.

Drafted 2026-12-06 (glossary relay, leg 1).

## 1. Mythical-being names (creatures)

Kept in the original in every language (`cardNames.*` keys `adaro` …
`'zhar-ptitsa'`). The engine interpolates these names into pending-effect
prompts; the name is never localized.

| ID | English name | de | es | fr |
| --- | --- | --- | --- | --- |
| adaro | Adaro | Adaro | Adaro | Adaro |
| caapora | Caapora | Caapora | Caapora | Caapora |
| dudugera | Dudugera | Dudugera | Dudugera | Dudugera |
| inkanyamba | Inkanyamba | Inkanyamba | Inkanyamba | Inkanyamba |
| japinunus | Japinunus | Japinunus | Japinunus | Japinunus |
| kappa | Kappa | Kappa | Kappa | Kappa |
| kyzy | Kyzy | Kyzy | Kyzy | Kyzy |
| lisovik | Lisovik | Lisovik | Lisovik | Lisovik |
| pele | Pele | Pele | Pele | Pele |
| tarasca | Tarasca | Tarasca | Tarasca | Tarasca |
| trempulcahue | Trempulcahue | Trempulcahue | Trempulcahue | Trempulcahue |
| lafaic | Lafaic | Lafaic | Lafaic | Lafaic |
| tsenehale | Tsenehale | Tsenehale | Tsenehale | Tsenehale |
| tulpar | Tulpar | Tulpar | Tulpar | Tulpar |
| 'zhar-ptitsa' | Zhar Ptitsa | Zhar Ptitsa | Zhar Ptitsa | Zhar Ptitsa |

## 2. Knowledge card names

`cardNames.*` keys `aerial1`–`terrestrial5`. These are elemental knowledge
cards, **not** mythical beings: they are translated, except where the current
catalogs keep an international/scientific word as-is (recorded usage below;
the glossary review decides whether any of these should be reconsidered).

| ID | English | de (current) | es (current) | fr (current) |
| --- | --- | --- | --- | --- |
| aerial1 | Lepidoptera | Lepidoptera | Lepidoptera | Lepidoptera |
| aerial2 | Blue Sky | Blauer Himmel | Cielo azul | Ciel bleu |
| aerial3 | Owl | Eule | Búho | Hibou |
| aerial4 | Chiropter | Chiropter | Chiropter | Chiropter |
| aerial5 | Migration | Migration | Migración | Migration |
| aquatic1 | Tsunami | Tsunami | Tsunami | Tsunami |
| aquatic2 | Asteroid | Asteroid | Asteroide | Astéroïde |
| aquatic3 | Hurricane | Hurrikan | Huracán | Ouragan |
| aquatic4 | Delphinidae | Delphinidae | Delphinidae | Delphinidae |
| aquatic5 | Galapago | Galapago | Galapago | Galapago |
| terrestrial1 | Ursus | Ursus | Ursus | Ursus |
| terrestrial2 | Serpent | Schlange | Serpiente | Serpent |
| terrestrial3 | Earthquake | Erdbeben | Terremoto | Séisme |
| terrestrial4 | Fire | Feuer | Fuego | Feu |
| terrestrial5 | Lupus | Lupus | Lupus | Lupus |

## 3. Card-game terminology

Terms used across `cards.*`, `cardText.*` and `engine.pending.*`. "Current"
records the catalogs' usage at drafting time; divergences are flagged in the
Notes column and resolved by the alignment step.

| Term (English) | de | es | fr | Appears in | Notes |
| --- | --- | --- | --- | --- | --- |
| Creature | Wesen (cardText) / Kreatur (cards.creature) | Criatura | Créature | cardText, cards, pending | ⚠ de diverges: "Wesen" in rule text vs "Kreatur" in `cards.creature` |
| Knowledge card | Wissenskarte | carta de Conocimiento | carte de Savoir | cardText, cards, pending | es capitalizes "Conocimiento" in cardText but not in `cards.*` |
| Knowledge (attribute/phase name) | Wissen | Conocimiento | Savoir | cards, board | `board.knowledge` |
| Knowledge Phase | Wissensphase | Fase de Conocimiento | phase de Savoir | cardText | |
| Wisdom | Weisheit | Sabiduría | Sagesse | cards, cardText, pending | es/fr lowercase in `cards.*` (`de sabiduría`, `de sagesse`), capitalized in cardText |
| Wisdom requirement | Weisheitsbedarf | requisito de Sabiduría | exigence de Sagesse | cardText, pending | |
| Power | Kraft | Poder | Puissance | cardText | ⚠ de diverges: `cards.aerial2` uses "Stärke" |
| Damage | Schaden | daño | dégât(s) | cards, cardText | |
| Defense | Verteidigung | Defensa | Défense | cards, cardText | |
| Action | Aktion | acción | action | cardText | "without spending an action" |
| Turn | Zug | turno | tour | cardText | "your next turn" |
| Market | Markt | Mercado | Marché | cardText, pending | |
| Hand | Hand | mano | main | cardText, pending | |
| In play | im Spiel | en juego | en jeu | cardText, cards | |
| On play (played) | beim Ausspielen | al jugarla | à la mise en jeu | cardText, cards | |
| Play (a card) | ausspielen | jugar | jouer | cardText, pending | |
| Leaves play | verlässt das Spiel | salga del juego | quitte le jeu | cardText | |
| Draw | ziehen | robar | piocher | cards, cardText, pending | "draw a/the card from the Market" |
| Discard | abwerfen | descartar | défausser | cards, cardText, pending | |
| Rotate | drehen (de) / zurückdrehen (back) | rotar / retrasar (rival) | faire tourner / pivoter | cards, cardText, pending | ⚠ es `cards.aerial5` uses "retrasa"; fr board uses "pivoter" vs "faire tourner" in cardText |
| Rotation step | Schritt | paso | cran (cardText) / pas (cards.aerial5) | cards, cardText | ⚠ fr diverges: "cran" vs "pas" |
| Final rotation | letzte Drehung | rotación final | rotation finale | cards, cardText | |
| Opponent | Gegner | oponente / rival | adversaire / adverse | cardText, cards, pending | es uses both "oponente" and "rival" |
| Opposing / enemy (attribute) | gegnerisch | rival (cards) / …del oponente | adverse | cards, cardText | adjective form differs per context |
| Bypasses Defense (ignores Defense) | ignoriert Verteidigung | ignora la Defensa | ignorent la Défense | cardText ('zhar-ptitsa') | |
| Blocking play (cannot play on) | Blockiert das Ausspielen / kann … nicht ausspielen | Bloquea jugar / no puede jugar | Bloque le jeu / ne peut pas jouer | cards, cardText (aquatic3) | |

### 3.1 Card labels and abbreviations (`cards.*`)

| Term (English) | de | es | fr | Key |
| --- | --- | --- | --- | --- |
| Card effect | Karteneffekt | Efecto de la carta | Effet de la carte | `cards.cardEffect` |
| Ally | Verbündeter | Aliado | Allié | `cards.ally` |
| Spell | Zauber | Hechizo | Sort | `cards.spell` |
| Creature (label) | Kreatur | Criatura | Créature | `cards.creature` |
| Wisdom {{value}} | Weisheit {{value}} | Sabiduría {{value}} | Sagesse {{value}} | `cards.wisdom` |
| Requires {{value}} Wisdom | Benötigt {{value}} Weisheit | Requiere {{value}} de sabiduría | Exige {{value}} de sagesse | `cards.requiresWisdom` |
| Damage {{value}} | Schaden {{value}} | Daño {{value}} | Dégâts {{value}} | `cards.damage` |
| Defense {{value}} | Verteidigung {{value}} | Defensa {{value}} | Défense {{value}} | `cards.defense` |
| REQ | ANF | REQ | REQ | `cards.reqShort` |
| WIS | WEI | SAB | SAG | `cards.wisShort` |
| Replaces {{name}} | Ersetzt {{name}} | Sustituye a {{name}} | Remplace {{name}} | `cards.replaces` |
| Inspect {{name}} | {{name}} ansehen | Inspeccionar {{name}} | Inspecter {{name}} | `cards.inspect` |
| Draw | Ziehen | Robar | Piocher | `cards.draw` |

### 3.2 Elements (`cards.element.*`)

| Element | de | es | fr |
| --- | --- | --- | --- |
| Water | Wasser | Agua | Eau |
| Earth | Erde | Tierra | Terre |
| Air | Luft | Aire | Air |
| Fire | Feuer | Fuego | Feu |
| Neutral | Neutral | Neutral | Neutre |

Elements combine with subtypes as `{{element}} {{subtype}}`
(`cards.typeLabel`), e.g. "Water Ally" → "Wasser-Verbündeter" (pattern to
verify in usage), "Aliado de Agua", "Allié d'Eau".

## 4. Pending-effect prompts (`engine.pending.*`)

The seven engine prompt templates. Their vocabulary is covered by the tables
above; the interpolated `{{name}}` is a card name localized via
`localizeCardReference` (never a mythical-being translation).

| Key | English template |
| --- | --- |
| `engine.pending.pele` | Pele: choose an opposing Knowledge card with a lower Wisdom requirement than {{name}}. |
| `engine.pending.tulpar` | Tulpar: choose one of your creatures to rotate. |
| `engine.pending.lafaic` | Lafaic: choose one other Knowledge card to rotate. |
| `engine.pending.inkanyamba` | Inkanyamba: you may discard one card from the Market. |
| `engine.pending.handLimit` | Choose a card to discard until your hand has 5 cards. |
| `engine.pending.opponentHandDiscard` | {{name}}: choose one opponent hand card to discard. |
| `engine.pending.marketDraw` | {{name}}: choose one Market card to draw. |

Current catalog renderings:

| Key | de | es | fr |
| --- | --- | --- | --- |
| `pele` | Pele: Wähle eine gegnerische Wissenskarte mit geringerem Weisheitsbedarf als {{name}}. | Pele: elige una carta de Conocimiento rival con un requisito de Sabiduría menor que {{name}}. | Pele : choisissez une carte de Savoir adverse avec une exigence de Sagesse inférieure à {{name}}. |
| `tulpar` | Tulpar: Wähle eines deiner Wesen zum Drehen. | Tulpar: elige una de tus Criaturas para rotarla. | Tulpar : choisissez une de vos Créatures à faire tourner. |
| `lafaic` | Lafaic: Wähle eine andere Wissenskarte zum Drehen. | Lafaic: elige otra carta de Conocimiento para rotarla. | Lafaic : choisissez une autre carte de Savoir à faire tourner. |
| `inkanyamba` | Inkanyamba: Du darfst eine Karte vom Markt abwerfen. | Inkanyamba: puedes descartar una carta del Mercado. | Inkanyamba : vous pouvez défausser une carte du Marché. |
| `handLimit` | Wähle eine Karte zum Abwerfen, bis deine Hand 5 Karten hat. | Elige una carta para descartar hasta que tu mano tenga 5 cartas. | Choisissez une carte à défausser jusqu'à ce que votre main ait 5 cartes. |
| `opponentHandDiscard` | {{name}}: Wähle eine Handkarte des Gegners zum Abwerfen. | {{name}}: elige una carta de la mano del oponente para descartar. | {{name}} : choisissez une carte de la main adverse à défausser. |
| `marketDraw` | {{name}}: Wähle eine Marktkarte zum Ziehen. | {{name}}: elige una carta del Mercado para robar. | {{name}} : choisissez une carte du Marché à piocher. |

## 5. Divergences observed at drafting time (input to the alignment step)

These are notes on current catalog usage, written down so the glossary review
can decide each case against a glossary row. Nothing here has been corrected
in the catalogs yet.

1. **de Creature:** `cardText.*` consistently uses "Wesen", `cards.creature`
   uses "Kreatur" (and `cards.ally`/`cards.spell` label the same family).
   Decide whether both are intentional (label vs rule text) or align.
2. **de Power:** `cardText.*` uses "Kraft"; `cards.aerial2` uses "Stärke".
3. **fr rotation step:** `cardText.*` uses "un cran"; `cards.aerial5` uses
   "d'un pas" and `cards.rotationAria` uses "étape".
4. **es capitalization:** "Conocimiento/Sabiduría/Poder" capitalized in
   `cardText.*`, lowercase in `cards.*` short texts (e.g. "carta de
   conocimiento", "de poder", "de sabiduría"). Sentence-case in short labels
   may be intentional; decide per key.
5. **es opponent:** "oponente" and "rival" both occur; pick one or record a
   rule (e.g. "rival" as adjective, "oponente" as noun).
6. **es `cards.aerial5`:** "retrasa un paso" vs "rota" elsewhere.
7. **fr register:** `cardText.*`/`engine.pending.*` use "vous"; the board tree
   (`board.*`) uses "tes créatures" (tu). Board text is outside this glossary's
   scoped sections but shares vocabulary; flag for the catalog alignment.
8. **fr `board.owlWisdom`:** "Hibou +1 sagesse" (lowercase, no "de") vs
   `aerial3` "+1 de Sagesse".

## 6. Out of scope

- Sections other than `cards.*`, `cardNames.*`, `cardText.*`,
  `engine.pending.*` (board, tray, table, training, match, …) are not covered
  here; this glossary can be extended later if needed.
- Engine-owned English text itself is not changed; game logs and other raw
  engine prose remain English until the engine exposes structured message IDs
  (see `docs/tech/i18n.md`, "Known limitations").
