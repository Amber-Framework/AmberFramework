---
permalink: /tutorial-enhancement.html
title: Enhancements
parent: Mod Examples
nav_order: 37
---
<!-- {% raw %} -->

# Enhancements

Finished project: `ModSource/Tutorials/FrostEdge` in the [Modder Kit](https://amber-framework.github.io/AmberFramework/files.html#AmberFramework-ModderKit.zip)

This page makes Frost Edge, a mod with a Frost enhancement at the game's Smithing Station. A sword with three whetstone levels can take Frost instead of Mighty or an element, paid with Frost Shards. Frost gives the sword the game's Fresh damage

The finished mod is in `ModSource/Tutorials/FrostEdge`

![Frost chosen at the Smithing Station](../assets/images/enhancement-frost.jpg)

You need Unreal Engine only to cook the icon ([Authoring setup](../reference/authoring.md))

## 1. The shard

The station asks for an item, so the mod adds one with a recipe in the Upgrades section of the workbench's Resources tab. It is a copy of the Minty Glob:

```lua
items = {
    {name = "Shard", template = "IngotMint", displayName = "shard.name", description = "shard.description"},
},
recipes = {
    {name = "Shard", template = "BowWorkbench", crafts = "Shard", unlocked = true, category = "Recipe.Crafting.Materials.Upgrades",
     ingredients = {{item = "IngotMint", count = 1}, {item = "QuartzShard", count = 1}}},
},
```

## 2. The enhancement

```lua
enhancements = {
    {
        name = "FrostEdge.Frost",
        text = "frost.name",
        icon = "/Game/Mods/FrostEdge/Icons/T_FrostIcon.T_FrostIcon",
        slotImage = "/Game/UI/Images/StatusEffects/T_UI_Wpn_Type_Fresh.T_UI_Wpn_Type_Fresh",
        damage = "FreshSlashing",
        items = {"FrostEdge_Shard", "FrostEdge_Shard"},
        weapons = {"SwordAntRed", "SwordAntRedUnique", "SwordAntBlack", "MantisBlade", "SwordToenail", "EarwigSickles", "ScytheToeBiter"},
    },
},
```

- `name` becomes the tag `WeaponUpgrade.FrostEdge.Frost`. Start it with the mod's id so it never meets another mod's
- `text` is the name at the station and on the weapon, a key of `text/enus.json`
- `damage` is one of the game's damage types: `FreshSlashing` is the game's `BP_FreshSlashingDamage`. A slashing weapon takes the slashing ones, as the game's own Fresh does
- `items` are what the station asks for: the first for level 4, the second for level 5
- `weapons` are the item rows that list Frost at the station. These are the game's weapons that take the slashing elements

[All the keys of an enhancement](../reference/manifest.md#enhancements) are in the manifest reference

## 3. The icon

The game's damage icons all belong to its own enhancements, so Frost has its own: a white picture on a transparent background, 256x256, like the game's. List it in `SourceArt/assets.json` and cook it:

```json
{
  "destination": "/Game/Mods/FrostEdge",
  "assets": [
    {"type": "texture", "kind": "icon", "source": "SourceArt/T_FrostIcon.png", "folder": "Icons", "name": "T_FrostIcon"}
  ]
}
```

The manifest names the icon by path, so it also lists it in `assets` to load it first

## 4. Without the mod

A sword with Frost keeps its level in the save. While the mod is off, it is a level 4 sword with its own Slashing damage. With the mod back, it is Frost again

## Remapping an item's enhancement tags

An item's `EnhancementTagUpdates` contains `From`/`To` pairs. The [item-field reference](../reference/item-fields.md#enhancement-tag-changes) shows how to remap those tags and how their array differs from `ValidEnhancementTags`

## Check

[Build and install](../reference/build.md) the mod. Craft Frost Shards and upgrade a Red Ant Sword to whetstone level 3 at the Smithing Station. Select the sword again and choose Frost

Next: [Mutations](tutorial-mutation.md)
<!-- {% endraw %} -->
