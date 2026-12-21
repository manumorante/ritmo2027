---
name: ritmo-add-artists
description: Add new artists to the Ritmo Festival lineup. Use when the user wants to add artists, DJs, or performers to the festival, update lineup.json, add artist translations, or fill in the timetables (set times per stage).
---

# Add Artists to Lineup

## Quick Reference

Adding artists requires modifications in **3 files**:

| File | Content |
|------|---------|
| `data/lineup.json` | Artist data (id, name, image, session_id, br) |
| `data/es.json` | Spanish translations (intro, bio) |
| `data/en.json` | English translations (intro, bio) |
| `public/artists/{id}/` | Optional: artist images |

## Data Structures

### lineup.json Entry

```json
{
  "name": "Artist Name",
  "id": "artist-name",
  "image": "artist-name/artist-name.jpg",
  "session_id": "soundcloud_track_id",
  "br": true
}
```

**Fields:**
- `name`: Display name (required)
- `id`: URL-safe slug, lowercase with hyphens (required)
- `image`: Path relative to `/public/artists/` (optional)
- `session_id`: SoundCloud track ID for embedded player (optional)
- `b2b`: Set `true` on the FIRST artist of a B2B pair (optional)
- `br`: Set `true` for line break after name in lineup display (optional)

### B2B / Duo Handling (IMPORTANT)

B2B acts are **NEVER a single combined entry**. Each artist is always an individual entry with their own ID, name, intro and bio. The rules are:

1. **Each artist gets their own entry** in all 3 files (lineup.json, es.json, en.json)
2. **The first artist** of the B2B pair has `"b2b": true` and **NO `"br": true`** (so both names display on the same line)
3. **The second artist** is placed **immediately after** the first in lineup.json (no other artists between them)
4. **Alphabetical ordering** is applied by the first artist's name; the companion follows directly after
5. In translation files (es.json, en.json), each artist has their own separate intro and bio
6. Bios should mention the B2B partner by name (e.g., "will perform B2B with **Partner Name**")

**Example: "Fuentes-Guerra & Juanito Jones" B2B**

In lineup.json (Fuentes-Guerra is first alphabetically, Juanito Jones follows):
```json
{
  "name": "Fuentes-Guerra",
  "id": "fuentes-guerra",
  "b2b": true
},
{
  "name": "Juanito Jones",
  "id": "juanito-jones",
  "br": true
}
```

In es.json / en.json, TWO separate entries:
```json
"fuentes-guerra": {
  "intro": "...",
  "bio": "..."
},
"juanito-jones": {
  "intro": "...",
  "bio": "..."
}
```

### Translation Entry

```json
"artist-id": {
  "intro": "One sentence introduction",
  "bio": "<p><strong>Artist Name</strong> bio...</p><p>More paragraphs...</p>"
}
```

**Bio format:** `<p>` for paragraphs, `<strong>` for emphasis, `&amp;` for &

## Workflow for Multiple Artists

### Step 1: Receive Artist List

User provides list in any format. Extract for each artist:
- Name (required)
- Intro Spanish (required)
- Bio Spanish (required)  
- SoundCloud ID (optional)

### Step 2: Process All Artists

For each artist, generate:
1. **ID**: lowercase, hyphens, no special chars (e.g., "Kim Ann Foxman" → `kim-ann-foxman`)
2. **English translation**: Translate intro and bio from Spanish

### Step 3: Batch Update Files

**Update all 3 files in a single pass:**

1. **lineup.json** - Add all new entries to the `lineup` array, maintaining alphabetical order by `id`

2. **es.json** - Add all Spanish translations under `"artists"` object, alphabetically by ID

3. **en.json** - Add all English translations under `"artists"` object, alphabetically by ID

### Step 4: Images (If Provided)

For each artist with image:
1. Create folder: `public/artists/{id}/`
2. Save image as: `{id}.jpg`
3. Set in lineup.json: `"image": "{id}/{id}.jpg"`

## Input Format Examples

User can provide artists in any format:

**Format 1: Simple list**
```
- Artist One: intro text here. Bio paragraph one. Bio paragraph two.
- Artist Two: intro text here. Bio text here.
```

**Format 2: Structured**
```
Nombre: Artist Name
Intro: Intro text
Bio: Bio paragraphs
SoundCloud: 123456789
---
Nombre: Another Artist
...
```

**Format 3: Markdown/Notes**
Any reasonable format - parse and extract the data.

## Example: Adding 3 Artists

**Input:**
```
1. DJ Shadow - Pionero del hip-hop instrumental desde California. Bio completa aquí...
2. Four Tet - Productor británico de electrónica experimental. Bio completa aquí...
3. Floating Points - Músico y DJ de Londres. Bio completa aquí...
```

**Result in lineup.json:**
```json
{
  "name": "DJ Shadow",
  "id": "dj-shadow",
  "br": true
},
{
  "name": "Floating Points",
  "id": "floating-points",
  "br": true
},
{
  "name": "Four Tet",
  "id": "four-tet",
  "br": true
}
```

**Result in es.json (under "artists"):**
```json
"dj-shadow": {
  "intro": "Pionero del hip-hop instrumental desde California.",
  "bio": "<p><strong>DJ Shadow</strong>...</p>"
},
"floating-points": {
  "intro": "Músico y DJ de Londres.",
  "bio": "<p><strong>Floating Points</strong>...</p>"
},
"four-tet": {
  "intro": "Productor británico de electrónica experimental.",
  "bio": "<p><strong>Four Tet</strong>...</p>"
}
```

**Result in en.json:** Same structure with translated content.

## Timetables

The schedule lives in `timetables` in `data/lineup.json`: one object per day (`friday`, `saturday`), each with two stages, `mordisco` (main) and `latido` (second). The home shows the schedule button once `friday.mordisco` has slots.

```json
"friday": {
  "start": 17,
  "totalHours": 13,
  "mordisco": [
    { "start": 18, "end": 21, "name": "FUENTES-GUERRA & JUANITO JONES" },
    { "start": 21, "end": 24, "name": "KIM ANN FOXMAN" },
    { "start": 24, "end": 26.5, "name": "JOHN TALABOT" }
  ],
  "latido": []
}
```

- `start` / `totalHours`: first hour of the grid and how many rows it has. The last slot's `end` must not pass `start + totalHours`.
- Slot `start` / `end`: hours as numbers. After midnight keep counting (`24` = 00:00, `26.5` = 02:30). Only `.5` is supported for minutes.
- `name`: display text, not linked to the artist `id`. Uppercase; a B2B is one slot (`"A & B"`).
- Slots are stacked in order, so they must be contiguous. Only the gap before the first slot is drawn; for a gap in between, add a slot with `"name": ""`.

## Validation Checklist

After batch update, verify:
- [ ] All artist IDs are unique (no duplicates with existing artists)
- [ ] IDs match exactly across the 3 files
- [ ] Bio HTML is valid (matching tags)
- [ ] All entries are alphabetically ordered in each file
- [ ] JSON syntax is valid (run linter)
- [ ] Timetable slots per stage are contiguous and end within `start + totalHours`

## Tips

- Always maintain alphabetical order by `id` in all files
- Default `"br": true` for new artists unless specified otherwise
- Translate bios maintaining the same `<p>` and `<strong>` structure
- If SoundCloud ID not provided, omit the `session_id` field entirely
