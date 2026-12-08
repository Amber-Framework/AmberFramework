---
permalink: /tutorial-tool.html
title: Off-hand lights
parent: Mod Examples
nav_order: 15
---
<!-- {% raw %} -->

# Off-hand lights

Finished project: `ModSource/Tutorials/Lantern` in the [Modder Kit](https://amber-framework.github.io/AmberFramework/files.html#AmberFramework-ModderKit.zip)

The example `ModSource/Tutorials/Lantern` adds a lantern with its own model that lights the way like the torch, burns longer and also works under water

![The Lantern in the off hand](../assets/images/lantern.jpg)

Read [Weapon models](tutorial-model.md) first, the model is imported the same way

## 1. The model

`SourceArt/assets.json` imports the lantern and makes its classes from the torch's:

```json
{"type": "item", "name": "Lantern", "template": "Torch", "mesh": "Meshes/SM_Lantern", "material": "Materials/MI_Lantern",
 "equipped": {"hide": ["P_Fire"]}}
```

The lantern's classes are children of the torch's classes. Only the model changes, so the torch's two lights, its sound and the way it burns down come along. `hide` hides the torch's flame, which would float above the lantern. The glow of the lantern's glass is the emissive texture of its material

The model's origin is where the hand holds it. The torch is held near the bottom of its stick, and the lantern by its base, so it stands above the hand in view. A lantern held by its top hangs below the hand, out of view in first person

## 2. The item

```lua
items = {
    {name = "Lantern", template = "Torch", displayName = "lantern.name", description = "lantern.description", model = "Lantern",
     fields = {
         Icon = "/Game/Mods/Lantern/Icons/T_LanternIcon.T_LanternIcon",
         ["PowerData.TotalPowerTimeInHours"] = 24,
         bCanEquipUnderwater = true,
     }},
},
```

- `Slot` of the torch is `OffHand`, and `bIsLightSource` marks it as a light
- `PowerData.TotalPowerTimeInHours` is how many game hours it burns. The torch burns 8
- `bCanEquipUnderwater` keeps it in the hand while swimming, as the EverChar Torch. The game takes the plain torch out of the hand in water

## 3. Recipe and setting

```lua
recipes = {
    {name = "Lantern", template = "TorchWorkbench", crafts = "Lantern", unlocked = true,
     ingredients = {{item = "Glass", count = 1}, {item = "Clay", count = 2}, {item = "Sap", count = 2}}},
},
```

`TorchWorkbench` is the torch's recipe of the player's crafting menu. The [setting](../reference/create-a-mod.md#settings) `hours` sets the burn time

## Check

[Build and install](../reference/build.md) the mod. Craft the Lantern and equip it in the off hand. Take it underwater to use its light while swimming

Next: [Storage chests](tutorial-storage.md)
<!-- {% endraw %} -->
