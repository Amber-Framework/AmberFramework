---
permalink: /tutorial-signs.html
title: Sign pictures
parent: Mod Examples
nav_order: 35
---
<!-- {% raw %} -->

# Sign pictures

Find `ModSource/Tutorials/ArmorySigns` in the [Modder Kit](https://amber-framework.github.io/AmberFramework/files.html#AmberFramework-ModderKit.zip)

Armory Signs adds three pictures to the Image Selector for Sign Frames and Picture Frames. The 0.2.8 example puts them in the default set. The 0.2.9 example sells them together at the Ranger terminal

![A Sign Frame with the rifle picture of Armory Signs](../assets/images/sign-picture.jpg)

Use the [Unreal authoring project](../reference/authoring.md) to cook the textures. With 0.2.8, stop after step 2 and check that all three pictures appear in the Image Selector

## 1. The pictures

Each picture needs two textures:

- The picture on the frame: a square PNG, 512x512 is enough. The game's pictures are light shapes on a dark background, or plain colors. The sign material brightens the picture, so a light background turns white. Use a dark one
- The icon in the picture list: a round picture with a transparent outside, 256x256, like the game's icons

`SourceArt/assets.json`, shown for the rifle sign. The dagger and the chest have the same two entries:

```json
{
  "destination": "/Game/Mods/ArmorySigns",
  "assets": [
    {"type": "texture", "kind": "color", "source": "SourceArt/T_Sign_Rifle.png", "folder": "Textures", "name": "T_Sign_Rifle"},
    {"type": "texture", "kind": "icon", "source": "SourceArt/T_SignIcon_Rifle.png", "folder": "Icons", "name": "T_SignIcon_Rifle"}
  ]
}
```

## 2. The manifest

```lua
local function texture(folder, name) return "/Game/Mods/ArmorySigns/" .. folder .. "/" .. name .. "." .. name end

return {
    id = "ArmorySigns",
    signs = {
        {name = "Rifle", picture = texture("Textures", "T_Sign_Rifle"), icon = texture("Icons", "T_SignIcon_Rifle")},
        {name = "Dagger", picture = texture("Textures", "T_Sign_Dagger"), icon = texture("Icons", "T_SignIcon_Dagger")},
        {name = "Chest", picture = texture("Textures", "T_Sign_Chest"), icon = texture("Icons", "T_SignIcon_Chest")},
    },
}
```

| Key | Meaning |
| --- | --- |
| `name` | Short name. The row becomes `<namespace>_<name>` |
| `picture` | The texture shown on the frame |
| `material` | A ready material instead of `picture` |
| `icon` | The texture in the picture list. Default: `picture` |

With this declaration, the pictures join the default set. The framework makes the frame material from the game's own sign material with your picture

Use `table = "/Game/Blueprints/Items/Table_SignsBuggies.Table_SignsBuggies"` to add a picture to the game's Buggy sign set

![Image Selector with the three pictures of Armory Signs](../assets/images/sign-picker.jpg)

## 3. A purchasable set

**Requires 0.2.9** of Amber Framework, the Modder Kit and the Unreal project. The 0.2.8 tools lack the `signTable` importer and the `SignBuildingData` row type

Add this entry to `SourceArt/assets.json` to generate its empty native `SignBuildingData` table during the cook

```json
{"type": "signTable", "folder": "Signs", "name": "Table_ArmoryPosters"}
```

You can also create a Data Table in Unreal and choose the `SignBuildingData` row type. Give each set its own table and reference the cooked object path in `signSets`

Replace the manifest from step 2 with this one

```lua
local function texture(folder, name) return "/Game/Mods/ArmorySigns/" .. folder .. "/" .. name .. "." .. name end

return {
    id = "ArmorySigns",

    signSets = {
        {
            name = "ArmoryPosters",
            table = "/Game/Mods/ArmorySigns/Signs/Table_ArmoryPosters.Table_ArmoryPosters",
            purchase = {title = "posters.title", description = "posters.description", cost = 500},
        },
    },

    signs = {
        {name = "Rifle", set = "ArmoryPosters", picture = texture("Textures", "T_Sign_Rifle"), icon = texture("Icons", "T_SignIcon_Rifle")},
        {name = "Dagger", set = "ArmoryPosters", picture = texture("Textures", "T_Sign_Dagger"), icon = texture("Icons", "T_SignIcon_Dagger")},
        {name = "Chest", set = "ArmoryPosters", picture = texture("Textures", "T_Sign_Chest"), icon = texture("Icons", "T_SignIcon_Chest")},
    },
}
```

Add these keys to `text/enus.json`

```json
{
    "posters.title": "Armory Posters",
    "posters.description": "Unlock the rifle, dagger and chest pictures"
}
```

The set appears at the starter Ranger terminal. To sell it at a different terminal, supply its recipe table path as `purchase.terminal`. Restart the game after adding the purchase so the terminal indexes it during startup

## Check

[Build and install](../reference/build.md) the mod and restart the game. Build a Sign Frame and confirm the Armory Signs pictures are locked. Buy Armory Posters at the Ranger terminal for 500 Raw Science, select a picture and save. Restart again to check that your purchase and selected picture were saved

Next: [Map locations](tutorial-places.md)
<!-- {% endraw %} -->
