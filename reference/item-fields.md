---
permalink: /item-fields.html
title: Item fields
parent: Reference
nav_order: 2.5
---
<!-- {% raw %} -->

# Item fields

An entry in `items` copies a native item row. Its `fields` can change the row's properties, including nested structures and arrays. Find the template in the [game data export](game-data.md) to see its field names and current values

The [native item-field catalog](native-item-fields.md) lists every field, its type and a Lua example. [Native values](native-values.md) covers the members inside arrays and the enum choices

## Structs and arrays

Use `struct` for named fields and `array` for a list of values. They can contain each other. The field names inside them are the game's native names

| Value | Meaning |
| --- | --- |
| `{struct = {Field = value}}` | One native structure |
| `{array = {value, value}}` | A native array, in the given order |
| `{array = {}}` | Clear an array |
| `{tag = "WeaponUpgrade.MintChop"}` | One gameplay tag |
| `{enum = "Item"}` | One native enum value inside a structure |
| `{handle = {table = "AllItemsTable", row = "Sap"}}` | A reference to a row |

Numbers, booleans and strings go directly inside a structure or array. Object paths are strings. A row handle inside a structure still checks that its table and row exist. A table named by object path is loaded with the mod

These forms use the same native field writer as `{unreal = "..."}`. For other containers, such as maps and sets, use the exported Unreal text. See [Values](manifest.md#values) for the other supported forms

## Enhancement tag changes

`EnhancementTagUpdates` is an array of structures. Each entry has a `From` tag and a `To` tag. When a saved item loads, the game replaces a matching stored enhancement tag. Use it to migrate existing enhanced items when their enhancement tags change

```lua
fields = {
    EnhancementTagUpdates = {array = {
        {struct = {From = {tag = "WeaponUpgrade.MintChop"}, To = {tag = "WeaponUpgrade.MintSlash"}}},
        {struct = {From = {tag = "WeaponUpgrade.SaltChop"}, To = {tag = "WeaponUpgrade.SaltSlash"}}},
        {struct = {From = {tag = "WeaponUpgrade.SourChop"}, To = {tag = "WeaponUpgrade.SourSlash"}}},
        {struct = {From = {tag = "WeaponUpgrade.SpicyChop"}, To = {tag = "WeaponUpgrade.SpicySlash"}}},
    }},
},
```

The same first pair as Unreal text:

```lua
EnhancementTagUpdates = {unreal = '((From=(TagName="WeaponUpgrade.MintChop"),To=(TagName="WeaponUpgrade.MintSlash")))'},
```

`ValidEnhancementTags` is a tag container listing the enhancements the item accepts. Its shape is `(GameplayTags=((TagName="...")))`. Use [enhancements](manifest.md#enhancements) to add a new Smithing Station enhancement and its costs

## Repair requirements

`EquippableData.RepairRecipe` is an array of requirements. Each one identifies its type, item, count and whether that count is shown

```lua
fields = {
    ["EquippableData.RepairRecipe"] = {array = {
        {struct = {
            Type = {enum = "Item"},
            Item = {handle = {table = "AllItemsTable", row = "ScorpionStripedChunk"}},
            ItemCount = 1,
            bShowCount = true,
        }},
        {struct = {
            Type = {enum = "Item"},
            Item = {handle = {table = "AllItemsTable", row = "LeatherBerryRed"}},
            ItemCount = 1,
            bShowCount = true,
        }},
    }},
},
```

`Type = Item` means an item requirement. `Item` is its full row handle, `ItemCount` is the quantity and `bShowCount` controls the displayed count. For ordinary item requirements, the shorter form is `{ingredients = {{item = "ScorpionStripedChunk", count = 1}, {item = "LeatherBerryRed", count = 1}}}`

## Inspect and dropped actors

An item's preview and its dropped actor have separate fields:

| Field | Used for |
| --- | --- |
| `WorldActor` | The actor created when the item is dropped |
| `PlayerEquippedActor` | The actor used while it is equipped |
| `InspectData.InspectModelOverrideSoft` | An actor class used for the item preview |
| `InspectData.InspectStaticMeshOverrideSoft` | A static mesh used for the preview |
| `InspectData.InspectSkeletalMeshOverrideSoft` | A skeletal mesh used for the preview |
| `InspectData.InspectMaterialsOverride` | Preview materials, in slot order |
| `InspectData.ModelScale` | Camera framing for the preview |

For a trinket with its own actor classes:

```lua
assets = {
    {path = "/Game/Mods/MyTrinket/Items/BP_Charm_World.BP_Charm_World_C", kind = "class", expectedClass = "/Script/Maine.SpawnedItem"},
    {path = "/Game/Mods/MyTrinket/Items/BP_Charm_Inspect.BP_Charm_Inspect_C", kind = "class", expectedClass = "/Script/Engine.Actor"},
},
items = {
    {name = "Charm", template = "AccessorySpeed", fields = {
        WorldActor = "/Game/Mods/MyTrinket/Items/BP_Charm_World.BP_Charm_World_C",
        ["InspectData.InspectModelOverrideSoft"] = "/Game/Mods/MyTrinket/Items/BP_Charm_Inspect.BP_Charm_Inspect_C",
    }},
},
```

The world class derives from the template's dropped-item class and needs its matching lite-data record. An [item model entry](models.md#inspect-actors) creates these classes and records. Use `model = "Charm", inspectModel = "Charm"` on the manifest item to select its generated world and inspect classes. The inspect actor has its own placement settings

Adjust `InspectData.ModelScale` to frame the new geometry. Larger values move the preview camera farther away. Inspect placement controls the actor's mesh size and rotation, while `ModelScale` controls its framing in the menu

`InspectData.InspectMaterialsOverride` can replace the actor's materials. Set it to `{array = {}}` to use the actor's own materials

## Helmet overlays

`helmetOverlay` selects a texture for the native HUD's helmet overlay image:

```lua
items = {
    {name = "Visor", template = "GasMask",
     helmetOverlay = "/Game/Mods/MyHelmet/Textures/T_VisorOverlay.T_VisorOverlay"},
},
```

The texture is loaded with the mod and uses the game's helmet-overlay material. Import a PNG with transparency as a [UI texture](models.md#texture-settings), using `"kind": "icon"`. The game's overlay is `/Game/UI/Images/HUD_Overlays/T_Gasmask_Overlay_C.T_Gasmask_Overlay_C`

For a helmet that already exists, add a top-level entry:

```lua
helmetOverlays = {
    {item = "GasMask", texture = "/Game/Mods/MyHelmet/Textures/T_VisorOverlay.T_VisorOverlay"},
},
```

`item` is a full item row name. The overlay follows the equipped Head item, the player's own first-person view, item condition and the player's gas-mask visibility setting. The last enabled mod supplying an overlay for that item wins. Returning to another helmet restores its normal brush

## Menu order

Choose the table that the menu lists. The crafting screen lists recipe rows from `CraftingRecipeTable`, so use the recipe's full name there:

```lua
order = {
    {table = "CraftingRecipeTable", row = "MyTrinket_CharmRecipe", before = "TrinketThistle"},
},
```

The item row and its recipe row can have different names. To place a custom trinket next to a native one in the Playgrounds catalog:

```lua
order = {
    {table = "AllItemsTable", row = "MyTrinket_Charm", before = "AccessoryEarwig"},
},
```

Both items must belong to the same catalog category and have the same `PlacementData.SubcategoryOrderPriority`. Lower priority values appear first. [Order](manifest.md#order) describes the separate rules for creature cards, crafting recipes and backpack sorting

<!-- {% endraw %} -->
