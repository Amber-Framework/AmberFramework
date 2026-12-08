---
permalink: /tutorial-notes.html
title: Notes and audio logs
parent: Mod Examples
nav_order: 46
---
<!-- {% raw %} -->

# Notes and audio logs

Finished project: `ModSource/Tutorials/ParkNotes` in the [Modder Kit](https://amber-framework.github.io/AmberFramework/files.html#AmberFramework-ModderKit.zip)

This page makes Park Notes, a mod with a note and an audio log lying by the Snackbar. The player picks them up with E like the game's own, and they stay in the Data menu

The finished mod is in `ModSource/Tutorials/ParkNotes`

![The note selected in the Data menu, under Keys](../assets/images/notes-note.jpg)

Unreal Engine is needed to cook their world classes. See [Build and install](../reference/build.md)

## 1. The world classes

Each one needs its own class to lie in the world. `SourceArt/assets.json`:

```json
{
  "destination": "/Game/Mods/ParkNotes",
  "assets": [
    {"type": "item", "name": "Note", "template": "StatueLabNote01", "mesh": "/Game/Art/World/ZN10_Labs/Lab_Props/SM_ElectroFolder_A", "equipped": false},
    {"type": "item", "name": "Tape", "template": "AudioLogFTUE_Explosion", "mesh": "/Game/Art/Items/General/Audio_Log/SM_Cassette_Tape_A", "equipped": false}
  ]
}
```

`template` is a note or audio log of the game. A `mesh` of your own works here as in any [model](../reference/models.md)

## 2. The manifest

```lua
items = {
    {name = "Note", template = "StatueLabNote01", displayName = "note.name", description = "note.text",
     category = "Stuff", subcategory = "Stuff.Keys", model = "Note"},
    {name = "Tape", template = "AudioLogFTUE_Explosion", displayName = "tape.name", audioLog = "tape",
     category = "Stuff", subcategory = "Stuff.Keys", model = "Tape"},
},
world = {
    {actor = "/Game/Mods/ParkNotes/Items/BP_Note_World.BP_Note_World_C", at = {-114700, 121850, -2680}},
    {actor = "/Game/Mods/ParkNotes/Items/BP_Tape_World.BP_Tape_World_C", at = {-114600, 121950, -2680}},
},
```

| Key | Meaning |
| --- | --- |
| `description` | The note's text |
| `audioLog` | Name of a dialog in the mod's `dialogs` folder, which the tape plays. See [Add spoken lines](../advanced/tutorial-lines.md) |
| `category` | The Data menu's category: `Ominent`, `Stranger`, `Places` or `Stuff` |
| `subcategory` | The section inside it, such as `Stuff.Keys` or `Ominent.Park` |

Your own categories and sections: [Data menu](tutorial-data.md)

Any of these three keys makes the item a key item, which the framework also adds to the game's key item table, the one the Data menu lists

A key item in the world is a placed actor, like the game's notes, so `world` uses `actor` and the class from step 1. The game saves it: once picked up, it stays gone

## 3. The tape's lines

`dialogs/tape.json`:

```json
{
  "speaker": {"name": "tape.speaker"},
  "start": "one",
  "nodes": {
    "one": {"say": "tape.one", "next": "two"},
    "two": {"say": "tape.two"}
  }
}
```

Add `"tape.speaker": "Picnic Organizer"` to `text/enus.json`. The Data menu looks up the speaker when it builds the transcript. Register the speaker in `content/scripts/speaker.lua` each time a world loads

```lua
return function(api)
    api.onWorld(function()
        api.conversation.registerSpeaker("tape.speaker")
    end)
end
```

![Picnic Tape in the Data menu with both lines attributed to Picnic Organizer](../assets/images/notes-tape.jpg)

## The date

The Data menu shows a date under the name. Set it with `fields = {KeyItemDateDay = 3, KeyItemDateMonth = 6, KeyItemDateYear = 90}`. Without it the item shows its template's date

## From a script

`api.giveKeyItem(row)` gives a note or tape to the party directly, for example as a reward. The game announces it and opens the note like a picked up one

```lua
api.giveKeyItem("ParkNotes_Note")
```

## Check

[Build and install](../reference/build.md) the mod. Visit the note and tape near the Snackbar. Collect them and find their entries in the Data menu

Next: [Outfits](tutorial-outfit.md)
<!-- {% endraw %} -->
