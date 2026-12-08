---
title: Home
nav_order: 1
---
<!-- {% raw %} -->

# Amber Framework

Amber Framework lets many mods change Grounded 2 at once. Mods add new rows to the game's data tables and change single values instead of replacing game files. Two mods can edit the same item as long as they change different values, and a mod keeps working after a game update as long as the rows and values it uses still exist. See [What Amber Framework does](reference/how-it-works.md)

| Part | What it does |
| --- | --- |
| Grounded 2 Mod Manager | Installs mods, shows problems such as missing dependencies, starts the game with the mods that are on and cleans up when the game closes |
| Framework | A UE4SS mod inside the game that applies the mods' data, models, loot and scripts |
| Editor plugin | An Amber Framework menu in Unreal Editor 5.7 for creating and packing mods |

## Where to start

I want to play with mods
: Read [Playing with mods](players/players.md)

I want to make my first mod
: Follow [First mod](examples/tutorial-first-mod.md). In about ten minutes you change a sword's damage and go through the whole process, from looking up names to testing in the game

I want a working project to start from
: Choose by feature in [Mod Examples](examples/tutorials.md)

I need my own game behavior or interface
: See [Advanced Modding](advanced/advanced.md) for scripts, saved progress, controls, rigs and Blueprints

I need the details of one feature
: See the [Reference](reference/reference.md)

Something does not work
: See [Troubleshooting](troubleshooting/troubleshooting.md) and the [FAQ](reference/faq.md)

## Example mods

These projects come with the framework. Find the other projects in [Mod Examples](examples/tutorials.md) and [Advanced Modding](advanced/advanced.md)

| Mod | Shows |
| --- | --- |
| [Steel Gear](examples/tutorial-item.md) | A new resource and a helmet with recipes, a Ranger terminal entry other mods add to, an Oven recipe, an extra loot drop |
| [Arsenal Weapons](examples/tutorial-model.md) | The AK-74, a ranged weapon with its own model, LODs, fire projectiles and settings, and the Fire Dagger with its own model, glowing blade and a fire combo |
| [Game Tweaks](examples/tutorial-first-mod.md) | Changes to existing game data only, such as the Crimson Saber's damage, recipe and look, loot and creature health |
| [Slot Machine](advanced/tutorial-building.md) | A building with a poseable model, a gameplay script, prizes and text on the model |
| [Base Buildings](examples/tutorial-storage.md) | A storage chest with 60 slots, a glowing decoration, an animated windmill and pictures for sign frames, sold at the Ranger terminal |
| [Energy Soda](examples/tutorial-food.md) | A drink with its own status effect, texts in 11 languages |
| [Giant Aphid](advanced/tutorial-creatures.md) | A new creature with its own model on the game's aphid skeleton, its own wander range and loot, living in a habitat east of the Snackbar |
| [Custom Mount](advanced/tutorial-mount.md) | A rideable chest with its own rig, saddle, attacks, native hatching, evolution and mutations |
| [Custom Station Window](advanced/tutorial-station-window.md) | An authored window with native interaction, keyboard navigation and controls for its station |
| [Snackbar Map](examples/tutorial-level.md) | Map changes with removed pieces and foliage, a level of the mod, a moved pickup and items on the ground |
| [Radio Dialog](advanced/tutorial-dialogs.md) | A terminal by the Snackbar with its own speaker, screen pictures and a conversation |
| [Sound and Music](examples/tutorial-sounds.md) | Positional sounds, music, ambience and replacement game sounds |
| [Particle Effects](examples/tutorial-vfx.md) | Custom Niagara systems in the world, from scripts and attached to actors |
| [Creature Appearance Variants](examples/tutorial-looks.md) | Weighted creature appearance variants and looks restricted to an area |
| [Calendar Events](examples/tutorial-events.md) | Seasonal effects and sounds controlled by a dated event |
| [Player Mesh Replacement](advanced/tutorial-player.md) | Replacement body and head meshes with a selectable native character |
| [Cosmetic Slots](examples/tutorial-transmog.md) | Independent visual parts that preserve equipped items and their stats |
| [Inventory Panels](advanced/tutorial-panels.md) | An inventory button and a panel with native controls |
| [Chat Messages](examples/tutorial-chat.md) | Arbitrary text posted to the existing chat, with author labels, colors and translations |
| [Emote Entries](advanced/tutorial-emotes.md) | A custom animation and icon in the native emote wheel |
| [Action Wheel](advanced/tutorial-wheel.md) | Native wheel entries that call a mod's script |
| [Character Reactions](advanced/tutorial-reactions.md) | Character conversations triggered by seeing a creature or entering a place |
| [Mods Menu](players/play-in-game.md) | The in-game Mods screen, as a separate mod |

## Requirements

- Grounded 2 on Steam. The mod manager adds the UE4SS build the framework needs on its first start ([First setup](players/play-setup.md))
- For mods with models, textures or Blueprints: Unreal Engine 5.7 and an authoring project ([Authoring setup](reference/authoring.md)). Data, text and scripts need no Unreal Engine
<!-- {% endraw %} -->
