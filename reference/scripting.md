---
permalink: /scripting.html
title: Scripting
parent: Reference
nav_order: 4
---
<!-- {% raw %} -->

# Scripting

Files in `content/scripts/*.lua` are the mod's code. They load in file name order when the game starts and have the whole [UE4SS Lua API](https://docs.ue4ss.com/lua-api.html): finding objects, calling game functions, hooks, key binds. Each one returns a function that receives the `api` table with Amber's helpers and the mod's settings:

```lua
return function(api, settings)
    api.log("loaded")
end
```

The function runs once, early, before the world exists. Register callbacks there (`onBuilding`, `onKey`, `onSettings`, `after`) and touch the world only inside them. All callbacks run on the game thread

`settings` is the mod's settings table. Its values change when the player edits them in the [Mods screen](../players/play-in-game.md)

Tutorial: [Scripted buildings](../advanced/tutorial-building.md). Full example: `ModSource/SlotMachine/content/scripts/slot_machine.lua`

## Contents

- [api reference](#api-reference)
- [Buildings](#buildings)
- [Creatures](#creatures)
  - [Combat phases and reinforcements](#combat-phases-and-reinforcements)
  - [MIX.R defense](#mixr-defense)
- [Scanner and pickup banners](#scanner-and-pickup-banners)
- [Text on a model](#text-on-a-model)
- [Keys](#keys)
- [Windows](#windows)
- [Interactive panels and inventory buttons](#interactive-panels-and-inventory-buttons)
- [Chat messages](#chat-messages)
- [Emotes](#emotes)
- [Character reactions](#character-reactions)
- [Action wheels](#action-wheels)
- [World variables](#world-variables)
- [Trust and errors](#trust-and-errors)

## api reference

| Function | Returns | Meaning |
| --- | --- | --- |
| `api.log(text)` | | Writes `[CF] <mod>: text` to the UE4SS log |
| `api.onBuilding(row, fn)` | | Calls `fn(building)` for every building of that row, see [Buildings](#buildings) |
| `api.encounters.phases(creature, phases)` | Handle with `cancel()` | [Timed and health phases](#combat-phases-and-reinforcements) |
| `api.encounters.reinforce(at, group)` | Spawn count | [Summon creatures](#combat-phases-and-reinforcements) |
| `api.encounters.boss(creature, spec)` | Phase controls | [Give a creature boss phases](#boss-phases) |
| `api.encounters.wave(at, spec)` | Encounter actor | [Spawn an encounter](#encounter-waves) |
| `api.encounters.mixr(spec)` | Building actor | [Place a MIX.R](#mixr-defense) |
| `api.onCreature(row, fn)` | | Calls `fn(creature)` for every creature of that row near the players, see [Creatures](#creatures) |
| `api.actionKeys(name)` | List of key bindings | [Read an action's current keys](#keys) |
| `api.onKey(name, fn)` | | Calls `fn()` when the key is pressed, see [Keys](#keys) |
| `api.onContentReady(fn)` | | Calls `fn()` after this mod's table declarations and asset preloading succeed, and again if that content is rebuilt. Register native data here, then use `onWorld` for restored actors |
| `api.onWorld(fn)` | | Calls `fn()` once each time a world is loaded |
| `api.loadClass(path[, keep])` | class or `nil` | Loads a Blueprint class such as `/Game/UI/Buttons/UI_IconSelectorButton.UI_IconSelectorButton_C` and returns the class the game keeps using. Load a class this way before `RegisterHook` on its functions. The engine can unload a class nobody uses and load it again later, which drops hooks on the old one, so check `class:GetAddress()` and hook again when it changes. `keep = true` holds the class for the whole session, for a class whose defaults the mod changes |
| `api.text(key, args)` | string | The mod's text for a key of its [language files](../examples/tutorial-localization.md), in the player's language. `{name}` in the text is replaced by `args.name` |
| `api.onLanguage(fn)` | | Calls `fn()` when the player switches the game's language |
| `api.onSettings(fn)` | | Calls `fn(key, value)` when the player changes a setting in the game or presses a `button` setting |
| `api.after(ms, fn)` | | Calls `fn()` once after `ms` milliseconds. Call `cancel()` on the returned handle to stop it |
| `api.random(n)` | 1 to n | Whole random number |
| `api.player()` | `{X, Y, Z}` | Player position in cm |
| `api.playSound(path, volume, pitch)` | | Plays a sound asset of a mod or the game for this player, at the same volume wherever they stand. `volume` and `pitch` default to 1. Example: [Chest replacements](../examples/tutorial-chest.md) |
| `api.playSoundAt(path, at, volume, pitch)` | | Plays a sound asset at `at = {X, Y, Z}`, fading with distance as far as the asset's `falloffDistance`. Example: `ModSource/SlotMachine/content/scripts/slot_machine.lua` |
| `api.view()` | `{origin, forward}` | Camera position and direction |
| `api.vfx.play(effect, at, {rotate, scale, everyone})` | handle | Plays an effect at `at = {x, y, z}` in this player's game: a Niagara system, an old particle system or a game effect asset of the mod (`VFX/NS_Sparkles`) or the game (full path). With `everyone = true` on the host it plays in every player's game. Tutorial: [Visual effects](../examples/tutorial-vfx.md) |
| `api.vfx.attach(effect, target, {socket, at, rotate, scale})` | handle | An effect that moves with `target`: `nil` for this player, a creature, a building or an actor. `socket` is a bone or socket of its mesh, such as the player's `r_hand_JNT`. `at` and `rotate` are relative to it |
| `api.scanner.setRange(kind, distance)` | Previous range | Changes the local player's detection distance for a whole channel |
| `api.scanner.track{at, kind, icon, pickup}` | signal | Adds a target to the SCA.B scanner. Use `actor` instead of `at` for moving targets |
| `api.ui.pickup{text, title, icon, style, amount, sound}` | | Queues a local [pickup banner](#scanner-and-pickup-banners) |
| `api.sound.play(sound, at, {volume, pitch, distance, everyone})` | handle | Plays a sound of the mod (`Audio/SFX_Chirp`) or the game at `at = {x, y, z}`, heard as far as `distance` cm, or flat for this player without `at`. With `everyone = true` on the host it plays in every player's game. Tutorial: [Sound and music](../examples/tutorial-sounds.md) |
| `api.sound.attach(sound, target, {socket, volume, pitch, distance})` | handle | A sound that moves with `target`: `nil` for this player, a creature, a building or an actor, at a `socket` of its mesh |
| `api.music.play(sound, {fadeIn, fadeOut, everyone})` | | Plays a sound as this player's music instead of the area's |
| `api.music.stop({everyone})` | | Brings the area's music back |
| `api.events.active(name)` | boolean | Whether an event of the mod or a game holiday such as `Halloween` is on. Tutorial: [Calendar events](../examples/tutorial-events.md) |
| `api.events.on(name, {start, stop})` | | Calls `start()` when the event begins, also when a world loads during it, and `stop()` when it ends |
| `api.facing(normal, up)` | `{Pitch, Yaw, Roll}` | Rotation whose forward is `normal`, for labels lying on a surface. `up` defaults to `{X = 0, Y = 0, Z = 1}` |
| `api.science.get()` | number | Raw Science of the party |
| `api.science.add(n)` | `true` | Adds Raw Science |
| `api.science.remove(n)` | boolean | Removes it. Returns `false` and changes nothing if the party has less |
| `api.giveKeyItem(row)` | | Gives a note or audio log to the party. Tutorial: [Notes and audio logs](../examples/tutorial-notes.md) |
| `api.drop(item, count, at, velocity)` | `true` | Spawns `count` (1 to 999) of an item row at `at = {X, Y, Z}`. With `velocity = {X, Y, Z}` in cm/s the items are thrown |
| `api.spawn(class, at, rotate)` | actor | Places an actor of a Blueprint class of a mod or the game at `at = {X, Y, Z}`, turned by `rotate = {Pitch, Yaw, Roll}`. It exists in this player's game only and is gone after a reload unless the game saves its class. Tutorial: [Scripted object spawning](../advanced/tutorial-spawn.md) |
| `api.attach(actor, parent, {at, rotate, scale, socket})` | boolean | Fixes an actor to `parent` (an actor or a creature, `nil` for this player) so it moves with it. `at` and `rotate` are relative to the parent, `socket` is a socket of the parent's mesh |
| `api.destroy(actor)` | | Removes an actor from the world |
| `api.aimedBone(building, names, reach, tolerance)` | name or `nil` | The bone from `names` closest to where the player looks, within `reach` cm and `tolerance` cm of the view line |
| `api.tag(actor, name)` | `true` | Adds an actor tag, such as the one a [quest](../advanced/tutorial-quests.md#4-the-marker) marker points at |
| `api.marker(at, {icon, color})` | handle with `remove()` | A marker at `at = {x, y, z}` over the world and on the map, with a Trail Marker's icon and color. `icon` is a name from the mod's [markers](manifest.md#markers) or a game icon number. `color` is a hex from the mod's colors or a game color number. Place it again in `api.onWorld`: it lasts until the world is left |
| `api.places.discover(name)` | boolean | Finds a [place](../examples/tutorial-places.md) of this mod, on the host. `false` if it was found already |
| `api.places.found(name)` | boolean | Whether the party found it. Needs the world |
| `api.places.onFound(name, fn)` | | Calls `fn()` on the host when the party finds it |
| `api.dialog(spec)` | | The game's confirmation window, see [Windows](#windows) |
| `api.windowButton(spec)` | | A button in the bottom bar of a chest, station or workbench window, see [Buttons in building windows](#buttons-in-building-windows) |
| `api.onWindow(spec)` | | The look of a building's window and a function when it opens, see [Buttons in building windows](#buttons-in-building-windows) |
| `api.itemRow(item)` | row name | The `AllItemsTable` row of an item object, such as an entry of an inventory's `GetItems()` |
| `api.mods()` | list | The mods of this session: id, name, version, author, description, settings |
| `api.modManager()` | object or `nil` | The mods of this session and their settings, which the Mods Menu mod changes. `nil` when the mod manager gave no mod list |
| `api.placement()` | object or `nil` | The held item placement tool for authors, when Developer mode is on in the mod manager |
| `api.authoring.outputDirectory` | string | Folder for files exported by authoring tools. Check `api.authoring` before accessing it. It is available in Developer mode |
| `api.net` | | Messages between players, see [Multiplayer](../advanced/multiplayer.md#messages-between-players) |
| `api.conversation` | | Dialogs of the mod: talking terminals, subtitles, trigger boxes and calls from Sloane, see [Terminal dialogs](../advanced/tutorial-dialogs.md#3-start-it-from-a-script) and [Character conversations](../advanced/tutorial-lines.md) |
| `api.variables` | | Values the game saves with the world, see [World variables](#world-variables) |
| `api.effects` | | Gives, takes and counts status effects and runs a function when the game adds or removes one, see [Status effects](../examples/tutorial-effects.md#4-from-a-script) |

A sound's handle has `stop(fade)`, which can fade it out over seconds, `active()` and `volume(v)`. An effect's handle has `stop()`, which ends it after its last particles, `active()`, and `set(name, value)` for a user parameter of a Niagara system, with the values of the manifest's [vfx](manifest.md#vfx) `parameters`

`player`, `view`, `science` and `drop` need the world. Calling them in the main menu fails. In multiplayer, call `science` and `drop` on the host. Everything else the game offers is reached with UE4SS directly. `ModSource/AmberModMenu` builds its whole screen that way

## Buildings

```lua
api.onBuilding("MyMod_SlotMachine", function(building)
    building.turn("b_lever", "x", 60)
    building.shift("b_button_plus", "y", -2)
end)
```

`onBuilding` takes the full row name with the mod prefix. It runs once for every building of that row that appears, including ones loaded from a save. It only runs for buildings whose row has a [model](models.md)

| Function | Meaning |
| --- | --- |
| `building.valid()` | `false` once the building is gone |
| `building.key()` | Unique id of this building for the session |
| `building.location()` | Building position `{X, Y, Z}` |
| `building.bone(name)` | World position of a bone |
| `building.boneAxes(name)` | World directions of the bone's axes `{x, y, z}` |
| `building.turn(name, axis, degrees)` | Rotates a bone from its rest pose. `"x"` rolls, `"y"` pitches, `"z"` yaws. Absolute, not added |
| `building.shift(name, axis, cm)` | Moves a bone from its rest position along its own axis. Absolute |
| `building.part(name, mesh, {offset, rotation})` | One more static mesh on the building, by its object path. Calling it again with the same name moves it |
| `building.label(name, text, options)` | Text on the model, see below |
| `building.isOpen()` | Whether a building with the game's open and close part is open: a door open, a switch on |
| `building.onOpenChanged(fn)` | Calls `fn(open, player)` each time it opens or closes, from the game's own event |
| `building.tag(name)` | Adds an actor tag to the building, for a [quest](../advanced/tutorial-quests.md#4-the-marker) marker |
| `building.actor` | The building's actor, for the game's own functions on it |

`turn` and `shift` need the model to have `"poseable": true` in `SourceArt/assets.json`

### Buildings a player uses

A building with a model of the mod has no use of its own. `api.usable` gives it the game's prompt, the way the game's own buildings show "Activate" or "Open":

```lua
local bell = api.usable("MyMod_Bell", {
    text = {text = "bell.ring"},
    icon = "hand",
    use = function(building, player) api.playSoundAt("/Game/Mods/MyMod/Sounds/Bell.Bell", building.location()) end,
})
```

| Key | Meaning |
| --- | --- |
| `text` | The prompt: plain text, or `{text = key}` from the mod's text files, which follows the player's language |
| `icon` | `hand` (default), `talk`, `repair` or `dot`: the game's icon by the cursor |
| `use` | `fn(building, player)`, called on the host when a player presses the use key on a finished building of the row |
| `hold` | Optional `{text, use}`: a second prompt for the use key held, the way a chest shows "Hot Deposit". Its `use` is called like the first one |

The returned handle changes the prompts: `bell.setText({text = "bell.rung"})`, and `setHoldText` for the held one. The other keys on a building prompt belong to the game: F moves it, X recycles it. Example: `ModSource/SlotMachine/content/scripts/slot_machine.lua` spins with E and changes the bet with E held. A building of a game class that has a use of its own, such as a switch, keeps the game's: see [Creature habitat controls](../advanced/tutorial-lever.md)

## Creatures

```lua
api.onCreature("GiantAphid_Aphid", function(creature)
    creature.onDamaged(function(amount)
        api.drop("Honeydew", 1, creature.location())
    end)
end)
```

`onCreature` takes a row of `Table_CharacterData`, a game creature such as `Ant_Soldier_Black` or a mod's own with its prefix. Far from the players a creature is only a record, and the game makes the full creature when a player comes near. The function runs each time that happens, and once for every living creature already near when a world loads

| Function | Meaning |
| --- | --- |
| `creature.valid()` | `false` once the full creature is gone, dead or far again |
| `creature.key()` | Unique id of this full creature for the session |
| `creature.row()` | Its row in `Table_CharacterData` |
| `creature.location()` | Position `{X, Y, Z}` |
| `creature.health()` | Current and maximum health, two numbers |
| `creature.dead()` | `true` once it died |
| `creature.behavior()` | What its AI does now, for example `"Wander"`, `"Flee"`, `"Combat"` or `"Idle"` |
| `creature.moveTo(at, radius)` | Its AI walks to `at = {X, Y, Z}` and stops within `radius` cm, 50 by default. Returns `false` when no path leads there. The behavior tree gives it the next goal afterwards |
| `creature.kill()` | Kills it, as if its health ran out |
| `creature.onDamaged(fn)` | Calls `fn(amount)` each time it takes damage |
| `creature.onDeath(fn)` | Calls `fn()` when it dies |
| `creature.actor()` | The creature's actor, for the UE4SS API |

A creature's AI runs on the host, so in multiplayer `onDamaged` and `moveTo` work in the host's scripts. Behavior settings and own behavior trees are in [Custom creatures](../advanced/tutorial-creatures.md#5-behavior-and-loot)

### Combat phases and reinforcements

Requires Amber Framework 0.3.0 or later

This larva calls two mites when its health falls to half. After ten seconds in combat it calls an Orb Weaver Jr. Either can happen first

```lua
local spider = "/Game/Blueprints/Creatures/Spider/Small/BP_Spider_Small_Wave.BP_Spider_Small_Wave_C"

api.onCreature("Larva", function(creature)
    if not api.net.isHost() then return end
    api.encounters.phases(creature, {
        {health = 0.5, radius = 180, enemies = {{creature = "Mite", count = 2}}},
        {seconds = 10, enemies = {{class = spider}}},
    })
end)
```

Each entry fires once per registration. Use either a fraction of maximum health or seconds spent in combat. Use `0 < health <= 1` for a living creature and `creature.onDeath(fn)` for death. Amber samples health and combat about every quarter second. The timer pauses outside combat. If one hit crosses several thresholds, they fire in list order while the creature is alive

An entry can run `enter(creature, index)` with or without `enemies`. If a summon fails, Amber logs the error and still calls `enter` once while the phase is active. It leaves any creatures already spawned in place. For example, `{health = 0.25, enter = function(c) api.effects.add(c, "MyMod_Frenzy") end}` applies your own effect. The returned handle has a `cancel()` function that stops pending phases

Call `api.encounters.reinforce(creature.location(), {radius = 180, enemies = {{creature = "Mite", count = 2}}})` to spawn the same pair from a script. It returns the number spawned. Reinforcements use their own AI. Avoid summoning the same creature from every member of its own species

### Boss phases

In 0.3.0 the host can give a living creature the game's BossComponent. The creature must not already have one. This example gives a larva three health phases and lets the game alternate two timed phases in combat

```lua
api.onCreature("Larva", function(creature)
    if not api.net.isHost() then return end
    local boss = api.encounters.boss(creature, {
        health = {{health = 1}, {health = 0.7}, {health = 0.4}},
        timed = {{duration = 2}, {duration = 3}},
        scripted = {{}, {effects = {"DefaultAmbushAttackDamage"}}},
        randomizeTimed = false,
    })
    boss.setScripted(2)
    local health, timed, scripted = boss.current()
end)
```

Health starts at 1 and decreases to a fraction above zero. Timed phases take a positive duration in seconds. Each phase can list `effects` and `abilities` by row name and a `music` path to a MusicTrackData asset. The creature keeps its original abilities when a phase ends

Outside a boss arena, phase music plays on the host while the creature targets the local player. Scripted phases take priority over timed phases, then health phases. An existing scripted track takes priority over all three

`boss.current()` returns the three phase numbers starting at 1. An inactive scripted phase or an omitted list returns `nil`. Use `boss.setScripted(index)` to select a scripted phase or `boss.advanceTimed()` to advance the timer early. With `matchScripted = true`, the health and scripted lists must have equal lengths and the scripted phase must match before health advances

### Encounter waves

Use `wave` in 0.3.0 when the game should choose spawn points and manage an encounter. For example, the host can call this from a creature handler to send two mites to a nearby position

```lua
local encounter = api.encounters.wave(creature.location(), {
    enemies = {{creature = "Mite", count = 2}},
    offset = {X = 400, Y = 0, Z = 0},
    radius = 160,
    navMesh = true,
    minimumPlayers = 1,
    respawnHours = 12,
})
```

An enemy takes either a creature row or a Blueprint `class` and a count from 1 to 256. Set `target` to a live game actor to assign a combat target. The player minimum ranges from 1 to 4. Omit `respawnHours` for a single wave. The return value is the encounter actor. Terrain and spawn conditions can reduce the number of creatures that appear

### MIX.R defense

Requires Amber Framework 0.3.0 or later

Place a MIX.R in the field east of the Snackbar. Activating it starts a 45-second defense. Two larvae arrive first, then three Orb Weaver Jrs join from the other side

```lua
return function(api)
    local larva = "/Game/Blueprints/Creatures/Larva/Base/BP_Larva_Wave.BP_Larva_Wave_C"
    local spider = "/Game/Blueprints/Creatures/Spider/Small/BP_Spider_Small_Wave.BP_Spider_Small_Wave_C"
    local site = {X=-116300, Y=96000, Z=-4087}

    api.onWorld(function()
        if not api.net.isHost() then return end
        api.encounters.mixr{
            id="SnackbarEast", at=site, health=900, duration=45,
            waves={
                {at=0, offset={X=650,Y=0,Z=80}, radius=180, enemies={{class=larva,count=2}}},
                {at=20, offset={X=-700,Y=0,Z=80}, radius=200, enemies={{class=spider,count=3}}},
            },
        }
    end)
end
```

`mixr` returns the building actor. Set `at` to the world position of the device and `yaw` to its rotation in degrees. Wave times are seconds from activation. The offset uses world axes relative to the device. Set a radius around each spawn point and leave room for enemies on walkable ground

Call `mixr` from `api.onWorld` with the same `id` each time. On first placement Amber finishes construction through the game. Grounded 2 saves the building, its damage and the cooldown after victory. When the building returns, Amber finds it by its native ID and attaches the wave definitions from your mod. The saved location takes precedence over `at`

Use a different ID for each device in your mod. Renaming an ID creates a separate building. Keep the mod installed for its wave definitions

| Field | Default | Meaning |
| --- | --- | --- |
| `id` | Required | Stable name within the mod using letters, digits, underscores or hyphens |
| `health` | 1200 | Maximum HP after the world applies its building health multiplier |
| `duration` | 40 | Seconds to reach full charge |
| `yaw` | 0 | Rotation in degrees |
| `waves[].at` | Required | Start time in seconds, in ascending order and before full charge |
| `waves[].offset` | Zero | Spawn center relative to the MIX.R, in world units |
| `waves[].radius` | 150 | Distance around that center where the game can place enemies |

For waves, phases and reinforcements, use either a creature table row with a placement actor or a cooked creature Blueprint class. A group can mix both forms, for example `enemies = {{creature = "Mite", count = 2}, {class = spider}}`. Counts range from 1 to 256 per entry and default to 1. Amber checks the classes before it schedules a phase or places a device

The activation panel shows one icon for each distinct creature card in the waves. A creature without a bestiary item has no icon

Waves with the same start time spawn together. You can place several devices, but only one defense can run at a time. Test the route from each spawn area to the device. A ground creature can spawn below a ledge and have no way up. Passive creatures can appear without attacking the MIX.R

## Scanner and pickup banners

![Scarab on the SCA.B proximity detector](../assets/images/amber-scanner.png)

This example tracks a stash until the player opens it. Replace `MyMod_Stash` with your own building row. The building needs an open and close component

```lua
return function(api)
    local icon = "/Game/Blueprints/Items/Icons/ICO_CrystalScarab_Part"
    local cue = "/Game/Audio/Sfx/User_Interface/HUD_Global/Scab/ui_radar_detect_molar_Cue"

    api.onBuilding("MyMod_Stash", function(stash)
        if stash.isOpen() then return end
        local signal = api.scanner.track{
            actor = stash.actor,
            kind = "molar",
            icon = icon,
            pickup = {title = "Amber Framework", text = "Prismatic Scale", icon = icon, sound = cue},
        }
        stash.onOpenChanged(function(open)
            if open then signal.collect() end
        end)
    end)
end
```

![Amber Framework announcing a Prismatic Scale](../assets/images/amber-scale.png)

`kind` selects a detector the player has unlocked. The default `"science"` follows Raw Science. `"molar"` and `"party"` use the personal and party collectible channels. The game chooses the nearest eligible target and adjusts the signal strength as you move

In 0.3.0 you can also select `"fieldStation"`, `"tutorialStation"`, `"scab"` or `"lab"`. With a local player in the world, `local old = api.scanner.setRange("science", 9000)` changes the maximum distance in centimeters for **all** science signals, including the game's own. Restore it with `api.scanner.setRange("science", old)`. The distance must exceed the receiver's full-signal distance. For the sound alone, set `audioRange` on the target

For a fixed target, use `at = {x, y, z}` in centimeters. For a creature, use `actor = creature.actor()`. A top-level `sound` sets the transmitter's audio cue. The sound inside `pickup` plays when you collect it

Call `signal.collect()` from your pickup handler after granting the reward. It stops the signal, queues the banner and returns true once. `signal.remove()` stops tracking silently. Both leave an existing actor in the world. To keep a collectible gone after reloading, save the collected flag in a [world variable](#world-variables) and check it before registering the signal again

A pickup can also show a count without a scanner target

```lua
api.ui.pickup{
    style = "science", amount = 5, text = "Amber Shards",
    icon = "/Game/Blueprints/Items/Icons/ICO_CrystalScarab_Part",
    sound = "Audio/SFX_Chirp",
}
```

![Five Amber Shards in a science banner](../assets/images/amber-shards.png)

The default `"molar"` banner shows a heading above the item name. The `"science"` banner shows a large number beside the name. Both accept literal text or a language key such as `text = {text = "scale.name"}`. The banner displays the amount you supply. Your script handles the inventory or currency change

In 0.3.0 the HUD stacks your banner below any active Raw Science or Milk Molar notifications. If several mods send banners together, Amber shows them one at a time

For sound alone, a full game path plays an existing sound asset. A relative path starts in your mod's folder

```lua
api.sound.play("/Game/Audio/Sfx/User_Interface/HUD_Global/Scab/ui_radar_detect_molar_Cue")
api.sound.play("Audio/SFX_Chirp")
```

## Text on a model

```lua
building.label("screen", "BET 10", {
    bone = "b_body",
    offset = {X = 0, Y = 0.2, Z = 0.5},
    rotation = {Pitch = 28, Yaw = -90, Roll = 180},
    size = 9,
    color = {1, 0.85, 0.3},
    font = "title",
})
```

| Option | Default | Meaning |
| --- | --- | --- |
| `bone` | required | Bone the text follows |
| `offset` | `{0, 0, 0}` | Position in the bone's space, in model units |
| `rotation` | `{0, 0, 0}` | Angle in the bone's space, in degrees |
| `size` | 12 | Height of one line in world units |
| `color` | white | `{r, g, b}` or `{r, g, b, a}`, 0 to 1 |
| `font` | `"title"` | `"title"` (headings such as item names), `"body"` (descriptions) or a loaded font asset path |

Calling `label` again with the same name changes the text

The text can be a key of the mod's language files instead, with values for its `{name}` parts. Such a label is drawn again in the new language when the player switches it:

```lua
building.label("screen", {text = "slot.bet", args = {bet = 10}}, {bone = "b_body", size = 9})
```

With `"slot.bet": "BET {bet}"` in `text/enus.json` and `"EINSATZ {bet}"` in `text/dede.json`, the screen shows BET 10 or EINSATZ 10

Placed in the world instead of on a bone:

```lua
building.label("sign", "TEXT", position, rotation, size, color, {font = "body"})
```

## Keys

`api.onAction` adds a key the player can bind in the game's Options, under Keyboard. Tutorial: [Rebindable controls](../examples/tutorial-key.md)

```lua
api.onAction{name = "Mark", label = {text = "action.mark"}, key = "K", onPress = function() ... end}
```

In 0.3.0 call `api.actionKeys("Mark")` when you draw the prompt. It reads your action's current bindings each time. Each entry has a `key` and four modifier flags, `shift`, `ctrl`, `alt` and `cmd`. If the player cleared the binding, the list is empty

`api.onKey` listens to one fixed key, which the player cannot change:

```lua
api.onKey("E", function()
    local bone = api.aimedBone(building, {"b_lever", "b_button_plus"}, 400, 45)
    if bone == "b_lever" then ... end
end)
```

Key names are UE4SS names: `A` to `Z`, `ZERO` to `NINE` (not `"1"`), `F1` to `F24`, `SPACE`, `RETURN`, `ESCAPE`, `TAB`, `LEFT_ARROW`, `UP_ARROW`, `RIGHT_ARROW`, `DOWN_ARROW`, `LEFT_MOUSE_BUTTON`, `RIGHT_MOUSE_BUTTON`, `MIDDLE_MOUSE_BUTTON` and others. Modifier keys cannot be combined. A key fires in menus too, so check what the player is looking at first

## Windows

```lua
api.dialog{
    title = "SLOT MACHINE",
    body = "Long text scrolls.",
    accept = "Play", cancel = "Back",
    onAccept = function() ... end,
    onCancel = function() ... end,
}
```

The game's own confirmation window with your title, text and button labels. Without `cancel` it has one button. `title` and `body` are required. Each of them can also be a key, `{text = "key", args = {...}}`

### Buttons in building windows

```lua
api.windowButton{
    building = {"Storage", "StorageBig"},
    label = {text = "button.store"},
    onPress = function(building)
        local storage = building.actor:GetComponentByClass(StaticFindObject("/Script/Maine.InventoryComponent"))
        api.log(building.row .. " holds " .. storage:GetTotalItemCount() .. " items")
    end,
}
```

The button is the game's own bottom-bar button, placed before **Close** in the window of the buildings you name: chests, production stations such as the Oven, and crafting stations such as the workbench. `building` is a `BuildingsTable` row, a list of rows or `"*"` for every building. Rows of mods take the mod prefix, as `BaseBuildings_Chest`. `label` is text or a key. `key` is an Unreal key name such as `"G"` or `"F5"`: the button shows it, the key presses it while the window is open, and **Options** lists it under the UI controls, where the player can bind another key. The game keeps that key in its own settings by the label's text key, so keep the key of a released button's label. Choose a key the window does not use already. `onPress` gets the building, as in [Buildings](#buildings), with `building.row` set. Tutorial: [Building window buttons](../advanced/tutorial-window-button.md)

```lua
api.onWindow{
    building = "MyMod_Chest",
    title = {text = "chest.name"},
    onOpen = function(window)
        window.hide("HotDepositBox")
        window.find("UI_ItemDescriptionBox"):SetRenderOpacity(0.5)
    end,
}
```

`onWindow` takes the same keys as a manifest's [windows](manifest.md#windows) entry, with `title` as text or a key. `onOpen` runs after the game has initialized the window and assigned its building. `onClose` runs when it closes and gets the building. `window.widget` is the window, `window.find(name)` one of its widgets, `window.hide(name)` leaves one out, `window.title(text)` sets the header and `window.building` is the building. These callbacks also support [authored station windows](../advanced/tutorial-station-window.md) based on `InteractionWidget`

## Interactive panels and inventory buttons

`api.ui.inventoryButton{id, label, key, gamepad, onPress}` adds a button to the inventory footer. `key` and `gamepad` are optional Unreal key names. The button id is stable within its mod; translated labels use `{text = "key"}`. Shortcuts work only on the inventory page and are registered in the game's rebindable controls list

`api.ui.open{id, title, controls, onClose}` opens a panel on the native window stack. Control types are `text`, `button`, `toggle`, `choice` and `slider`. Controls have unique ids within their panel. The returned handle offers `get(id)`, `set(id, value)`, `close()` and `isOpen()`. Callbacks are isolated per mod, and closing or world travel disposes live references. See [Inventory panels](../advanced/tutorial-panels.md) for the full format and example

## Chat messages

`api.chat.post(message, {author = "Guide", color = "64DCFF"})` posts to the local player's native chat log. Message and author can be plain strings or localized text keys. Author defaults to the mod id; an empty author omits the prefix. Colors accept `RRGGBB` or `AARRGGBB`. Returns `false` without an available player HUD. See [Chat messages](../examples/tutorial-chat.md) for the example and complete behavior

## Action wheels

`api.ui.wheel{id, title, items, onSelect, onClose}` opens a native wheel for arbitrary mod actions. Items have stable ids, localized labels, optional descriptions/icons and an enabled flag. Eight entries fit each page. The returned handle supports `close()`, `isOpen()` and `setEnabled(id, boolean)`. Returns `nil` without a local player pawn. See [Action wheels](../advanced/tutorial-wheel.md) for the complete format and example

## Emotes

`api.emotes.list()` returns this mod's declared emote names. `api.emotes.play(name)` submits one through the native player function; it returns `false` without a local pawn and rejects unknown names. Declare entries in the manifest's [emotes](manifest.md#emotes) section. See [Emotes](../advanced/tutorial-emotes.md) for native wheel integration and custom animation authoring

## Character reactions

`api.conversation.react(name, actor, options)` registers a native sight reaction using a mod conversation. It accepts optional range, angle, percentage chance, combat/wave permissions and a world-variable condition. Its handle supports `remove()` and `isActive()`. Existing components are restored on removal; added components are disposed with the actor. See [Character reactions](../advanced/tutorial-reactions.md)

## Actor conversations

`api.conversation.attach(name, actor)` assigns a mod's dialogue to a lab speaker or an actor with a native `ConversationComponent`. The actor's interaction plays it. The returned handle has `isActive()` and `remove()`. Removal restores the previous dialogue and start node

`api.conversation.start(name, actor, player)` plays a mod dialogue as subtitles from a script. Omit `player` to use the local pawn. If the actor is omitted, the player supplies the world context. See [Dialogs](../advanced/tutorial-dialogs.md#8-use-an-actors-interaction)

## Cosmetic slots

Declare available looks in the manifest's [cosmetics](manifest.md#cosmetics) catalog, then select them from a script:

```lua
api.cosmetics.select("head", "Cap")
api.cosmetics.select("feet", "Boots")
api.cosmetics.select("head", nil) -- clear this mod's head selection
local current = api.cosmetics.selected("feet")
local names = api.cosmetics.list("feet")
```

- `select(slot, name)` selects a declared appearance for the local player's character. `nil` clears this mod's selection in that slot. Returns `false` outside an active world. Invalid names or mismatched slots raise an error during play
- `selected(slot)` returns this mod's selected appearance name, or `nil`
- `list(slot)` returns this mod's declared names for a slot, sorted alphabetically

Selections are stored per character in the world's save. Guests request changes from the host, which validates the catalog entry and derives character identity from the sending controller. Joining players receive the current selections. Cosmetic components follow the player animation and are hidden from the local first-person view

The API changes visuals. It does not create or equip inventory items, grant armor bonuses, or define how a player acquires a look. A mod can call it from settings, a building button, a conversation or another gameplay event. See [Cosmetic slots](../examples/tutorial-transmog.md)

## World variables

A mod can keep its own values in the player's world, for example whether a lever was pulled. The game saves them with the world, like its own quest state. Declare them in `variables.json` in the mod folder:

```json
{
  "leverPulled": false,
  "visits": 0,
  "stage": {"default": 0, "type": "Uint8"}
}
```

A value is the default (`true`/`false` or a whole number), or `{"default": ..., "type": ...}` with one of the game's types: `Bool`, `Uint8`, `Uint16`, `Uint32`, `GameState`. Without a type a variable is `Uint32`, also for `true` and `false`. `python Tools/cook_assets.py ModSource/<id>` builds them with the mod's other assets, so Unreal Engine is needed ([Authoring setup](authoring.md))

| Function | Returns | Meaning |
| --- | --- | --- |
| `api.variables.get(name)` | number | The value in this world. `true` and `false` read as 1 and 0 |
| `api.variables.set(name, value)` | | Sets `true`, `false` or a whole number from 0 to 2147483647 |
| `api.variables.id(name)` | GUID | The variable's id, for the game's own functions that take one |

In multiplayer the host's world is the one that is saved, so `set` on a player's game is sent to the host

## Trust and errors

Scripts are code with the same access as any UE4SS mod

- An error while a script loads is logged as `<mod>: script failed: <error>`. The mod's data still applies and other mods are not affected
- An error inside a callback is logged as `<mod>: building handler failed` (or key, timer, settings, dialog, window button) and the callback keeps working for the next event
<!-- {% endraw %} -->
