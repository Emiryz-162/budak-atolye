---
name: Budak Atölye
description: Made-to-measure solid-wood furniture, shown whole and calm in natural light.
colors:
  walnut: "#763f1c"
  walnut-deep: "#5c3014"
  on-walnut: "#fbf6ef"
  paper: "#f4f0eb"
  stone: "#e9e2d7"
  line: "#d6cec2"
  ink: "#1d1512"
  ink-soft: "#4a3f38"
  ink-mute: "#685c52"
  field-ground: "#fdfbf7"
  field-line: "#c9bfb2"
  error-rust: "#a3341d"
  success-moss: "#2f5a32"
typography:
  display:
    fontFamily: "Albert Sans, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 4.03vw, 5.5rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Albert Sans, system-ui, sans-serif"
    fontSize: "clamp(2.1rem, 3.26vw, 3.9rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Albert Sans, system-ui, sans-serif"
    fontSize: "clamp(1.3rem, 1.85vw, 1.9rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.01em"
  body-large:
    fontFamily: "Albert Sans, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Albert Sans, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Albert Sans, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.55
  caption:
    fontFamily: "Albert Sans, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "tnum"
rounded:
  control: "6px"
spacing:
  gutter: "clamp(1.25rem, 5.4vw, 6rem)"
  section: "clamp(5rem, 9vw, 9rem)"
  column-gap: "clamp(2rem, 5vw, 6rem)"
  field-gap: "1.5rem 2rem"
components:
  button-request:
    backgroundColor: "{colors.walnut}"
    textColor: "{colors.on-walnut}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "1rem 1.6rem"
  button-request-hover:
    backgroundColor: "{colors.walnut-deep}"
    textColor: "{colors.on-walnut}"
  input-field:
    backgroundColor: "{colors.field-ground}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "0.8rem 0.9rem"
  work-frame:
    backgroundColor: "{colors.stone}"
    rounded: "0"
---

# Design System: Budak Atölye

## Overview

**Creative North Star: "The Showroom in Daylight"**

The category standard for a furniture maker, played straight and at full craft; the bar is Carl Hansen & Søn. One finished piece, photographed whole in natural window light, carries each view. Everything around it is quiet: warm off-white paper, a soft stone-grey second ground, near-black type in a single refined sans, hairline rules between columns, and one walnut-brown accent that belongs to the commission request.

Density is low and the rhythm is generous. Photographs run edge to edge or sit in square-cornered frames with no border, shadow or overlay chrome; captions underneath give the wood and the measurements in plain text, the way a maker's catalogue would. Type is set tight and heavy in headings and plain in running text, so the piece reads first, then the headline, then the action.

The photography is AI-generated, carries embedded provenance, and is labelled representative on the page; until real work replaces it, that labelling is part of the system, not decoration.

**Key Characteristics:**
- Two warm grounds (paper, stone) and three inks; no cool greys, no gradients as surface.
- One accent, walnut, owned by the request action and the request form.
- One family, Albert Sans, weights 400 to 700; hierarchy comes from size and weight, never a second face.
- Square-cornered photography; 6px radius only on controls.
- Hairline (1px) rules in the line colour divide columns and sections instead of cards or shadows.

## Colors

A warm, low-chroma paper-and-ink palette with a single wood-brown voice.

### Primary
- **Walnut** (`walnut`): fill of every "Proje talebi" button; also the focus ring, the text caret, the focused field border and the required-field asterisk, because all of these belong to the act of making a request. **Walnut Deep** (`walnut-deep`) is its hover state only. **Walnut Cream** (`on-walnut`) is the text on walnut.

### Neutral
- **Paper** (`paper`): the page ground and the browser theme colour.
- **Stone** (`stone`): the second ground, used for a full-width band (the workshop section) and as the placeholder fill behind photographs while they load.
- **Hairline** (`line`): 1px column rules, the footer rule, the form's left rule, mobile dividers.
- **Ink** (`ink`): headings, nav, body text, wordmark.
- **Ink Soft** (`ink-soft`): supporting paragraphs and intros beside a heading.
- **Ink Mute** (`ink-mute`): step numbers, dimensions, footnotes, mobile captions.
- **Field Ground** (`field-ground`) and **Field Line** (`field-line`): input fill and resting border, a half step lighter and darker than paper so fields read without boxes elsewhere.

### Status
- **Rust** (`error-rust`): invalid field border, field error text, form error status.
- **Moss** (`success-moss`): form success status only.

### Named Rules
**The One Voice Rule.** Walnut appears only where the visitor makes or is making a request: request buttons, focus and caret, the request form's required marks and focused borders. Never on headings, links, icons, rules or backgrounds.

**The Warm Neutral Rule.** Every neutral leans warm (red-yellow hue, low chroma). A cool or pure grey breaks the room's light.

## Typography

**Display Font:** Albert Sans (self-hosted variable woff2, with system-ui, sans-serif)
**Body Font:** Albert Sans (same file)

**Character:** A plain, well-drawn geometric-humanist sans used the way a Scandinavian furniture house would: heavy and tightly tracked at the top, unremarkable and readable in running text.

