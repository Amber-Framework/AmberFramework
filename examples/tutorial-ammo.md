---
permalink: /tutorial-ammo.html
title: Bow ammunition
parent: Mod Examples
nav_order: 5
---
<!-- {% raw %} -->

# Bow ammunition

Finished project: `ModSource/Tutorials/StickyArrows` in the [Modder Kit](https://amber-framework.github.io/AmberFramework/files.html#AmberFramework-ModderKit.zip)

A weapon lists the ammo it takes, and each entry names the attack row that ammo fires. The example `ModSource/Tutorials/StickyArrows` adds the Sticky Arrow: every bow that shoots the game's Arrow also takes it, and its hits slow the target down. A stuck Sticky Arrow can be picked up again as a Sticky Arrow

Read [Food and drink](tutorial-food.md) first, effects work the same way here. Unreal Engine is needed for the icon and the flying arrow

## 1. The slow

```lua
local effects = "/Game/Blueprints/Attacks/Table_StatusEffects.Table_StatusEffects"

{table = effects, template = "MovementSlowMediumShort", name = "Slow", fields = {
    Value = 0.6,
    Duration = 5,
    ["DisplayData.Name"] = {text = "slow.name"},
    ["DisplayData.Description"] = {text = "slow.description"},
}},
```

`MovementSlowMediumShort` is the game's short slow. `Value` multiplies the target's speed, 0.6 is 40% slower

## 2. The shot

Arrows fire attack rows of `ItemAttacks`. The Arrow's own row is `BowArrow`, and the copy adds the slow to its hits

```lua
local attacks = "/Game/Blueprints/Attacks/ItemAttacks.ItemAttacks"
local slow = {handles = {{table = effects, row = "StickyArrows_Slow"}}}

{table = attacks, template = "BowArrow", name = "Shot", fields = {
    ["DamageData.StatusEffects"] = slow,
    ["ChargedDamageData.StatusEffects"] = slow,
    ["PerfectChargedDamageData.StatusEffects"] = slow,
    ProjectileClass = projectile,
    PerfectChargedProjectileClass = {unreal = "None"},
}},
```

An attack has a normal, a charged and a perfectly charged shot, each with its own damage and effects. `ProjectileClass` is the arrow that flies, see step 4. The game's perfect shot flies an arrow of its own, and `None` uses `ProjectileClass` for it too

## 3. The arrow

```lua
items = {
    {name = "Arrow", template = "ArrowSalt", displayName = "arrow.name", description = "arrow.description",
     ammoFor = {like = "Arrow", attack = {table = attacks, row = "StickyArrows_Shot"}},
     fields = {
         Icon = "/Game/Mods/StickyArrows/Icons/T_StickyArrowIcon.T_StickyArrowIcon",
     }},
},
```

The Salt Arrow template brings the arrow's model in the bow. The example also sets `DynamicMaterials`, the materials of that model, to sap on the head instead of salt

`ammoFor` adds the arrow to the ammo list of every weapon that takes the game's `Arrow`: the Bow and all the other bows, and the bows of other mods that list the Arrow. `weapons = {"Bow"}` names weapons one by one instead. The weapon keeps its own ammo, and the player picks the Sticky Arrow from the ammo selection like any other arrow. See [`ammoFor`](../reference/manifest.md#items)

To give a weapon of your own its whole ammo list, use `ammo` on the weapon, as in [Weapon models](tutorial-model.md)

## 4. The flying arrow

A flying arrow is a class of the game, and its `ItemRowHandle` names the item a stuck arrow gives back. The game's arrows give back their own item, so the Sticky Arrow gets a class of its own, a child of the Arrow's. `SourceArt/assets.json`:

```json
{
  "type": "projectile",
  "name": "Arrow",
  "parent": "/Game/Blueprints/Attacks/Projectiles/Tools/BP_BowProjectile.BP_BowProjectile_C",
  "item": "Arrow",
  "mesh": "/Game/Art/Items/Weapons/Arrow02/SM_Arrow02.SM_Arrow02",
  "materials": [
    "/Game/Art/Items/Weapons/Arrow02/Textures/MI_Arrow02_Sap_Equip.MI_Arrow02_Sap_Equip",
    "/Game/Art/Items/Weapons/Arrow02/Textures/MI_Arrow02_Sap_Equip.MI_Arrow02_Sap_Equip",
    "/Game/Art/Items/Weapons/Arrow01/Textures/V02/MI_Arrow01_V02_Equip.MI_Arrow01_V02_Equip"
  ]
}
```

| Key | Meaning |
| --- | --- |
| `name` | The class is `Items/BP_<name>_Projectile` in the mod's folder |
| `parent` | The game's flying arrow or bolt to copy. The arrow attack rows name them in `ProjectileClass` |
| `item` | The mod's item a stuck arrow gives back. `itemRow` takes a full row name instead |
| `mesh`, `materials` | Optional. Another model, or other materials for the parent's model. A mesh of your own works as in [Models](../reference/models.md) |

The manifest loads the class and names it in the attack row:

```lua
local projectile = "/Game/Mods/StickyArrows/Items/BP_Arrow_Projectile.BP_Arrow_Projectile_C"

assets = {
    {path = projectile, kind = "class", expectedClass = "/Script/Maine.Projectile"},
},
```

## 5. Recipe and settings

```lua
recipes = {
    {name = "Arrow", template = "ArrowSpicy", crafts = "Arrow", unlocked = true,
     ingredients = {{item = "Arrow", count = 10}, {item = "Sap", count = 2}}},
},
```

The Spicy Arrow's recipe makes 10 arrows at the workbench. The example also has two [settings](../reference/create-a-mod.md#settings), how strong the slow is and how long it lasts

## Check

[Build and install](../reference/build.md) the mod. Craft Sticky Arrows, equip a bow and select them in the ammunition wheel. Shoot a creature to apply the slowing effect

Next: [Trinkets](tutorial-trinket.md)
<!-- {% endraw %} -->
