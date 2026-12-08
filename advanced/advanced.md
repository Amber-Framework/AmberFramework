---
permalink: /advanced.html
title: Advanced Modding
nav_order: 3.5
has_children: true
has_toc: false
---
<!-- {% raw %} -->

# Advanced Modding

Start with the [Mod Examples](../examples/tutorials.md) when the manifest or a framework helper already does the job. Use these guides when you need to write behavior that reacts to events, track progress in a save, add controls to a game screen, or author a Blueprint or rig

## Runtime behavior and saved state

Use a [gameplay script](../reference/scripting.md) when an interaction or game event must run your own logic. Register work that needs the loaded world in `api.onWorld`. Keep progress such as a quest stage or a counter in [World variables](../reference/scripting.md#world-variables). Reload the same world and check that the value comes back and any reward is given only when intended

| Guide | What it shows | Assets in the example |
| --- | --- | --- |
| [Scripted buildings](tutorial-building.md) | A building with its own class, a rigged model, a gameplay script | Custom skeletal mesh, building class and sounds |
| [Creature habitat controls](tutorial-lever.md) | Creatures that spawn only while a saved variable holds, switched by a building | Custom building class and habitat level |
| [Character reactions](tutorial-reactions.md) | Native sight reactions on creatures and props, plus conversations at places | Conversation set and world variable |
| [Terminal dialogs](tutorial-dialogs.md) | Conversations with answers, your own speaker, terminal pictures, questions and calls from Sloane | Custom dialog and terminal assets |
| [Character conversations](tutorial-lines.md) | Subtitles between characters, played at a place or from a script | Custom conversation set |
| [Quests](tutorial-quests.md) | Quests in the game's list, objectives with markers, set by dialogs and scripts | Custom quest and dialog assets |

## Native UI

Use [mod settings](../reference/create-a-mod.md#settings) for options the player changes in the Mods screen. Use [the UI API](../reference/scripting.md#interactive-panels-and-inventory-buttons) when the player needs to perform an action from the inventory, a building window, or a wheel. Test opening the UI again and returning to the previous screen after closing it

| Guide | What it shows | Assets in the example |
| --- | --- | --- |
| [Building window buttons](tutorial-window-button.md) | A button in the window of chests and stations, the building's inventory from a script | Existing building windows |
| [Authored station windows](tutorial-station-window.md) | A building window with an editable layout, native target initialization and Blueprint controls | Custom Widget Blueprint and building class |
| [Inventory panels](tutorial-panels.md) | Rebindable inventory buttons and interactive panels with native input and closing | Existing UI widgets |
| [Action wheels](tutorial-wheel.md) | Native wheel pages, localized actions, disabled entries and callbacks | Custom icon textures |

## Blueprints, rigging and animation

Use the [authoring project](../reference/authoring.md) when a feature needs a Blueprint class, an animated object, or a model fitted to the game's skeleton. Check the imported rig in the reference pose and in motion, and check that any sockets and components the game uses still line up. For map edits that need new geometry, see [Making a level](../examples/tutorial-level.md#3-new-objects-a-level-of-the-mod)

| Guide | What it shows | Assets in the example |
| --- | --- | --- |
| [Player mesh replacement](tutorial-player.md) | Replace an existing player's body and head meshes with a live appearance setting | Custom skeletal meshes and textures |
| [Animated models](tutorial-animation.md) | Moving parts and a looping animation, on a decoration or a held item | Custom skeletal mesh and animation |
| [Emotes](tutorial-emotes.md) | Entries in the native emote wheel, custom animation montages and scripted playback | Custom animation montage and icons |
| [Scripted object spawning](tutorial-spawn.md) | Placing objects of a class of the mod from a script, fixing them to the player | Custom umbrella mesh |
| [Custom creatures](tutorial-creatures.md) | A new creature based on a game one, with its own name, health, size, model and habitat | Custom skeletal mesh and habitat level |
| [Custom mounts](tutorial-mount.md) | A rideable creature with its own rig, saddle, attacks, hatching, evolution and mutations | Custom skeletal meshes, rider sockets and hatching data |

## Shared worlds

Keep changes to the saved world on the host and let each player handle their own display and input. [Multiplayer](multiplayer.md) explains which systems run on each side, who installs the mod, and how a mod can send messages between players

<!-- {% endraw %} -->