### Hierarchy
- **Display** (700, `clamp(2.6rem, 4.03vw, 5.5rem)`, 1.05, -0.02em): the single first-viewport headline.
- **Headline** (700, `clamp(2.1rem, 3.26vw, 3.9rem)`, 1.05, -0.02em): every section title.
- **Title** (700, `clamp(1.3rem, 1.85vw, 1.9rem)`, 1, -0.01em): step names and similar short item heads; piece names in captions take 600 at 1.2rem.
- **Lead** (500, `clamp(1.05rem, 1.73vw, 1.6rem)`, 1.3): the one sentence under the display headline.
- **Body large** (400, 1.125rem): section intros and prose beside a headline, in Ink Soft, kept under ~34rem.
- **Body** (400, 1.0625rem, 1.55): default text and controls.
- **Label** (600, 0.9375rem): form labels.
- **Caption** (400, 0.875 to 0.9375rem, tabular numerals): dimensions, wood, footnotes, in Ink Mute.

### Named Rules
**The One Family Rule.** Albert Sans for everything. Contrast comes from 700 against 400/500 and from size, never from a second typeface, italics or all caps.

**The Catalogue Caption Rule.** Pieces are captioned as name, wood and dimensions in plain text with an em dash ("Meşe konsol — 180 × 45 × 78 cm"), dimensions in tabular numerals with a true multiplication sign.

## Layout

Sections run on a fluid side gutter (`gutter`) and a generous vertical step (`section`). Two-part sections (workshop, request) split on a 12-column logic, 7/5 or 4/8, with `column-gap` between. The works grid is 12 columns alternating wide (8) and tall (4) pieces, so no two neighbouring photographs share a proportion; wide frames are 3:2, tall 29:40 (4:5 on phones).

Columns of related items (the four steps) are separated by 1px Hairline rules rather than placed in cards. Prose stays under ~34rem.

Responsive behaviour: below 1100px the vw-measured first-viewport composition gives way to gutter-based padding and the four steps go to two columns; below 760px everything stacks to one column, rules switch from vertical to horizontal dividers, the header and hero copy leave the photograph and sit on paper, and the request button goes full width.

## Elevation & Depth

Flat. There are no shadows on surfaces. Depth comes from photography and from the change between Paper and Stone grounds. The only shadow-like treatments are functional: a 3px walnut focus halo on fields (`0 0 0 3px rgb(118 63 28 / 0.18)`), and a local legibility scrim plus text shadow under the one caption that sits on a photograph.

### Named Rules
**The Flat Room Rule.** Surfaces never lift. If something needs separation, use a Hairline rule or a ground change.

## Shapes

Photographs and bands are square-cornered (0 radius) and unbordered. Controls (buttons, inputs, select, focus outline) share one gently softened corner (`control`, 6px). Lines are 1px Hairline. The select uses a thin stroked chevron SVG in Ink Soft; no icon set beyond that.

## Components

### Buttons
Quiet, solid and unmistakable: the only coloured object on a view.
- **Shape:** gently softened corners (6px).
- **Request (only variant):** Walnut fill, Walnut Cream text, weight 500, line-height 1; padding about 1rem by 1.6rem in flow, sized larger in the first viewport.
- **Hover / Active / Focus:** fill deepens to Walnut Deep over 180ms on the out-expo curve; presses 1px down; 2px walnut focus outline offset 3px.
- **Disabled (sending):** 60% opacity, progress cursor.
- There is no secondary or ghost button. Secondary navigation is a text link.

### Inputs / Fields
- **Style:** Field Ground fill, 1px Field Line border, 6px radius, padding 0.8rem by 0.9rem; label above in Label style; placeholder in a mid warm grey.
- **Hover:** border darkens one step.
- **Focus:** border turns Walnut with the 3px walnut halo; no outline.
- **Error:** Rust border and a Rust message under the field; form status line below the button reports error, sending and success in plain sentences.

### Navigation
Wordmark (Albert Sans 600, slightly negative tracking) left, four text links (500) right, request button at the far right. Links have no underline at rest and underline on hover (1px, offset 0.22em). On phones the links wrap to a second row under a Hairline.

### Work Card
A square-cornered photo frame on a Stone placeholder, no border or shadow, caption row underneath: piece name (600) on the left, wood and dimensions (Ink Mute, tabular) on the right. On hover the photograph scales to 1.02 over 900ms inside its frame.

### Step Column
Number (Ink Mute, tabular, "01" to "04"), title in Title style, one short paragraph; columns divided by vertical Hairlines.

## Do's and Don'ts

### Do:
- **Do** let one photographed piece, shown whole in natural light, lead every major view.
- **Do** reserve Walnut for the request action and the request form (The One Voice Rule).
- **Do** caption pieces with name, wood and dimensions in tabular numerals.
- **Do** divide columns with 1px Hairline rules and change ground (Paper to Stone) to separate bands.
- **Do** keep photographs square-cornered and 6px radius for controls only.
- **Do** label generated photography as representative wherever it appears.

### Don't:
- **Don't** add a second accent, a second typeface, italics or all-caps labels.
- **Don't** put surfaces in cards with shadows; the room is flat.
- **Don't** use sliders, badges, ratings or dense product grids in a first viewport.
- **Don't** add testimonials, client logos, prices or figures that are not real.
- **Don't** use a cool or neutral grey anywhere in the palette.
