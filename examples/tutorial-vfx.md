---
permalink: /tutorial-vfx.html
title: Visual effects
parent: Mod Examples
nav_order: 42
---
<!-- {% raw %} -->

# Visual effects

Finished project: `ModSource/Tutorials/Sparkles` in the [Modder Kit](https://amber-framework.github.io/AmberFramework/files.html#AmberFramework-ModderKit.zip)

Particle Effects demonstrates custom Niagara systems placed in the world, played from scripts and attached to actors. The sample uses an amber fountain, blue rings, a pink spark burst and green hand sparks. The source is `ModSource/Tutorials/Sparkles`

The stone with its effects:

![The custom fountain and rings in the field](../assets/images/vfx-field.jpg)

Effects that stay at a place go in the manifest's `vfx` section. Effects that come and go, after a key, an event or on something that moves, are played from a script

Unreal Engine is needed only for an effect of your own ([Authoring setup](../reference/authoring.md))

## 1. The game's effects

The game has three kinds of effects, and all three work the same way in a mod:

- Niagara systems, with names starting with `NS_`
- old particle systems, `P_`
- the game's effect assets, `DA_VFX_`, which point at an effect of the other two kinds or at a small Blueprint that plays several

Most are in `/Game/Art/Effects/` and `/Game/Releases/<release>/Art/Effects/`. Look for them in FModel ([Game files](tutorial-game-files.md)). The full path is the folder, the name, a dot and the name again: `/Game/Art/Effects/Particle/Fire/P_TorchFlameA.P_TorchFlameA`

Some effects show nothing on their own because the object that plays them gives them their shape. The charcoal fire `NS_Fire_Charcoal` needs the fire pit's box, for example. Try an effect in the game before building a mod around it

## 2. An effect of your own

In Unreal Editor, with Sparkles picked in the Amber Framework menu ([Editor plugin](../reference/editor-plugin.md)):

1. In the Content Browser, make the folder `VFX` in `/Game/Mods/Sparkles`
2. Right-click in it and choose FX, Niagara System, then a template. The example's is `FountainLightweight` from the Niagara plugin. Name the system `NS_Sparkles`
3. Open it and edit Initialize Particle, Shape Location, Add Velocity, Gravity Force and Spawn. The example creates these systems:

   | System | Setup |
   | --- | --- |
   | `NS_Sparkles` | Amber particles, a narrow cone and continuous spawning |
   | `NS_Halo` | Blue particles placed around a ring, with no velocity or gravity |
   | `NS_Burst` | A single pink burst with radial velocity and a finite lifetime |
   | `NS_HandGlow` | Small green particles around the attachment point |

4. Choose Amber Framework, Cook & Pack Mod

The supplied project contains the four editable Niagara systems. Open them in Unreal Editor and use **Amber Framework > Cook & Pack Mod** after changing them

The example also creates `Materials/MI_Spark`, a material instance using the game's compiled spark shader. The custom systems and material instance are cooked into the mod. In the mod's files the effect's path is short: `VFX/NS_Sparkles` stands for `/Game/Mods/Sparkles/VFX/NS_Sparkles.NS_Sparkles`

## 3. Effects at a place

`content/sparkles.lua`:

```lua
local STONE = {-116300, 97450, -4109}

return {
    id = "Sparkles",
    vfx = {
        {effect = "VFX/NS_Sparkles", at = {STONE[1], STONE[2], STONE[3] + 30}},
        {effect = "VFX/NS_Halo", at = {STONE[1], STONE[2], STONE[3] + 30},
         area = {radius = 220, count = 3}},
    },
}
```

- `at` is the position `{x, y, z}`. Stand there in the game and type `cfwhere` in the console. It prints the player's position, about 90 cm above the ground
- `scale` makes an effect bigger or smaller: a number, or `{x, y, z}`. Old particle systems grow with it. Whether a Niagara system grows depends on how it was made, and many have a size parameter of their own
- `area` places `count` copies spread evenly around `at` within `radius` cm, each on the ground below its spot
- `parameters` sets exposed user parameters of a Niagara system. For an authored system, define them in Unreal's User Parameters panel. Write the name without `User.`. A color is `"RRGGBB"` or `"AARRGGBB"`

The other keys are in the manifest's [vfx](../reference/manifest.md#vfx). An effect stays until the world unloads: a looping one plays all the time, a one-shot plays once after the world loads

## 4. Effects from a script

`content/scripts/sparkles.lua`:

```lua
local BURST = "VFX/NS_Burst"
local GLOW = "VFX/NS_HandGlow"

return function(api)
    api.onAction{
        name = "Burst",
        label = {text = "action.firework"},
        key = "J",
        onPress = function()
            local view = api.view()
            local at = {view.origin.X + view.forward.X * 800, view.origin.Y + view.forward.Y * 800, view.origin.Z + view.forward.Z * 800 + 200}
            api.vfx.play(BURST, at, {everyone = true})
        end,
    }

    local glow
    api.onAction{
        name = "HandGlow",
        label = {text = "action.flame"},
        key = "H",
        onPress = function()
            if glow and glow.active() then return end
            glow = api.vfx.attach(GLOW, nil, {socket = "r_hand_JNT"})
            api.after(5000, function() glow.stop() end)
        end,
    }
end
```

- `api.onAction` adds a key the player can change in the game's Options ([Rebindable controls](tutorial-key.md)). The labels are in `text/enus.json`
- `api.vfx.play(effect, at, options)` plays an effect at `at`. `options` can hold `rotate`, `scale` and `everyone`
- `api.vfx.attach(effect, target, options)` plays an effect that moves with `target`: `nil` for this player, a creature, a building or another actor. `socket` is a bone or socket of its mesh. The player's hands are `r_hand_JNT` and `l_hand_JNT`, the head is `head_JNT`. `at`, `rotate` and `scale` are relative to it
- Both return a handle. `stop()` ends the effect after its last particles, `active()` says whether it still plays, and `set(name, value)` changes a user parameter like the manifest's `parameters`

The spark burst:

![The custom pink spark burst](../assets/images/vfx-firework.jpg)

The hand sparks, in third person:

![The custom green sparks attached to the player's hand](../assets/images/vfx-hand.jpg)

## Multiplayer

- Effects of the manifest play in every player's game, in the same spots
- An effect from a script plays in the game of the player whose script called it. With `everyone = true` on the host it plays in every player's game. On a guest, `everyone` is ignored
- The game does not save effects. The manifest places them again after each load, and a script plays them again when it needs them

## Check

[Build and install](../reference/build.md) the mod. Visit the effect stone in the field to the right of the Snackbar. Use Spark burst and Hand sparks from the game's configurable controls

Next: [Sound and music](tutorial-sounds.md)
<!-- {% endraw %} -->
