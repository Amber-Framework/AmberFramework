---
permalink: /tutorial-storage.html
title: Storage chests
parent: Mod Examples
nav_order: 17
---
<!-- {% raw %} -->

# Storage chests

Finished project: `ModSource/Tutorials/TreasureChest` in the [Modder Kit](https://amber-framework.github.io/AmberFramework/files.html#AmberFramework-ModderKit.zip)

This page builds the Treasure Chest from `ModSource/BaseBuildings` as a separate mod, TreasureChest. It is a storage building with its own model and 60 slots, sold at the Ranger terminal. It uses the game's own storage window and keeps its contents in saves

The finished mod is in `ModSource/Tutorials/TreasureChest`

![The Treasure Chest and its storage window with 60 slots](../assets/images/treasure-chest.jpg)

Read [Scripted buildings](../advanced/tutorial-building.md) first. This page makes a building class the same way, without a script

## 1. The model

The supplied FBX contains the chest at its game size, with its origin at the bottom center. Import it as a Static Mesh and assign its material. Set up custom collision so the player cannot walk through it

```json
{"type": "staticmesh", "source": "SourceArt/Meshes/SM_TreasureChest.fbx", "folder": "Meshes", "name": "SM_TreasureChest"}
```

The [asset entry fields](../reference/models.md#asset-entry-fields) explain `type`, `source`, `folder` and `name`

## 2. The class

A chest needs its own class, like every new building. The `building` entry makes it a child of the Storage Chest's class, so the chest gets the inventory, the storage window and the deposit buttons of the game's chests:

```json
{"type": "material", "folder": "Materials", "name": "MI_TreasureChest",
 "parent": "/Game/_Augusta/Art/Items/Weapons/Gun_Paintball/Textures/MI_Weapon_Gun_Paintball_Equip.MI_Weapon_Gun_Paintball_Equip",
 "textures": {"Albedo": "/Game/Mods/TreasureChest/Textures/T_TreasureChest_C.T_TreasureChest_C"}},
{"type": "building", "name": "Chest", "template": "StorageBig", "mesh": "Meshes/SM_TreasureChest",
 "material": "Materials/MI_TreasureChest"}
```

## 3. The manifest

```lua
buildings = {
    {
        name = "Chest",
        template = "StorageBig",
        displayName = "chest.name",
        description = "chest.description",
        storage = {slots = 60},
        fields = {
            ["IconSoft"] = asset("Icons/T_TreasureChestIcon"),
        },
        model = "Chest",
    },
},
rows = {
    {table = "BuildingRecipeTable", template = "StorageBig", name = "Chest", fields = {
        ["Building"] = {handle = {table = "BuildingsTable", row = "TreasureChest_Chest"}},
        ["Requirements"] = {ingredients = {{item = "SteelGear_Ingot", count = 2}, {item = "GrassPlank", count = 6}}},
    }},
},
shop = {
    {name = "Vault", cost = 200, title = "vault.title", description = "vault.description", buildings = {"Chest"}},
},
windows = {
    {building = "Chest", title = "chest.name"},
},
```

- `template = "StorageBig"` copies the Storage Chest row. `model = "Chest"` points it at the class of step 2
- `storage = {slots = 60}` sets the size, up to 1000. The game's chests have 20, 40 and 60 slots. With more than 6 rows of slots the chest's side of the window scrolls with the mouse wheel and the game's scroll bar
- The recipe uses Steel Gear's Steel Ingot, so `mod.json` lists `SteelGear` as a dependency
- The building recipe and the terminal entry work as in [Ranger terminal recipes](tutorial-shop.md#a-building-at-the-terminal)
- `windows` gives the chest's window the chest's name as its title, in place of the game's "Storage". See [windows](../reference/manifest.md#windows)

## Sizes of the game's chests

A mod can change the size of a chest from the game without a new building:

```lua
storage = {
    {building = "StorageBig", slots = 50},
}
```

The size applies to new chests and to chests already built, also in old saves. Items past a lowered size stay in the save. See [storage](../reference/manifest.md#storage)

## Storing planks

To let the Vault hold grass planks and weed stems, change its storage entry in step 3 to

```lua
storage = {slots = 60, hauledItems = true},
```

Carry a plank up to the Vault. Press **Store** to put one away or hold **Store all** to put away the whole load. Retrieve a plank from the chest and it goes straight onto your shoulders

## Check

[Build and install](../reference/build.md) the mod. Buy the Vault recipe at the Ranger terminal, build the chest and open it. Its storage window has 60 slots

Next: [Chest replacements](tutorial-chest.md)
<!-- {% endraw %} -->
