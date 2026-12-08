---
permalink: /tutorial-events.html
title: Calendar events
parent: Mod Examples
nav_order: 45
---
<!-- {% raw %} -->

# Calendar events

Finished project: `ModSource/Tutorials/HarvestFestival` in the [Modder Kit](https://amber-framework.github.io/AmberFramework/files.html#AmberFramework-ModderKit.zip)

This page makes Calendar Events, a mod with an event of its own every year from October 1 to November 30. While it is on, torch flames burn around a flat stone in the field east of the Snackbar, one more tune joins the grassland music and a firework goes off over the player when it starts. On the game's own Halloween half the aphids wear a weevil's colors. The example is `ModSource/Tutorials/HarvestFestival`

The festival at the stone:

![Torch flames around a flat stone in the grass](../assets/images/events-festival.jpg)

The mod uses only the game's own effects, music and textures, so Unreal Engine is not needed

## 1. An event of the mod

`content/harvest.lua`:

```lua
local STONE = {-116300, 97450, -4109}

return {
    id = "HarvestFestival",
    events = {
        {name = "Harvest", from = {10, 1}, to = {11, 30}},
    },
```

- `name` is the event's name in the mod
- `from` and `to` are `{month, day}`, both days included. `{12, 20}` to `{1, 6}` goes over the new year
- `holiday = "Winter"` instead of the dates makes an event that is on during one of the game's holidays

The date is the computer's. The game checks it at each world load and once a minute, so a festival that starts while someone plays begins within a minute

## 2. Things during the event

`event` on an entry makes it belong to the event:

```lua
    vfx = {
        {effect = "/Game/Art/Effects/Particle/Fire/P_TorchFlameA.P_TorchFlameA", at = STONE, scale = 4, area = {radius = 260, count = 8}, event = "Harvest"},
    },
    music = {
        {sound = "/Game/Audio/Music/s____mus_______0007_Sandbox", group = "GrasslandsMusic", event = "Harvest"},
    },
```

| Section | While the event is on |
| --- | --- |
| [vfx](../reference/manifest.md#vfx), [sounds](../reference/manifest.md#sounds) | The effects and sounds are in the world. They appear when it starts and go when it ends |
| [music](../reference/manifest.md#music) | The tracks are among the group's, or a place's music plays. `replace` does not go with `event` |
| [ambience](../reference/manifest.md#ambience) | The sounds have their chance among the area's |
| [looks](../reference/manifest.md#looks) | Creatures that appear get the entry's looks. A creature keeps its look until the game removes it, such as when the player goes far away |

The game picks music when it changes, such as when the player comes into an area, so a festival tune may wait for the next change. Effects, sounds and music are covered in [Visual effects](tutorial-vfx.md) and [Sound and music](tutorial-sounds.md), looks in [Creature appearance variants](tutorial-looks.md)

Ending an event cancels its pending sound repeats and stops sounds from those repeats that are still playing

## 3. The game's holidays

The game has holidays of its own: `NewYear`, `Valentines`, `StPatrick`, `Easter`, `Halloween` and `Winter`. It decides them from the date. Their names work as `event` without being listed in `events`:

```lua
    looks = {
        {creature = "Aphid", event = "Halloween", variants = {
            {},
            {slots = {m_aphid_01 = {Albedo = "/Game/Art/Creatures/Weevil01/Textures/Weevil01_V01_C"}}},
        }},
    },
}
```

The first variant is the game's own look, so half the aphids that appear on Halloween stay green

## 4. From a script

`content/scripts/harvest.lua`:

```lua
local FIREWORK = "/Game/Art/Effects/Particle/Niagara/Systems/Items/NS_FireworkExplosion.NS_FireworkExplosion"

return function(api)
    api.events.on("Harvest", {
        start = function()
            local p = api.player()
            api.vfx.play(FIREWORK, {p.X, p.Y, p.Z + 600})
        end,
    })
end
```

- `api.events.on(name, {start, stop})` calls `start` when the event begins and `stop` when it ends. Either handler may be omitted. `start` is also called when a world loads during the event
- `api.events.active(name)` is `true` while the event is on
- `name` is an event of the mod or one of the game's holidays

## Try it on another date

The console command `cfevent` lists the events and whether each is on. It turns one on or off for testing, until the game is closed:

- `cfevent HarvestFestival.Harvest off` turns the festival off, `on` turns it on
- `cfevent Halloween on` makes the mods' Halloween entries act as if it were Halloween. The game's own Halloween content does not change
- `cfevent HarvestFestival.Harvest auto` follows the date again

## Multiplayer

- Every player's game checks the date itself and places the effects, sounds and music of the events that are on
- The host picks creature looks and sends them to the other players

## Check

[Build and install](../reference/build.md) the mod. Visit the effect stone during October or November. For another date, start the example with `cfevent HarvestFestival.Harvest on`

Next: [Notes and audio logs](tutorial-notes.md)
<!-- {% endraw %} -->
