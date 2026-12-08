---
permalink: /tutorials.html
title: Mod Examples
nav_order: 3
has_children: true
has_toc: false
---
<!-- {% raw %} -->

<a id="tutorials"></a>

# Mod Examples

Start with [First mod](tutorial-first-mod.md) to change an item and check it in game. [Game files](tutorial-game-files.md) shows how to find the rows, meshes and textures the examples use

The [Modder Kit](https://amber-framework.github.io/AmberFramework/files.html#AmberFramework-ModderKit.zip) contains the example projects. Each guide points to its source folder or lists the files to use, followed by a build and an in-game check

## Items, recipes and effects

| Guide | What it shows | Assets in the example |
| --- | --- | --- |
| [Items and recipes](tutorial-item.md) | New items from templates, recipes, item names in several languages, a Ranger terminal entry | Custom icon textures |
| [Food and drink](tutorial-food.md) | Status effects, consumables, drinks and food | Existing drink model and icon |
| [Bow ammunition](tutorial-ammo.md) | An arrow for every bow, an attack with an effect on hit, a flying arrow of your own | Custom projectile mesh and icon |
| [Trinkets](tutorial-trinket.md) | An item for the trinket slot with an effect while worn, a trinket icon | Custom icon texture |
| [Bandages](tutorial-consumable.md) | A consumable that is not food, healing over time, a recipe in the crafting menu | Custom icon texture |
| [Status effects](tutorial-effects.md) | Own effect rows and icons, effects on a weapon's hits, `api.effects` in scripts | Custom status-effect icon |
| [Ranger terminal recipes](tutorial-shop.md) | New terminal entries, adding to another mod's entry, selling buildings | Existing terminal and item assets |
| [Station recipes](tutorial-station.md) | Recipes at the Oven, Kiln, Jerky Rack and other stations, production time | Existing station and item assets |
| [Custom crafting stations](tutorial-own-station.md) | A copy of the Oven with its own name and recipes | Custom building class and icon |
| [Enhancements](tutorial-enhancement.md) | An own choice at the Smithing Station with its own icon, item and damage | Custom icon texture |
| [Mutations](tutorial-mutation.md) | A mutation on the game's screen with its own icon, tiers counted by a script, and Luck as reward | Custom icon and world variable |
| [Ranger challenges](tutorial-bounty.md) | Craft, build and kill challenges in the game's list, with a Raw Science reward | Custom Ranger Challenge classes |

## Models and appearances

| Guide | What it shows | Assets in the example |
| --- | --- | --- |
| [Weapon models](tutorial-model.md) | Importing a model, materials, cooking, placing the model in the hand | Custom weapon mesh, materials and textures |
| [Off-hand lights](tutorial-tool.md) | A lantern on the torch with its own model, burn time and use under water | Custom lantern mesh and textures |
| [Appearance settings](tutorial-presets.md) | A setting that switches an item's texture or model, several looks in one mod | Custom canteen textures |
| [Asset replacements](tutorial-replacement.md) | Replacing a shared texture at its original path and changing an item's appearance with `skins` | Custom canteen texture |
| [Decorations](tutorial-decor.md) | A building that only looks nice, with a model, a glow, a recipe and a terminal entry | Custom mesh and material |
| [Outfits](tutorial-outfit.md) | A look worn over any armor, chosen in the settings, like the Founders armor skins | Custom clothing meshes and textures |
| [Cosmetic slots](tutorial-transmog.md) | Independent cosmetic appearances over equipped armor, with a toggle and saved selections | Existing armor meshes |
| [Creature appearance variants](tutorial-looks.md) | Variants of a creature's textures picked at random, weights, looks bound to an area or a place | Custom creature textures |
| [SCA.B color themes](tutorial-color-theme.md) | A color theme for the SCA.B interface, picked in the Data menu like the game's | Custom theme texture |

## Buildings and the world

| Guide | What it shows | Assets in the example |
| --- | --- | --- |
| [Storage chests](tutorial-storage.md) | A storage building with its own model and size, and the sizes of the game's chests | Custom chest mesh, building class and icon |
| [Chest replacements](tutorial-chest.md) | A new model, icon, size and sounds for a chest of the game | Custom chest mesh, icon and sounds |
| [Beds](tutorial-bed.md) | A new bed to build, the same look for a game bed through a setting | Custom bed mesh, building class and textures |
| [Creature spawn replacements](tutorial-spawns.md) | Change what the game's spawners spawn, keeping kills and respawns | Existing encounter classes |
| [Walls, floors and doors](tutorial-walls.md) | Pieces on the building grid with their own material in the build menu, a door with its own leaf | Custom meshes, textures and building classes |
| [Sign pictures](tutorial-signs.md) | Your own pictures in the sign frames' Image Selector | Custom sign textures |
| [Map locations](tutorial-places.md) | Places a player discovers, with the game's banner, a map icon and a Data menu page | Custom map image |
| [World item placement](tutorial-world.md) | Place a pickup that is recorded in the save and is not replenished after collection | Existing item assets from dependency mods |
| [Map changes](tutorial-level.md) | Removing map pieces and foliage, adding a level, moving pickups | Custom level |
| [Fixed fast-travel stations](tutorial-teleport.md) | A PTS station of the game at a fixed place, its names, repair and travel rules | Existing PTS station class |
| [Buildable fast-travel stations](tutorial-teleport-building.md) | A building that becomes a PTS station, names in build order | Custom building and station classes |
| [Notes and audio logs](tutorial-notes.md) | A note and a tape to find in the world, kept in the Data menu | Custom note and audio-log assets |

## Text, controls and ambience

| Guide | What it shows | Assets in the example |
| --- | --- | --- |
| [Game translation](tutorial-translation.md) | The game's own lines in another language, and a new language in the menu | Text tables generated by the packer |
| [Text and translations](tutorial-localization.md) | Item, effect and building text in the game's 11 languages | Text tables generated by the packer |
| [Rebindable controls](tutorial-key.md) | A key in the game's Options, a button in the mod's settings | Existing marker assets |
| [Chat messages](tutorial-chat.md) | Localized author labels and colored messages in the native chat log | Text tables generated by the packer |
| [Trail marker icons](tutorial-markers.md) | Your own icons and colors for Trail Markers, in the world and on the map | Custom icon textures |
| [Visual effects](tutorial-vfx.md) | The game's effects and one of your own at a place, from a script, in the player's hand, for every player | Custom Niagara systems and material |
| [Sound and music](tutorial-sounds.md) | Own sounds at a place, music for a place and in the game's music groups, area sounds, creature sounds, replacing a game sound, sounds from a script | Custom sound waves |
| [Calendar events](tutorial-events.md) | An event of the mod between two dates, effects, music and looks during it or a game holiday, a script when it starts | Existing visual effects and sounds |
| [Data menu](tutorial-data.md) | A category in the left list, sections inside categories, a creature card | Custom Data menu assets |

## Build and share

[Authoring setup](../reference/authoring.md) gets Unreal ready to import or create models, textures, sounds, animations and Blueprints

[Build and install](../reference/build.md) covers packing and cooking. Use [Publish a mod](publishing.md) to prepare the download and choose a version

For custom game behavior, native UI, and Blueprint classes, see [Advanced Modding](../advanced/advanced.md)

<!-- {% endraw %} -->
