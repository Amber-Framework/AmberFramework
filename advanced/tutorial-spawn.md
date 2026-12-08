---
permalink: /tutorial-spawn.html
title: Scripted object spawning
parent: Advanced Modding
nav_order: 41
---
<!-- {% raw %} -->

# Scripted object spawning

Finished project: `ModSource/Tutorials/Umbrellas` in the [Modder Kit](https://amber-framework.github.io/AmberFramework/files.html#AmberFramework-ModderKit.zip)

A script can place objects of a Blueprint class whenever it wants and fix them to the player, a creature or another object. The example `ModSource/Tutorials/Umbrellas` places three cocktail umbrellas in the field by the Snackbar after each world load and puts a small one on the player's head

Three umbrellas the script placed:

![Three cocktail umbrellas placed by a script](../assets/images/spawn-field.jpg)

The small one on the player's head, in third person:

![A small cocktail umbrella fixed over the player's head](../assets/images/spawn-hat.jpg)

Objects placed once and kept by the game are easier with the manifest's [world](../examples/tutorial-world.md) section. A script is for objects that come and go: after an event, while a setting is on, or fixed to something that moves

Unreal Engine is needed to cook the class ([Authoring setup](../reference/authoring.md))

## 1. A class of the mod

The umbrella is a Blueprint class of the mod. `SourceArt/assets.json`:

```json
{
  "destination": "/Game/Mods/Umbrellas",
  "assets": [
    {"type": "gameMesh", "path": "/Game/BS_Assets/Art/Cocktail_Umbrella/SM_Cocktail_Umbrella_01"},
    {"type": "blueprint", "folder": "Blueprints", "name": "BP_Umbrella", "parent": "/Script/Engine.StaticMeshActor",
     "defaults": {"StaticMeshComponent.StaticMesh": "/Game/BS_Assets/Art/Cocktail_Umbrella/SM_Cocktail_Umbrella_01.SM_Cocktail_Umbrella_01"}}
  ]
}
```

- `parent` is `StaticMeshActor`, an engine class that shows one mesh
- `defaults` gives the class the game's cocktail umbrella. The `gameMesh` entry puts a stand-in at that path for the cook, and the game shows its own mesh ([Map changes](../examples/tutorial-level.md#3-new-objects-a-level-of-the-mod))
- A mesh of your own works the same way, see [Weapon models](../examples/tutorial-model.md)

The class path is `/Game/Mods/Umbrellas/Blueprints/BP_Umbrella.BP_Umbrella_C`. A class of the game, such as a mushroom, works too

## 2. The script

`content/scripts/umbrellas.lua`:

```lua
local UMBRELLA = "/Game/Mods/Umbrellas/Blueprints/BP_Umbrella.BP_Umbrella_C"

return function(api)
    api.onWorld(function()

        for i = 0, 2 do
            api.spawn(UMBRELLA, {X = -116300, Y = 100700 + i * 500, Z = -4270}, {Yaw = i * 40})
        end

        local hat = api.spawn(UMBRELLA, api.player())
        hat:SetActorEnableCollision(false)
        api.attach(hat, nil, {at = {X = 0, Y = 0, Z = 60}, scale = 0.2})
    end)
end
```

- `api.spawn(class, at, rotate)` places the object and returns it. `rotate` is `{Pitch, Yaw, Roll}` in degrees and can be left out
- `api.attach(actor, parent, place)` fixes it to `parent`, here `nil` for this player. `at`, `rotate` and `scale` in `place` are relative to the parent. A `socket` of the parent's mesh, such as a bone, puts it there
- `SetActorEnableCollision(false)` is the engine's own function. The hat should not push the player
- `api.destroy(actor)` removes an object again

The game's cocktail umbrella is more than 4 m tall next to the player, so the hat is a fifth of that

## Saves and multiplayer

- The game saves an object only when its class is one the game saves, such as a building or an item on the ground. Other objects, like these umbrellas, are gone after a reload, so the script places them in `api.onWorld`
- A script runs in every player's game, and each game places its own umbrellas. The engine does not send a `StaticMeshActor` to other players
- A class the game sends to other players, such as a building, is for the host to spawn

## Check

[Build and install](../reference/build.md) the mod. Visit the field to the right of the Snackbar on the map. Three umbrellas stand there, and the smaller attached umbrella follows the player

Next: [Custom creatures](tutorial-creatures.md)
<!-- {% endraw %} -->
