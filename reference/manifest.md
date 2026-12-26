---
permalink: /manifest.html
title: Manifest reference
parent: Reference
nav_order: 2
---
<!-- {% raw %} -->

# Manifest reference

The manifest is `content/main.lua`. It describes what a mod adds and changes. A mod may split it over several `.lua` files in `content/`. They are merged in file name order. Files in `content/scripts/` are gameplay scripts ([Scripting](scripting.md))

Row and field names come from the game. Look them up in the [game data export](game-data.md)

**0.3.0** adds [recipe rewards for mutations](#mutations), [storage options](#storage) and [MIX.R defenses](scripting.md#mixr-defense)

**0.2.9** covers mutation ordering, saved loadouts, stat filters, sign sets and row names containing `+`

## Contents

- [Shape of a manifest](#shape-of-a-manifest)
- [emotes](#emotes)
- [assets](#assets)
- [Common rules for new rows](#common-rules-for-new-rows)
- [items](#items), [recipes](#recipes), [buildings](#buildings), [rows](#rows), [imports](#imports)
- [skins](#skins), [outfits](#outfits), [playerLooks](#playerlooks), [cosmetics](#cosmetics), [colorThemes](#colorthemes), [shop](#shop), [buildSections](#buildsections), [craftSections](#craftsections), [enhancements](#enhancements), [stats](#stats), [mutations](#mutations), [deathMessages](#deathmessages), [spawns](#spawns), [places](#places), [storage](#storage), [windows](#windows), [signs](#signs), [markers](#markers), [dataMenu](#datamenu), [world](#world), [teleports](#teleports), [level](#level), [foliage](#foliage), [levels](#levels), [classes and creatures](#classes), [quests](#quests), [speakers](#speakers), [vfx](#vfx), [sounds](#sounds), [music](#music), [ambience](#ambience), [replaceSounds](#replacesounds), [looks](#looks), [events](#events)
- [patches](#patches), [order](#order) and [values](#values)
- [Rules between mods](#rules-between-mods)
- [loot](#loot)
- [Text](#text)
- [Order of work and errors](#order-of-work-and-errors)

## emotes

Adds entries to the native emote wheel. Each entry has a stable `name`, an optional native `template` row (default `Wave`), `displayName` text key, `animation` montage path, `icon` texture path and `looping` flag. Relative asset paths resolve under `/Game/Mods/<mod id>/`. Without an animation override, each character retains its template's animation. New entries receive unique mod tags and are available without modifying unlock save data

```lua
emotes = {
    {name = "Stretch", template = "Wave", displayName = "stretch.name",
        animation = "Animations/AM_Stretch"}
}
```

The animation must be an `AnimMontage` on the native player skeleton. See [Emotes](../advanced/tutorial-emotes.md) for the full field list, the animation cooking format and the script API

## Shape of a manifest

```lua
return {
    id = "MyMod",
    namespace = "MyMod",
    assets = {},
    items = {}, recipes = {}, buildings = {}, rows = {}, imports = {},
    skins = {},
    patches = {},
    loot = {},
}
```

| Key | Type | Default | Meaning |
| --- | --- | --- | --- |
| `id` | string | the mod id | Must equal `id` in `mod.json` |
| `namespace` | string | the mod id | Prefix of every row the mod creates: `<namespace>_<name>`. Start with a letter and use up to 64 letters, digits, underscores or hyphens. All files of a mod must use the same one |
| `exactNames` | boolean | `false` | `true` keeps the names of new items, buildings, recipes, mutations and raw rows in this file ([Common rules](#common-rules-for-new-rows)) |
| `assets` to `loot` | lists | empty | The sections below |

Other keys are ignored

A manifest can also return a function. It is called once at game start with the mod's settings and returns the table:

```lua
return function(settings)
    return {id = "MyMod", patches = {
        {table = "AllItemsTable", row = "SpearTier3", set = {CritChance = settings.critChance or 0.25}},
    }}
end
```

`settings` holds the values from `settings.json` with every default from `settings.schema.json` filled in ([Mod folder and mod.json](create-a-mod.md#settings)). Changing a setting in the game does not run the manifest again. Only scripts and [skins with a choice](#skins) follow live changes

Manifests run in a sandbox. Available: `assert`, `error`, `ipairs`, `next`, `pairs`, `pcall`, `xpcall`, `select`, `type`, `tonumber`, `tostring`, `rawequal`, `rawget`, `rawlen`, `rawset`, `setmetatable`, `getmetatable` and the `string`, `table`, `math` and `utf8` libraries. Not available: `print`, `require`, `io`, `os`, `load`, `dofile`, `debug`, `coroutine`. A manifest that runs too long (about 200 million steps) stops with "manifest step limit exceeded"

## assets

Assets are loaded before anything else and stay loaded for the session

```lua
assets = {
    {path = "/Game/Mods/MyMod/Icons/T_Icon.T_Icon", expectedClass = "/Script/Engine.Texture2D"},
    {path = "/Game/Mods/MyMod/Blueprints/BP_Lamp.BP_Lamp_C", kind = "class", expectedClass = "/Script/Engine.Actor"},
}
```

| Key | Default | Meaning |
| --- | --- | --- |
| `path` | required | Object path under `/Game/`: `/Game/Folder/Name.Name` |
| `kind` | `"object"` | `"class"` loads a Blueprint class (path ends in `_C`) |
| `expectedClass` | none | Class path the asset must be. For a class asset, the class it must derive from |

List an asset when a field refers to your texture, sound or class by path. Tables need no entry: a table that a patch, row, import or row reference names by object path loads with the mod

Errors such as "Asset could not be loaded" or "Asset class mismatch" turn the mod off

## Common rules for new rows

Items, recipes, buildings, rows and imports create new rows by copying an existing one

- `name` becomes the row name `<namespace>_<name>`. Start with a letter and use up to 64 letters, digits, underscores or hyphens
- `template` is the existing row to copy. It must exist in the target table. While it does not, the mod waits ("not ready"). If it is still missing when a world starts loading, the mod is turned off
- `template` can also be a new row of the same mod in the same section, by its full name (`MyMod_Burn`). The copy gets that entry's keys and fields, and its own `fields` on top
- `fields` sets fields of the copy: `{FieldName = value}`. Nested fields use dots, such as `["PlacementData.bPermitForUGC"] = false`. A name that stands inside a struct fails with its full path: "property not found, it is PlacementData.UGCSubcategoryTag". Values are described in [Values](#values)
- A field can name any new row of the mod, also one declared further down or in another file
- `exactName = true` keeps the declared name for `rows`, `items`, `buildings`, `recipes` and `mutations`. Use the final row name in an `order` list or a native handle. An item or building model references the same row from `SourceArt/assets.json` with `"row": "OldName"` ([Models](models.md#item-entry)). `exactNames = true` applies the default to the current file and `exactName = false` keeps the prefix for one row. Raw `rows` also accept `upsert = true` with an exact name to write fields into an existing row
- In 0.2.9 a new data table row name can also contain `+`, as in `SmoothieNew+`. Keep the plus sign in references and handles. Mutation names and mod IDs still follow their own naming rules
- `table` takes the registry name (`StatusEffectsTable`) or the object path (`/Game/Blueprints/Attacks/Table_StatusEffects.Table_StatusEffects`). Both name the same table
- The same row may not be declared twice in a manifest ("duplicate row declaration"). A row name another mod already uses is a collision and turns the mod off
- A copy made in a composite table, such as `AllItemsTable`, also goes into the smaller table that holds the template, such as `Table_Items_Accessories`. Game lists built from the smaller tables, like the Playground catalog, show it too

## items

New rows in `AllItemsTable`

```lua
items = {
    {
        name = "Dagger",
        template = "SwordAntRed",
        displayName = "dagger.name",
        description = "dagger.description",
        fields = {Tier = 2, CritChance = 0.1, Icon = "/Game/Mods/MyMod/Icons/T_Dagger.T_Dagger"},
        model = "Dagger",
    },
}
```

| Key | Meaning |
| --- | --- |
| `name`, `template`, `fields` | See [Common rules](#common-rules-for-new-rows) |
| `displayName`, `description` | Keys of the mod's language files, see [Text](#text). A number uses a text the game already has |
| `ammo` | Ammunition of a ranged weapon: `{{item = "SplinterShot", attack = {table = attackTable, row = "MyMod_Shot"}}}`. `item` is a full row name |
| `ammoFor` | Makes the item ammunition of existing weapons: `{like = "Arrow", attack = {table = attackTable, row = "MyMod_Shot"}}` adds it to every weapon that takes the game's Arrow, a mod's own bow with Arrow included. `weapons = {"Bow"}` names weapons by row name instead or as well. The weapon's own ammo stays |
| `model` | Name of the item's entry in `SourceArt/assets.json`. The item then uses its own classes, see [Models](models.md) |
| `eggGuards` | Creature tags for the danger and proximity effects of a hauled egg. An empty list clears the inherited effects. See [Custom Mount](../advanced/tutorial-mount.md#4-the-egg) |
| `inspectModel` | Name of an item model entry with `inspect` enabled, for its separate preview actor ([Inspect actors](models.md#inspect-actors)) |
| `helmetOverlay` | Texture object path for the native helmet HUD overlay ([Helmet overlays](item-fields.md#helmet-overlays)) |

[Item fields](item-fields.md) covers nested arrays, enhancement tag changes, repairs and preview actors. The [native item-field catalog](native-item-fields.md) lists every field with its type and a Lua example

## recipes

New rows in `CraftingRecipeTable`

```lua
recipes = {
    {
        name = "Dagger",
        template = "BowWorkbench",
        crafts = "Dagger",
        ingredients = {{item = "AcornShell", count = 3}, {item = "MyMod_Ingot", count = 1}},
        unlocked = false,
        fields = {CategoryTag = {unreal = '(TagName="Recipe.Crafting.Tools.Ranged")'}},
    },
}
```

| Key | Meaning |
| --- | --- |
| `crafts` | Short name of an item of this mod. To craft a game item or another mod's item, use `result` |
| `ingredients` | List of `{item = full row name, count = 1 or more}`. Replaces `Requirements` |
| `unlocked` | `true`: the recipe is known from the start. Otherwise it has to be unlocked, for example at the Ranger terminal ([Items and recipes](../examples/tutorial-item.md#5-sell-the-recipe-at-the-ranger-terminal)) |
| `result` | Full row name of a game item or another mod's item to craft. Use one of `crafts` or `result` |
| `station` | Where it is crafted: `Workbench`, `Forge` (the Oven), `Kiln`, `DryingRack`, `CookingStation`, `Mixer`, `RoastingSpit` and others, see [Stations](../examples/tutorial-station.md#stations). A full tag (`ItemProcessing.Refining`) is used as written. The name of a station of this mod (`station = true` on a building) means that station. Default: the template's station |
| `hours` | Production time in game hours at a station that takes time, such as the Oven or the Jerky Rack |
| `count` | How many items one craft makes |
| `category` | Tab and section of the crafting menu as a tag, for example `"Recipe.Crafting.Materials.Refined"`: the Resources tab, its Refined section. A mod's own section is made with [craftSections](#craftsections) |
| `fields` | Any other field of the recipe row |

A recipe that copies another recipe of the same mod inherits its output. Setting `result` on the copy replaces the inherited `crafts`, and setting `crafts` replaces the inherited `result`. Selecting both outputs in one declaration is an error

The [native recipe-field catalog](native-recipe-fields.md) lists every field accepted by `fields`, including requirements, modifiers and meta-recipe variants

## buildings

New rows in `BuildingsTable`. The game tells buildings apart by their Blueprint class, so a new building needs its own class ([Scripted buildings](../advanced/tutorial-building.md))

```lua
buildings = {
    {
        name = "SlotMachine",
        template = "StatueAphid",
        displayName = "slotMachine.name", description = "slotMachine.description",
        model = "SlotMachine",
    },
}
```

A text key comes from the mod's language files. A number is a string of the game's `game/buildings` table. The building appears in the build menu once a `BuildingRecipeTable` row points at it (see [rows](#rows))

`station = true` makes a copy of the Workbench or a production station (the Oven `Smelter`, the Kiln, the Cookery `CookingStation` or the Quern) a station of its own. It gets the crafting tag `CraftingBuilding.<namespace>.<name>` and offers only recipes that name it in their `station`. The building needs a `model`. Its name and icon identify the station in recipe hints, and its name heads the window. Production stations also use its `description` as the line under the name. Tutorial: [Custom crafting stations](../examples/tutorial-own-station.md)

## rows

New rows in any table, such as attacks, status effects, building recipes and terminal entries

```lua
rows = {
    {table = "BuildingRecipeTable", template = "LampGnat", name = "SlotMachine", fields = {
        Building = {handle = {table = "BuildingsTable", row = "MyMod_SlotMachine"}},
        Requirements = {ingredients = {{item = "Clay", count = 4}}},
    }},
}
```

| Key | Meaning |
| --- | --- |
| `table` | A `GlobalTableData` name or a loaded table's object path |
| `template`, `name`, `fields` | See [Common rules](#common-rules-for-new-rows) |

Rows are created before items, so items can point at new attacks and effects

A `BuildingRecipeTable` row that sets `Building` leaves the template's group of variants (the game's gnat lamp is the "Gnat" variant of "Lamp"), so the build menu offers no swap to the template. To join a group, set `MetaRecipe` or one of its fields, as the [walls tutorial](../examples/tutorial-walls.md) does

A status effect with its own icon, on a weapon's hits: [Status effects](../examples/tutorial-effects.md)

### Proximity-trigger rows

A proximity effect uses two tables. The status-effect row sets its radius and points to a row in `CDT_ProximityTriggers`. That row selects nearby characters and lists the effects they receive

```lua
local effects = "/Game/Blueprints/Attacks/Table_StatusEffects.Table_StatusEffects"
local proximity = "/Game/_Augusta/DataTables/StatusEffects/CDT_ProximityTriggers.CDT_ProximityTriggers"

return {
    id = "MyMod",
    rows = {
        {table = effects, name = "Slow", template = "MovementSlowMediumShort", fields = {
            Value = 0.5,
            DurationType = "Infinite",
            Duration = 0,
        }},
        {table = proximity, name = "Nearby", template = "ArmorAntSetTriggeredAttackUp", fields = {
            ApplyToCharactersWithAnyOfTheseTags = {unreal = '(GameplayTags=((TagName="Stats.Creatures")))'},
            DontApplyToCharactersWithAnyOfTheseTags = {unreal = '(GameplayTags=((TagName="Stats.Creatures.Buggie")))'},
            StatusEffectsToApply = {handles = {{table = effects, row = "MyMod_Slow"}}},
        }},
        {table = effects, name = "Aura", template = "ProximityTriggerChillReductionSmall", fields = {
            Value = 500,
            ExtraData = {handle = {table = proximity, row = "MyMod_Nearby"}},
        }},
    },
}
```

Give `MyMod_Aura` to its source character through equipment or [a script](../examples/tutorial-effects.md#4-from-a-script). `Value` is the radius in centimeters. `ExtraData` is one row reference and uses `handle`. `StatusEffectsToApply` is an array and uses `handles`, including when it has one entry

`ApplyToCharactersWithAnyOfTheseTags` selects the nearby characters. `DontApplyToCharactersWithAnyOfTheseTags` excludes matching characters. The example slows nearby creatures and excludes buggies

For a bonus on the source character, set the aura's `Type` to `ProximityTriggerSelf`. Its tag filters describe the nearby characters that activate that bonus. The game removes the granted effects when their source is removed or the proximity overlap ends

## imports

Copies rows from another table, for example a terminal entry from a different terminal table

```lua
imports = {
    {source = "/Game/Releases/Release_0_3_0/Blueprints/DataTables/TechTreeTables/Table_TechTree_PumpkinPatch.Table_TechTree_PumpkinPatch",
     table = "/Game/Blueprints/Items/TechTreeTables/Table_TechTree_InitialData.Table_TechTree_InitialData",
     rows = {{row = "SmithingSpicy", name = "Arsenal", fields = {Cost = 500}}}},
}
```

| Key | Meaning |
| --- | --- |
| `source` | Object path of the table to copy from. It is loaded automatically |
| `table` | Target table. Its row type must match the source exactly |
| `rows` | `{row = source row, name = new short name (default: same as row), fields = {...}}` |

## skins

A skin gives an existing item or building the classes of a model, without a new row. The game's item keeps its name, stats and recipe. Only the look changes. The model's entry in `SourceArt/assets.json` names the game row with `row` ([Skins](models.md#skins))

```lua
skins = {
    {building = "BedSimple", choice = "simpleBed", models = {Minecraft = "SimpleBedLook"}},
}
```

| Key | Meaning |
| --- | --- |
| `item` | Row in `AllItemsTable` |
| `building` | Row in `BuildingsTable`. Use one of `item` or `building` |
| `model` | Name of the model's entry in `SourceArt/assets.json` |
| `choice`, `models` | A skin that follows a choice setting of the mod: `models = {Value = model name}`. A value without a model keeps the game's classes. Tutorial: [Appearance settings](../examples/tutorial-presets.md) |

When two mods skin the same row, the last one in load order wins. See [Beds](../examples/tutorial-bed.md#4-the-look-of-the-simple-bed) for the mesh, material and setting in this example

## outfits

A look the player wears over any armor, in the two slots of the game's own skins. The armor keeps working

```lua
outfits = {
    {name = "Diamond", choice = "look", value = "Diamond"},
},
```

| Key | Meaning |
| --- | --- |
| `name` | Name of the outfit, and of its `outfit` entry in `SourceArt/assets.json` |
| `model` | Name of the `outfit` entry when it differs from `name` |
| `choice`, `value` | It is worn while this setting of the mod has this value. Without them it is always worn |
| `head`, `body` | `false` leaves that part out |

With several outfits, the first one in the last mod of the load order whose setting matches is worn. Tutorial: [Outfits](../examples/tutorial-outfit.md)

## playerLooks

Changes the body and/or head mesh of an existing player character. One profile can work on any of the four native characters, with an optional setting to choose the target:

```lua
playerLooks = {{
    character = "Any", characterSetting = "character",
    body = "Meshes/SK_CustomBody", head = "Meshes/SK_CustomHead",
    hideHair = true,
}},
```

| Key | Meaning |
| --- | --- |
| `character` | `Any`, `Max`, `Hoops`, `Pete` or `Willow`. Any permits the profile on whichever native character a player uses |
| `characterSetting` | With `character = "Any"`, an optional choice setting whose values are Any, Max, Hoops, Pete and Willow. Restricts the profile to the selected character. An unknown value selects no profile |
| `body`, `head` | Separate skeletal meshes. Either can be omitted to keep the original part |
| `hideHair` | `true` hides the game's separate hair meshes while the profile is selected |
| `choice`, `value` | Select this profile while the named setting equals this string, boolean or number. Omit both for an always-selected profile |
| `mesh` | Alternative to `body`/`head`: one combined mesh with the game's body/head material-slot layout |
| `template` | With `mesh`, the native character whose material masks split body and head. Defaults to a fixed `character` target and must be explicit with `character = "Any"` |

Paths may be relative to `/Game/Mods/<mod id>/` or full asset paths. All meshes must use the native player skeleton, `/Game/_Augusta/Art/Characters/Player_Male01/SK_Male_Teen_01_Skeleton`. A different skeleton is rejected before changing the character. The framework does not retarget rigs at runtime

The first matching entry in the last enabled mod wins for the local player's character. A choice with no matching entry restores the original meshes, materials and hair. The selected profile is reapplied when a world loads. First-person arms and equipment keep their own components. Appearance selections are sent through the host to other players

Tutorial: [Replace a player character](../advanced/tutorial-player.md)

## cosmetics

A catalog of skeletal appearances selected by a mod's script through [api.cosmetics](scripting.md#cosmetic-slots). The framework creates visual components following the player's animated bones; equipped items and their stats stay in the game's equipment system

```lua
cosmetics = {
    {name = "Cap", slot = "head", mesh = "Meshes/SK_Cap", hide = {"head", "hair"}},
    {name = "Coat", slot = "top", parts = {
        {mesh = "Meshes/SK_Coat", femaleMesh = "Meshes/SK_Coat_F"},
        {mesh = "Meshes/SK_Sleeves"},
    }, hide = {"chest", "arms"}},
},
```

| Key | Meaning |
| --- | --- |
| `name` | Unique appearance identifier within the mod |
| `slot` | Logical slot identifier shared between mods, such as `head`, `top`, `bottom` or `feet` |
| `mesh` | Skeletal mesh using compatible player bone names and a matching reference pose |
| `femaleMesh` | Optional alternative for female characters; defaults to `mesh` |
| `parts` | Alternative to `mesh`/`femaleMesh`: one to eight tables with those mesh fields |
| `hide` | Native visuals to hide: `head`, `chest`, `arms`, `legs`, `hair`, `headSkin`, `bodySkin`. Omitted means no native visuals are hidden |

Paths may be relative to `/Game/Mods/<mod id>/` or full asset paths. The meshes carry their own materials. Slot declarations alone do not force an appearance: the mod chooses one through the API. Selections persist per character and world. The last enabled mod with a selected appearance wins for a shared slot

Changing the catalog requires a restart. Selecting an already declared appearance applies live. A toggle, wardrobe interface, station, clothing assets and unlock rules belong in the mod. Example: [Transmog](../examples/tutorial-transmog.md)

## colorThemes

SCA.B 2K color themes. The player picks a theme in the Data menu under SCA.B 2K, like the themes found in the game

```lua
colorThemes = {
    {name = "Amber", template = "LCD", displayName = "theme.name", description = "theme.description",
     icon = "/Game/Mods/AmberTheme/Icons/T_AmberThemeIcon.T_AmberThemeIcon",
     screen = "/Game/Mods/AmberTheme/Materials/MI_AmberThemeScreen.MI_AmberThemeScreen",
     unlocked = true,
     colors = {GlobalBG = "6B4416", Selected = "E8A33A", Augusta_BgBannerDark = "99140B02"}},
},
```

| Key | Meaning |
| --- | --- |
| `name` | Name of the theme, and of its `colorTheme` entry in `SourceArt/assets.json`. Its key item is `<namespace>_<name>` |
| `template` | The game theme it starts from, with its colors and its key item: `SubjectV`, `Aquatic`, `BURGL`, `DarkMode`, `LCD`, `RetroMaine`, `ClassicOminent`, `RangerStation`, or a teen's own `Max`, `Hoops`, `Pete` or `Willow`. Default: `LCD` |
| `colors` | Colors by name, as `RRGGBB` or `AARRGGBB` with the alpha first, the way FModel shows them. The others keep the template's |
| `displayName`, `description` | Text keys of the theme in the Data menu |
| `icon` | Its picture in the Data list, a texture |
| `screen` | Material of the SCA.B screen in its picture. Default: the template's |
| `unlocked` | `true` gives it to every player from the start, like the teens' own themes |
| `fields` | Other fields of the key item row |

Without `unlocked`, a script of the mod gives it with `api.giveKeyItem("<namespace>_<name>")`, see [Scripting](scripting.md)

A theme has 112 colors. The game's themes differ in these 30: `SCABosAccentOne`, `SCABOSAccentTwo`, `SCABOSAccentThree`, `BottomButton`, `BottomButtonDisabled`, `BottomButtonOver`, `Selecting`, `Selected`, `HeaderText`, `GlobalBG`, `Augusta_BgBannerDark`, `Augusta_BgBannerLight`, `Augusta_BgTram`, `Augusta_BgBannerEffects`, `Augusta_BgPopups`, `Augusta_InventoryGearText`, `Augusta_InventoryGearOutlineText`, `Augusta_SCABTabSelected`, `Augusta_StrokeBanner`, `Augusta_StatsBarNormal`, `Augusta_StatsBarHighlight`, `Augusta_MainSelectorBg`, `Augusta_MainSelectorGradient`, `Augusta_MainSelectorBevel`, `Augusta_MainSelectorBlur`, `Augusta_TooltipColor`, `Augusta_TooltipColorDisabled`, `Augusta_PanelSelectionBg`, `Augusta_MapColorBg` and `Augusta_MapColorScanner`. All 112 are in `GlobalColorList` of any theme in `/Game/UI/GlobalColor`, which FModel opens

Each theme is a gameplay tag `ColorTheme.<namespace>.<name>`. The save keeps the chosen theme by its class, and without the mod it loads with the teen's own theme. Tutorial: [SCA.B color themes](../examples/tutorial-color-theme.md)

## shop

Entries at the Ranger terminal. A new entry:

```lua
shop = {
    {name = "Arsenal", cost = 500, title = "arsenal.title", recipes = {"Ingot", "Helmet"}},
    {entry = "SteelGear_Arsenal", recipes = {"Rifle"}},
}
```

| Key | Meaning |
| --- | --- |
| `name` | New entry `<namespace>_<name>`. Use one of `name` or `entry` |
| `entry` | Full row name of an existing entry to add unlocks to |
| `cost` | Price in Raw Science. Required with `name` |
| `title` | Key of the mod's language files |
| `description` | Key of the mod's language files. The text replaces the list of what the entry contains, so leave it out for recipes and buildings |
| `recipes`, `buildings` | Short names of this mod's crafting and building recipes |
| `unlocks` | Other rows: `{{table = "CraftingRecipeTable", row = "BowWorkbench"}}` |
| `category` | Terminal tab tag. Default: the template's tab |
| `terminal` | Object path of the terminal table. Default: `Table_TechTree_InitialData` |
| `template` | `{table, row}` of the entry to copy. Default: `SmithingSpicy` from `Table_TechTree_PumpkinPatch` |

A `name` entry becomes an [import](#imports) plus an `append` patch on `UnlockData`. An `entry` becomes only the patch. Tutorial: [Ranger terminal recipes](../examples/tutorial-shop.md)

## spawns

Changes what the game's creature spawners spawn, on the host. `creature` and `replace` are rows of `Table_CharacterData`. A mod's own creature is `<namespace>_<name>`

```lua
spawns = {
    {creature = "Aphid", near = {-112444, 121523, -2521}, radius = 500, replace = "Weevil"},
    {creature = "Weevil", remove = true},
},
```

| Key | Meaning |
| --- | --- |
| `creature` | Creature row or full class path to match |
| `replace` | Row or full class path of the replacement creature |
| `count` | Number of creatures per matching entry. Use `count = 0` to keep the entry and spawn zero creatures. With `count` alone the class stays the same |
| `remove` | `true` takes the entry out of the spawner |
| `name` | Only an encounter with this actor name |
| `near`, `radius` | Only spawners within `radius` (default 1000) of `{x, y, z}`. Leave both `name` and `near` blank to match across the map |

On first load, a regular spawner with a single creature type applies the edit to its existing group. Mixed and quest spawners use the edited list when they next spawn. The game's death and respawn rules still apply. See [Creature spawn replacements](../examples/tutorial-spawns.md)

## buildSections

Sections of the build menu. `name` follows `Recipe.Building.Structure.`, so `Walls.Brick` joins the Walls tab. `text` is the section's name. A recipe joins a section with its `CategoryTag`. Tutorial: [Walls, floors and doors](../examples/tutorial-walls.md)

```lua
buildSections = {
    {name = "Walls.Brick", text = "section.walls"},
},
```

## craftSections

Sections of the crafting menu's tabs. `name` follows `Recipe.Crafting.` and starts with the tab: `Consumables`, `Materials` (Resources), `Tools` (Weapons), `Gear` (Armor) or `OmniTool`. `text` is the section's name. The section comes last in its tab. A recipe joins it with `category`:

```lua
craftSections = {
    {name = "Tools.Firearms", text = "section.firearms"},
},
recipes = {
    {name = "Rifle", template = "BowWorkbench", crafts = "Rifle", category = "Recipe.Crafting.Tools.Firearms"},
},
```

The tabs themselves are fixed in the game's menu, so a mod cannot add a tab. The player's inventory has no categories: it is one list of slots. Example: `ModSource/ArsenalWeapons/content/example_rifle.lua`

## enhancements

Bonus enhancements of the Smithing Station, chosen after a weapon's three whetstone levels, like Mighty and the elements. Tutorial: [Enhancements](../examples/tutorial-enhancement.md)

```lua
enhancements = {
    {name = "FrostEdge.Frost", text = "frost.name", damage = "FreshSlashing",
     items = {"FrostEdge_Shard", "FrostEdge_Shard"}, weapons = {"SwordAntRed", "MantisBlade"}},
},
```

| Key | Meaning |
| --- | --- |
| `name` | The tag `WeaponUpgrade.<name>`. Start it with the mod's id |
| `text` | Its name at the station and on the weapon |
| `items` | Full item rows the station asks for: the first for level 4, the second for level 5 |
| `weapons` | Full item rows that list it at the station |
| `damage` | One of the game's damage types by name, such as `FreshSlashing`, `SpicyStabbing` or `SourGeneral`, or a class path. Without it, like Mighty, it names no damage type |
| `icon` | Picture of its choice at the station. Default: Mighty's |
| `slotImage` | Picture behind the weapon's slot. Default: Mighty's |

## deathMessages

Each entry creates a row in `/Game/Blueprints/Attacks/Table_DeathMessages.Table_DeathMessages`. In a mod called `SickleTest`, the short name `Sickle` becomes `SickleTest_Sickle`

In 0.2.9, add `exactName = true` to the death message entry to keep the name `Sickle`. Change the handle below to `row = "Sickle"` as well. With `exactNames = true` at the file level, use `exactName = false` on an entry to keep its mod prefix

```lua
local attacks = "/Game/Blueprints/Attacks/AllAttacks.AllAttacks"
local message = {handle = {
    table = "/Game/Blueprints/Attacks/Table_DeathMessages.Table_DeathMessages",
    row = "SickleTest_Sickle",
}}
return {
    deathMessages = {
        {name = "Sickle", template = "PvP", death = {"cut.death"}, downed = {"cut.downed"}},
    },
    rows = {
        {table = attacks, template = "SwordAntRed", name = "Cut", fields = {
            DeathNotification = message,
            ["DamageData.DeathNotification"] = message,
        }},
    },
    patches = {
        {table = attacks, row = {"AntWorker", "AntLunge", "AntWorkerBite"}, set = {
            DeathNotification = message,
            ["DamageData.DeathNotification"] = message,
        }},
    },
}
```

`death` and `downed` take lists of keys from the mod's [language files](../examples/tutorial-localization.md). For example, in `text/enus.json`

```json
{
    "cut.death": "Killed by Amber Framework. How is that even possible?",
    "cut.downed": "Amber Framework knocked you down. Again?"
}
```

The red worker ant uses several attacks. The patch covers all three so the same message appears whichever hit kills you. The new attack `SickleTest_Cut` uses the same message

![The death screen reads Killed by Amber Framework. How is that even possible?](../assets/images/amber-death.png)

The template defaults to `PvP`. It supplies the icon and any omitted downed messages. To replace the icon, set `icon` to a texture object path. Charged hits have separate fields under `ChargedDamageData` and `PerfectChargedDamageData`. See [Native attack fields](native-attack-fields.md)

## stats

A sickle can count kills independently from an axe. The clone keeps the axe counter's creature filters and replaces its attack filter. The attack must carry the same tag in `Tags`

```lua
local axe = "/Game/Design/Perks/Stats/Kills/Items/Stat_Kills_Axe.Stat_Kills_Axe"
return {
    gameplayTags = {"Stats.Attacks.Sickle"},
    patches = {
        {table = "/Game/Blueprints/Attacks/AllAttacks.AllAttacks", row = "SwordAntRed", set = {
            Tags = {struct = {GameplayTags = {array = {
                {tag = "Stats.Attacks.Sword"},
                {tag = "Stats.Attacks.RedAntWeapon"},
                {tag = "Stats.Attacks.Sickle"},
            }}}},
        }},
    },
    stats = {
        {name = "Sickle", template = axe, scope = "player", attackTags = {"Stats.Attacks.Sickle"}},
    },
    mutations = {
        {name = "Master", tab = "Combat", before = "KillFists",
         text = "master.name", description = "master.desc", counter = {stat = "Sickle"},
         tiers = {{at = 1, text = "master.tier", description = "master.goal", effects = {"LuckAllPerk"}}}},
    },
}
```

A killing blow with the first swing of the Red Ant Sword counts toward Sickle Master. The attack keeps its original sword and red ant weapon tags. For a custom sickle, put the same `Tags` value in the fields of each attack that should count, including combo finishers. Keep any other tags you still need in the array

In `text/enus.json`, give the mutation a name and a goal the player can check

```json
{
    "master.name": "Sickle Master",
    "master.desc": "Defeat a creature with a sickle",
    "master.tier": "Sickle Master",
    "master.goal": "One sickle kill"
}
```

Land the killing blow on a red worker ant with the first swing, then open Mutations and select Sickle Master under Fighting Styles

![Sickle Master unlocked with the Loot Luck effect](../assets/images/sickle-master.png)

`scope = "player"` registers a counter on each player state. `scope = "world"` registers one on the game state. The name identifies the counter in saves, so keep it stable between releases

To change the original axe counter instead, this entry lets sickle kills count toward it too

```lua
stats = {
    {patch = axe, attackTags = {"Stats.Attacks.Axe", "Stats.Attacks.Sickle"}},
}
```

**Stat filters in 0.2.9**

Both forms accept `fields` for native properties of the stat, such as `fields = {DisplayString = {text = "counter.title"}}`. A top-level tag list replaces the filter, so include any tags you want to keep. Omitted filters keep the template's value

```lua
stats = {
    {name = "AntSickleKills", template = axe, scope = "player",
     AttackTags = {"Stats.Attacks.Sickle"}, TargetTags = {"Stats.Creatures.Ant"}},
    {patch = "/Game/Design/Perks/Stats/Kills/Creatures/Stat_AmbushHitCount.Stat_AmbushHitCount",
     DamageSourceTags = {"Stats.Attacks.Sickle", "Stats.Attacks.Dagger"}},
}
```

`attackTags` is an alias for the kill stat's `AttackTags`. Use `DamageSourceTags` on an ambush stat. Each property must exist on the chosen stat class. A pickup or crafting stat can use `TargetItem = {handle = {table = "AllItemsTable", row = "AcornShell"}}`

| Native class | Gameplay tag filters | Row handle filter |
| --- | --- | --- |
| `StatKillConfig` and `StatKillWithRecruiteeConfig` | `AttackTags`, `TargetTags` | |
| `StatAmbushHitConfig` | `DamageSourceTags`, `TargetTags`, `TargetBlockTags` | |
| `StatAttackConfig` and `StatRangedAttackConfig` | `DamageSourceTags`, `TargetTags`, `TargetCharacterTags` | |
| `StatAOEAttackConfig` | `DamageSourceTags` | |
| `StatItemConfig`, including pickup, craft, crafting tier and use item | `Tags` | `TargetItem` |
| `StatProcessItemConfig` | `TargetProcessingBuildingTypes`, `ItemTags` | `TargetItem` |
| `StatDiscoverConfig` | `Tags` | |
| `StatPerfectDodgeConfig` | `RequiredTagsOnDodger` | |
| `StatBlockConfig` | `RequiredTagsOnBlocker` | |
| `StatStaminaSpentConfig` | `SourceTags` | |
| `StatTamePetConfig` | `TargetTags` | |
| `StatBuildingConfig` | | `TargetBuilding` |

## mutations

Mutations on the game's Mutations screen, each with tiers the game unlocks from a counter. Tutorial: [Mutations](../examples/tutorial-mutation.md)

```lua
mutations = {
    {name = "LuckyStreak", text = "lucky.name", description = "lucky.description", tab = "Exploration",
     counter = {variable = "jackpots"},
     tiers = {
         {at = 1, text = "lucky.tier1", description = "lucky.goal1", effects = {"SlotMachine_Luck1"}},
         {at = 3, text = "lucky.tier2", description = "lucky.goal2", effects = {"SlotMachine_Luck2"}},
     }},
},
```

| Key | Meaning |
| --- | --- |
| `name` | The row `<mod>_<name>` of the game's `PerksTable` |
| `text`, `description` | Its name and description on the screen |
| `icon` | Its picture, a texture of the mod. Default: Royal Termissary's |
| `tab` | The group on the screen. `Abilities` (shown as Combat Abilities), `Exploration` (default) or `Survival`: the player turns it on. `Combat`: passive, it works on the player from its first tier, and not while the player rides a buggy. `Ants`, `Ladybugs`, `Spiders` or `ToeBiter`: passive, it works on that kind of buggy while the player rides it |
| `counter` | `{variable = name}`, a [world variable](scripting.md#world-variables) of the mod, `{stat = "Sickle"}` for a [custom stat](#stats), or `{stat = path}`, one of the game's counters such as `/Game/Design/Perks/Stats/Discoveries/Stat_Discover_AllPOI.Stat_Discover_AllPOI` |
| `tiers` | Each tier has an increasing counter value (`at`), a name (`text`), a goal (`description`) and a reward. Use `effects` for full rows of `Table_StatusEffects`, `recipes` for crafting recipes, or both |

In 0.3.0 a tier can unlock a recipe. If your mod adds a recipe named `Dressing`, this tier unlocks it when the counter reaches three

```lua
{at = 3, text = "medic", description = "reward", recipes = {"Dressing"}},
```

Use the short name for a recipe defined in the same mod or the full row name for an existing recipe

`before` or `after` takes another mutation's full row name in the same tab. For the Sickle Master example in [stats](#stats), a mod with the namespace `SickleTest` can use this [order](#order) entry instead of the inline `before` field

```lua
order = {
    {table = "PerksTable", row = "SickleTest_Master", before = "KillFists"},
}
```

**Saved mutations in 0.2.9**

For a mutation declared with `exactName = true`, Amber moves saved progress and loadout slots from its former prefixed name when that row no longer exists. Keep the mutation's short name, namespace and counter identity stable across the update

A mutation that is on gives the effects of its highest tier. A buggy's mutation counts by a world variable of the mod: the game counts its own buggy mutations for each buggy, so the framework raises a mod's from the variable, for every player

## storage

Chest sizes. A new chest sets its size on the building:

```lua
buildings = {
    {name = "Chest", template = "StorageBig", storage = {slots = 60}, fields = {...}},
}
```

A game chest gets a new size through the top-level list:

```lua
storage = {
    {building = "StorageBig", slots = 50},
}
```

| Key | Meaning |
| --- | --- |
| `building` | Row in `BuildingsTable` of a chest |
| `slots` | Number of slots, 1 to 1000. The game's chests have 20 (Storage Basket), 40 (Storage Chest) and 60 (Large Storage Chest). A chest with more than 6 rows scrolls in its window |

In 0.3.0 the same options work in `storage` on a custom building. This chest keeps food fresh and stays out of nearby crafting and mass deposits

```lua
storage = {
    {building = "StorageBig", slots = 53, suspendSpoiling = true,
        nearbyCrafting = false, massDeposit = false},
}
```

Each switch takes `true` or `false`. Omitted switches keep the game's defaults

| Switch | What it controls |
| --- | --- |
| `massDeposit` | Whether a mass deposit can put items in this chest |
| `nearbyCrafting` | Whether nearby crafting can use its contents |
| `suspendSpoiling` | Whether spoil timers stop inside the chest |
| `stacking` | Whether items can stack |
| `hauledItems` | Lets players store and retrieve carried items such as grass planks in a storage chest |
| `exposedToAI` | Whether AI can see this inventory |
| `allowAdding` | Whether the inventory accepts new items |

With `hauledItems = true`, face the chest while carrying planks. Press the drop button to store one or hold it to store all that fit. Open the chest to retrieve a plank. **Take All** puts as many planks as you can carry on your shoulders and leaves the rest in the chest. Ordinary items still go into your backpack

When two mods size the same chest, the later one in load order is used. The size applies to new chests and to chests already built, including chests loaded from a save. If the size goes down again, for example when the mod is removed, a chest keeps the items past the new size in the save, but has more items than slots. Empty the extra slots before lowering a size. A row that also has a [skin](#skins) is different: only chests built from then on get the size and chests already built keep theirs. Tutorial: [Storage chests](../examples/tutorial-storage.md)

## windows

The look of the game's window of a building: chests, production stations such as the Oven, and crafting stations such as the workbench. The game still runs the window, so slots, buttons and saving work as in the game

```lua
windows = {
    {building = "Chest", title = "chest.name", columns = 8, hide = {"HotDepositBox"}},
}
```

| Key | Meaning |
| --- | --- |
| `building` | A building of the mod by its name, or a row of `BuildingsTable` |
| `title` | Key of the mod's text files for the window's header, which follows the game's language |
| `columns` | Slots per row in a chest window, 1 to 20. The game's chests use 10, and the window keeps its width, so more than 10 runs past its edge |
| `hide` | Names of parts of the window to leave out, such as `HotDepositBox` (Nearby Hot Deposit) or `UI_ItemDescriptionBox` (the item text under the backpack). The names are those of the window's widgets in the game files |

When two mods give the same window a title or columns, the later one in load order is used. For more, a script gets the window itself, see [Buttons in building windows](scripting.md#buttons-in-building-windows) and `api.onWindow`

## signs

Pictures for Sign Frames and Picture Frames

**0.2.9** adds `table` and `set`. See [Sign pictures](../examples/tutorial-signs.md) for the matching authoring tools and a complete example

```lua
signs = {
    {name = "Rifle", picture = "/Game/Mods/MyMod/Textures/T_Sign_Rifle.T_Sign_Rifle", icon = "/Game/Mods/MyMod/Icons/T_SignIcon_Rifle.T_SignIcon_Rifle"},
}
```

| Key | Meaning |
| --- | --- |
| `name` | New row `<namespace>_<name>` |
| `picture` | Texture on the frame |
| `material` | A ready material for the frame instead of `picture`, for example another game sign |
| `icon` | Texture in the picture list. Default: `picture`. Required with `material` |
| `table` | Object path of an existing set's `SignBuildingData` table. Omit it to use the default set |
| `set` | Name of a new set declared in this mod's `signSets`. Use either `set` or `table` |

For a `picture`, the framework makes the frame material in the game from the game's sign material. Tutorial: [Sign pictures](../examples/tutorial-signs.md)

`signSets` registers independently unlockable sets. Each entry has a `name`, a dedicated cooked `SignBuildingData` `table` under `/Game/Mods/`, and a `purchase` with `title`, `description` and `cost`. Use a `signTable` entry in `SourceArt/assets.json` to generate the table during cooking. An optional `purchase.terminal` selects the terminal's recipe table. Keep the names and paths stable for existing saves

## markers

Icons and colors players pick for Trail Markers

```lua
markers = {
    icons = {
        {name = "Mod", texture = "/Game/Mods/MyMod/Icons/T_Marker_Mod.T_Marker_Mod", text = "marker.mod"},
    },
    colors = {"FFC83D"},
}
```

| Key | Meaning |
| --- | --- |
| `icons[].name` | Short name of the icon |
| `icons[].texture` | The icon over the world and in the Icon Selector. The marker's color tints it: a white tile with a dark symbol, like the game's icons |
| `icons[].map` | Another texture for the map. Default: `texture` |
| `icons[].text` | Required. Text key of the icon's name |
| `colors` | Colors as hex |

They come after the game's own icons and colors, in load order. A marker keeps its choice by place in the list. Without the mod it shows no icon. Tutorial: [Trail marker icons](../examples/tutorial-markers.md)

## dataMenu

Categories in the Data menu's left list and sections inside categories

```lua
dataMenu = {
    categories = {
        {name = "ParkArchive", text = "archive.title", icon = "/Game/Mods/ParkArchive/Icons/T_ArchiveIcon.T_ArchiveIcon"},
    },
    sections = {
        {name = "ParkArchive.Picnic", text = "archive.picnic"},
        {name = "Stuff.Flyers", text = "stuff.flyers"},
    },
},
```

| Key | Meaning |
| --- | --- |
| `name` | Letters, digits and `_`, in parts with dots. A section's name starts with its category, your own or one of the game's: `Entities`, `Ominent`, `Stranger`, `Places` or `Stuff` |
| `text` | Required. Text key of the name in the menu |
| `icon` | A category's icon, a texture object path. The game tints it, so draw it white. Default: the Stuff icon |
| `show` | `untilFound`, `always` or `foundOnly`. Default: `untilFound` |

An item joins with `category` and `subcategory`, see [items](#items). A category of a mod does not count toward the game's final score. If two mods use one name, the later one's text and icon are used, and their items share it

Each name is a gameplay tag `KeyItem.<name>`. `gameplayTags = {"MyMod.Stunned"}` registers other tags. Tags are registered once per game start. Players in one multiplayer session need the same mods. Tutorial: [Data menu](../examples/tutorial-data.md)

## world

Items, game objects and creatures placed once per saved world

Give a placement a unique `id` such as `"GardenChest"` to keep the same save key when you edit its coordinates. This leaves existing objects in place. Changing the ID or adding one to an existing placement creates a new key

In 0.3.0 Amber completes construction before recording a placed building. If a group of creatures only partly spawns, Amber records the successful ones and resumes with the first missing creature on retry

```lua
world = {
    {item = "ArsenalWeapons_Rifle", at = {-114700, 121850, -2680}},
    {item = "Ingot", count = 3, at = {-114600, 121950, -2680}},
    {creature = "Aphid", count = 3, at = {-114980, 121340, -2630}},
}
```

| Key | Meaning |
| --- | --- |
| `item` | Full row name, or the short name of an item of this mod |
| `count` | 1 to 999 for items, 1 to 20 for creatures. Default 1 |
| `at` | Position `{x, y, z}`. The console command `cfwhere` prints the player's |
| `actor` | Instead of `item`: a game Blueprint class (`/Game/....BP_X_C`) placed once, such as a mushroom or a pickup. Choose a class with native save support if it should survive a reload |
| `rotate` | With `actor`: `{pitch, yaw, roll}` |
| `creature` | Instead of `item`: a row of `Table_CharacterData`, or the short name of a creature of this mod. The game's creature system makes them and saves them, a killed one stays a body |
| `yaw` | With `creature`: the direction they face |

Tutorial: [World item placement](../examples/tutorial-world.md)

## bounties

Challenges of the mod in the game's Ranger Challenges list. Each one is a `challenge` entry in `SourceArt/assets.json`, cooked into a class of the mod. Tutorial: [Ranger challenges](../examples/tutorial-bounty.md)

```lua
bounties = {
    {challenge = "Bows", after = 0},
}
```

| Key | Meaning |
| --- | --- |
| `challenge` | Name of its entry in `SourceArt/assets.json` |
| `after` | Its place in the game's order: how many of the list's challenges come before it. The default is 0 |

Creature tags used by the game's challenges: `Stats.Creatures.Gnat.Normal`, `Stats.Creatures.Grub`, `Stats.Creatures.Aphid.Woolly`, `Stats.Creatures.Ant.Soldier.Brown`, `Stats.Creatures.Spider.OrbWeaver`, `Stats.Creatures.Spider.Tarantula`, `Stats.Creatures.Spider.DivingBell`, `Stats.Creatures.StinkBug.Normal`, `Stats.Creatures.Bombardier.Normal`, `Stats.Creatures.Bombardier.Rust`, `Stats.Creatures.Butterfly.Blue`, `Stats.Creatures.Mantis.Green`, `Stats.Creatures.Cricket.Normal`, `Stats.Creatures.Mosquito.Tiger`, `Stats.Creatures.Cockroach.Queen`

## teleports

Stations of the game's Pneumatic Transit System (PTS), at a fixed place or on a building the player builds. Each is the game's own outpost station, and the player travels from and to it through the game's travel window, where it is listed after the game's outposts

```lua
teleports = {
    {name = "Field", title = "teleport.field.title", place = "teleport.field.place", at = {-114480, 98330, -4850}, yaw = 240, cost = 300},
}
```

| Key | Meaning |
| --- | --- |
| `name` | Name of the station in this mod. Keep it once the mod is out, since the save keeps the repair and the discovery under it |
| `title` | Key of the mod's text files for the travel list, such as "PTS: Snackbar Field" |
| `place` | Key for the station's name on the map and in the "You discovered" banner, such as "Ranger Outpost: Snackbar Field". Default `title` |
| `at` | Position `{x, y, z}` of the station's floor. `cfwhere` prints the player's |
| `yaw` | The direction the station faces, in degrees. Default 0 |
| `cost` | Raw Science to repair it, 0 to 100000. Default 700, as the game's outposts |
| `travel` | Where its travel window sends the player. `"all"` (default) lists every station, `"mod"` only this mod's stations, a list of names only those stations of this mod |
| `requires` | A [world variable](scripting.md#world-variables) of this mod. While it is 0 the station is no destination and its window lists nothing. A script opens it with `api.variables.set` |

With `travel` or `requires`, a window lists only the stations it may send the player to, and the map in it shows only their icons. The host refuses any other travel request, so a player can't get around the rules. A `travel` rule limits only the station's own window, so the game's outposts still send the player to it

The station counts as found when the player repairs it or opens its travel window there. A found station has its icon on the map and in the travel window, like the game's outposts. The game keeps the repair and the discovery in the save. The station itself is placed again with each world and is not saved, so removing the mod leaves nothing behind in the world. Tutorial: [Fixed fast-travel stations](../examples/tutorial-teleport.md)

### A station on a building

An entry with `building` puts a station on each finished building of that row. The player paid for it with the recipe, so it is repaired and found as soon as it is built. Destroying the building removes its station

```lua
teleports = {
    {name = "Station", building = "Station", titles = {"station.title.1", "station.title.2", "station.title.3"},
        places = {"station.place.1", "station.place.2", "station.place.3"}},
}
```

| Key | Meaning |
| --- | --- |
| `building` | A building of this mod or a `BuildingsTable` row |
| `titles` | Keys for the travel list. The first station built gets the first title, the next one the first title no other station of the entry holds. After the last title, stations share the last one. An entry has up to 32 stations in a world |
| `places` | Keys for the map and the "You discovered" banner, one for each title. Default `titles` |
| `travel`, `requires` | As for a station at a fixed place |

The station stands at the building's position and turns with it, and it hides the building's own model. Give the building the base of the game's station, `/Game/Art/World/ZN10_Labs/Lab_Props/Teleporter/SM_Teleporter_Base`, as its mesh, so the player sees where the station goes while placing it. Tutorial: [Buildable fast-travel stations](../examples/tutorial-teleport-building.md)

## places

Points of interest on the map, without a station. A player finds one by coming close, with the game's banner and map icon. Tutorial: [Map locations](../examples/tutorial-places.md)

```lua
places = {
    {name = "Clearing", title = "clearing.name", at = {-116300, 96000, -4087}, radius = 600, description = "clearing.text", picture = "/Game/Mods/FieldPlaces/Images/T_Clearing.T_Clearing"},
}
```

| Key | Meaning |
| --- | --- |
| `name` | Name of the place in this mod. Keep it once the mod is out, since the save keeps what was found by it |
| `title` | Key of the mod's text files for its name on the map and in the banner |
| `at` | Position `{x, y, z}`. `cfwhere` prints the player's |
| `kind` | `wonder` (default), `lab` or `outpost`: the icon and the map legend's list. An `outpost` has no travel |
| `radius` | How close a player comes to find it, in cm. Default 400 |
| `known` | `true` finds it when the world loads |
| `description` | Key of the mod's text files. Adds a page in the Data menu under Sites & Wonders |
| `section` | The group of that page, such as `Places.Pond`. Default `Places.Snackbar` |
| `picture` | Texture on that page |
| `item` | Instead of `description`, an item of this mod or an `AllItemsTable` row the party gets when it finds the place |

## level

Moves, turns or removes objects placed in the game's map, or changes their fields

```lua
level = {
    {class = "SpawnedItem", item = "CanteenCharcoal", move = {-115162, 121257, -2690}},
    {class = "SpawnedItem", item = "SlimeMold", near = {-112936, 120890, -3853}, radius = 50, remove = true},
}
```

| Key | Meaning |
| --- | --- |
| `class` | Class path of a Blueprint, or a native class name such as `SpawnedItem` (items lying in the world) |
| `item` | Only pickups holding this item row |
| `name` | Only the actor with this name |
| `mesh` | Only actors showing this static mesh, for example `SM_Root_Grp_01`. Use it with `class = "StaticMeshActor"` for the rocks, roots and walls of the map |
| `near`, `radius` | Only actors within `radius` (default 200) of `{x, y, z}` |
| `all` | `true` selects every actor of the class. One of `item`, `name`, `mesh`, `near` or `all` is required |
| `move`, `rotate` | New position `{x, y, z}`, new rotation `{pitch, yaw, roll}` |
| `remove` | `true` hides the actor and turns off its collision |
| `set`, `add`, `subtract`, `multiply`, `divide` | `{Field = value}` on each selected actor, as in [classes](#classes) |

With `item` and `move`, `level` hides the loaded pickup and places a copy with the same count at the destination, once per saved world. Use [itemSpawnPoints](#itemspawnpoints) for pickups registered by the game's item spawn manager. The console command `cfnear 1000` lists the pickups within 10 m as ready entries

The console command `cfmap 1000` lists the map pieces and foliage within 10 m as ready `level` and `foliage` entries

When two mods edit the same selection, the later one in load order is used. Tutorial: [Map changes](../examples/tutorial-level.md)

## itemSpawnPoints

Moves a spawn point registered by the game's item spawn manager. Copy `Guid` from `BP_ItemSpawnManager` to `ItemSpawnGroups` to `SpawnPointDatas` in a cooked map export

```lua
itemSpawnPoints = {
    {guid = "31BFC159-4D3DEE4B-1CB826AD-48563E8D", move = {-213832, -21328, 130.9}},
}
```

`move` is a world position in centimeters. Amber Framework updates the host's spawn point before the save loads and keeps its GUID, rotation and spawn group. The game creates pickups at this position and restores existing pickups at the positions stored in the save. The last mod in load order sets the position when several name the same GUID

## foliage

Removes grass, weeds and other foliage of one mesh around a point. The game draws foliage as many copies of one mesh, so foliage has no actors for `level`

```lua
foliage = {
    {mesh = "SM_Weed_Tall_A", near = {-114700, 121200, -2840}, radius = 1500},
    {mesh = "SM_Grass_Blade_E", near = {-114700, 121200, -2840}, radius = 900},
}
```

| Key | Meaning |
| --- | --- |
| `mesh` | Static mesh name of the foliage |
| `near` | Position `{x, y, z}` |
| `radius` | 1 to 20000. Default 300 |

The game's foliage manager removes it as if a player had cut it. Creatures no longer climb it, paths go through, and the world saves it as removed. Turning the mod off does not bring it back in a world that was saved with it. A weed may leave its stump, which is another mesh. In multiplayer the host removes it

## terrain

For an exported landscape, the packer generates this section from `terrain/*.terrain.json` and the matching R16 files. Each entry pairs a cooked static mesh from the mod with a specific landscape component. The landscape GUID, section coordinates and heightfield GUID identify the original tile and its revision. If two mods replace the same tile, the last one in load order takes precedence. See [Using the edited terrain in a mod](../examples/tutorial-level.md#using-the-edited-terrain-in-a-mod)

## levels

Levels of the mod streamed into the world after each world load. See [Map changes](../examples/tutorial-level.md#3-new-objects-a-level-of-the-mod)

```lua
levels = {
    "/Game/Mods/SnackbarMap/Maps/L_SnackbarPicnic",
    {map = "/Game/Mods/MyMod/Maps/L_Camp", at = {0, 0, 120}, rotate = {0, 90, 0}},
},
```

| Key | Meaning |
| --- | --- |
| `map` | The level path. A plain string is the same as `{map = "..."}` |
| `at` | Moves the whole level by `{x, y, z}`. Default `{0, 0, 0}` |
| `rotate` | Turns the whole level, `{pitch, yaw, roll}`. Default `{0, 0, 0}` |

The level is loaded again after each load and is gone with the mod turned off. The host's game loads it before it applies the save, so the game's encounters in it keep their state, as [habitats](../advanced/tutorial-creatures.md#4-its-habitat) do. Plants, mushrooms and pickups go in [world](#world) with `actor`, and the game saves them

## classes

Fields of a game class's defaults and of its components, for example the health of a creature

```lua
classes = {
    {class = "/Game/Blueprints/Creatures/Weevil/Base/BP_Weevil.BP_Weevil_C", multiply = {["HealthComponent.MaxHealth"] = 3}},
},
creatures = {
    {creature = "Aphid", health = 40},
},
```

| Key | Meaning |
| --- | --- |
| `class` | Class path of a game Blueprint |
| `set`, `add`, `subtract`, `multiply`, `divide` | `{Property = value}`, or a dotted path through components and structs, such as `["HealthComponent.MaxHealth"]` or `["ReplicatedMovement.Location.X"]`. Arithmetic uses the original numeric value. `set` also accepts booleans and Unreal text. For row handles and arrays in 0.2.9, see [Class defaults and arrays](#class-defaults-and-arrays) |
| `creature` | Row in `Table_CharacterData`. The framework finds its class |
| `health`, `healthMultiplier` | Short forms for `HealthComponent.MaxHealth` |
| `wanderRange`, `tetherRange`, `stationary`, `behavior` | The creature's AI settings, on its AI class and its far record |
| `team`, `abilities`, `attacks` | A row of `Table_Teams`, rows of `Table_Abilities`, rows of `CreatureAttacks` |
| `behaviorTree` | The object path of a behavior tree the creature's AI runs instead of its own |
| `sounds` | `{Death = sound, ...}`: the creature's sounds by the game's kinds after `Audio.Creatures.`, such as `Idle`, `Death`, `HitFlinch`, `Fidget2.Fidget2Part1`. Full tags starting with `Audio.` are used as written. For all creatures of a game kind, or only a new creature's. See [Sound and music](../examples/tutorial-sounds.md#5-creature-sounds) |

### Class defaults and arrays

Amber starts at the class default object. A property on the tower itself takes just its name, such as `TriggerDelay`. A property on a component includes the component name, as in `StatusEffectComponent.DefaultStatusEffects`

**0.2.9** also accepts a matching default object prefix. For the Shock Tower, `["Default__BP_Trap_Shock_Tower_C.TriggerDelay"] = 1` and `TriggerDelay = 1` change the same property. Use one spelling per entry

This example keeps the player's three starting effects and adds a fourth. The Shock Tower triggers after one second, rearms after six seconds and deals a million damage to itself when it triggers

```lua
local effects = "/Game/Blueprints/Attacks/Table_StatusEffects.Table_StatusEffects"

return {
    classes = {
        {
            class = "/Game/Blueprints/Player/BP_SurvivalPlayerCharacter.BP_SurvivalPlayerCharacter_C",
            set = {
                ["StatusEffectComponent.DefaultStatusEffects"] = {
                    array = {handles = {
                        {table = effects, row = "DefaultAmbushAttackDamage"},
                        {table = effects, row = "DefaultAmbushSFXTrigger"},
                        {table = effects, row = "NoStaggerFromPerfectBlock"},
                        {table = effects, row = "CriticalHitSuperTiny"},
                    }},
                },
            },
        },
        {
            class = "/Game/Releases/Release_0_5_0/Blueprints/Items/Buildings/BP_Trap_Shock_Tower.BP_Trap_Shock_Tower_C",
            set = {
                TriggerDelay = 1,
                TriggerRearmTime = 6,
                SelfDamageOnTrigger = 1000000,
            },
        },
    },
}
```

`set` replaces the whole array. Both `{handles = {...}}` and `{array = {handles = {...}}}` produce one array of row handles in 0.2.9. For a single row handle, use `{handle = {table = effects, row = "CriticalHitSuperTiny"}}`

If an effect comes from your mod, use its final row name. For example, a row declared as `ExtraEffect` in the `MyMod` namespace becomes `MyMod_ExtraEffect` unless you set `exactName = true`. A missing row holds up the entire manifest, including other class changes in that file

In 0.2.8, omit the default object prefix and use `{unreal = "..."}` for an array. The `must be a number` warning in that version also appears when you pass a Lua list to `classes.set`

### Creatures and cards

A `creatures` entry with `name` and `template` adds a new creature instead. It gets its own row copied from the template, with `displayName`, `health`, the keys above and `loot`, loot rules on its own class. `model` names the `creature` entry of `SourceArt/assets.json` that makes its class with the model and size, or `class` names a Blueprint class of the mod. [world](#world) places it. See [Custom creatures](../advanced/tutorial-creatures.md)

`card` gives a new creature its creature card, which the player gets by peeping at the creature with the PEEP.R:

| Key | Meaning |
| --- | --- |
| `template` | Required. A creature card row of the game to copy, such as `BestiaryAphid` |
| `bestiary` | Required. A row of the game's `Table_Bestiary` to copy, such as `Aphid`. Its weak points are kept |
| `displayName`, `description` | The card's name and text. `displayName` is required |
| `icon` | The card's icon, a texture object path. Default: the template's |
| `category`, `subcategory` | Where it is listed. Default: `Entities` and the template's section |
| `scale` | Size of the model on the card. Default: the template's |
| `mesh` | A static mesh to show instead of the creature's model |
| `stat` | With `class` instead of `model`: the package of your own `StatKillConfig` asset. With `model` the cook makes one, so the card counts this creature's kills only |
| `gold` | An optional gold card, `{template, icon, chance}`. `chance` is from above 0 to 1. Default: 0.01 |

Tutorial: [Data menu](../examples/tutorial-data.md)

The value applies to the class and to its actors already in the world. A creature keeps a far record of itself, which holds its components' values too; the framework changes the same fields there. When two mods change the same field of a class, the later one in load order is used. Tutorial: [Custom creatures](../advanced/tutorial-creatures.md)

## quests

Quests in the game's quest list, run by the game on world variables of the mod (`variables.json`)

```lua
quests = {
    {name = "Radio", title = "quest.title", description = "quest.description",
     start = {variable = "radioQuest", equals = 1},
     objectives = {
         {text = "quest.visit", done = {variable = "radioVisited", equals = 1}, marker = "AmberRadio"},
         {text = "quest.parts", count = {variable = "parts", max = 3}},
     }},
}
```

| Key | Meaning |
| --- | --- |
| `name` | New row `<namespace>_<name>` in the game's side quest table |
| `title`, `description` | Text keys |
| `start` | Condition on a world variable that starts the quest |
| `objectives` | In order. Each starts when the one before is done and is hidden until then. The quest is done with the last. Each has `text`, and `done` (a condition) or `count` (`{variable, max}`), and an optional `marker` (actor tag) |
| `sticky` | `false`: not pinned to the screen when it starts. Default `true` |
| `reward` | Given once when the quest is done: `{science = n, items = {{item = row, count = n}}, recipes = {...}}`. Raw Science goes to the party, items to each player, `recipes` are short names of this mod's crafting recipes |

A condition is `{variable = name, equals = n}`, or `notEqual`, `above`, `below`, `atLeast`, `atMost`. Tutorial: [Quests](../advanced/tutorial-quests.md)

For native quest and objective properties beyond the helper, use [Native quest fields](native-quest-fields.md). It includes variable-condition groups, counters, markers and conversations

## speakers

Icons of the mod's speakers in the game's subtitles. A speaker of the mod's dialogs (`{"name": "<text key>"}`) shows "?!" there without one, like any speaker the game does not know

```lua
speakers = {
    {name = "radio.name", icon = "Textures/T_RadioSpeaker", color = "FFC83D"},
}
```

| Key | Meaning |
| --- | --- |
| `name` | The text key the mod's dialogs name the speaker with |
| `icon` | A texture of the mod (`Textures/T_RadioSpeaker`) or a full path, also a game icon such as `/Game/UI/Images/T_UI_SpeakerIcon_Robots.T_UI_SpeakerIcon_Robots` |
| `color` | Optional. `RRGGBB` or `AARRGGBB`. It tints the icon's white parts, black stays black. Default: the color the game gives "?!" |

The game's icons are white shapes, mostly 64x64, with black outlines and details on a transparent background. Cook the texture with `"kind": "icon"` in `SourceArt/assets.json`. Tutorial: [Character conversations](../advanced/tutorial-lines.md#5-the-speakers-icon)

## vfx

Effects placed in the world, in every player's game once the world is loaded. Tutorial: [Visual effects](../examples/tutorial-vfx.md)

```lua
vfx = {
    {effect = "VFX/NS_Sparkles", at = {-116300, 97450, -4109}},
    {effect = "/Game/Releases/Release_0_5_0/Art/Effects/Particles/Niagara/Systems/Items/Arrows/NS_ArrowBubbleTrail.NS_ArrowBubbleTrail", at = {-116300, 97450, -4079}, parameters = {BubbleColor = "FFB000", Radius = 40}},
    {effect = "/Game/Art/Effects/Particle/Fire/P_TorchFlameA.P_TorchFlameA", at = {-116300, 97450, -4109}, scale = 4, area = {radius = 220, count = 5}},
}
```

| Key | Meaning |
| --- | --- |
| `effect` | An effect of the mod (`VFX/NS_Sparkles`) or a full path of a game effect: a Niagara system (`NS_...`), an old particle system (`P_...`) or one of the game's effect assets (`DA_VFX_...`) |
| `at` | Position `{x, y, z}`. `cfwhere` prints the player's, about 90 cm above the ground |
| `rotate` | `{pitch, yaw, roll}`. Default `{0, 0, 0}` |
| `scale` | A number, or `{x, y, z}`. Default 1 |
| `area` | `{radius = cm, count = n}`: n copies spread evenly around `at`, each on the first surface below a point 3 m over `at`. Every player sees them in the same spots |
| `parameters` | User parameters of a Niagara system by name: a number, `{x, y, z}`, a color `"RRGGBB"` or `"AARRGGBB"`, or `true`/`false` |
| `event` | Only while an [event](#events) of the mod or a game holiday is on |

An effect stays until the world unloads: a looping one plays all the time, a one-shot plays once when the world loads. A system's user parameters are the names after `User.` in the asset: `User.BubbleColor` is set as `BubbleColor`

## sounds

Sounds placed in the world, in every player's game once the world is loaded. Tutorial: [Sound and music](../examples/tutorial-sounds.md)

```lua
sounds = {
    {sound = "Audio/SFX_Chimes", at = {-116300, 97450, -4109}, distance = 1500},
    {sound = "/Game/Audio/Sfx/Creature/Aphid/sfx_cre_aphid_vo_death", at = {-116300, 97450, -4109}, area = {radius = 200, count = 3}, every = {2, 4}},
}
```

| Key | Meaning |
| --- | --- |
| `sound` | A sound of the mod (`Audio/SFX_Chimes`) or the full path of a game sound |
| `at` | Position `{x, y, z}` |
| `distance` | How far it is heard, in cm. Default 2000 |
| `volume`, `pitch` | Defaults 1. Volume from 0 to 10, pitch from 0.1 to 4 |
| `area` | `{radius = cm, count = n}`: n copies spread around `at`, each on the ground |
| `every` | `{min, max}` seconds: the sound plays again after a random wait between them. Without it a sound plays once, or all the time if it loops |
| `event` | Only while an [event](#events) of the mod or a game holiday is on |

## music

A mod's tracks in one of the game's music groups, or the music of a place of the mod. Tutorial: [Sound and music](../examples/tutorial-sounds.md#3-music)

```lua
music = {
    {sound = "Audio/MUS_MusicBox", group = "GrasslandsMusic", when = "day"},
    {sounds = {"Audio/MUS_Night1", "Audio/MUS_Night2"}, group = "HedgeMusic", when = "night", replace = true},
    {sound = "Audio/MUS_MusicBox", at = {-116300, 97450, -4109}, radius = 2000},
}
```

| Key | Meaning |
| --- | --- |
| `sound` or `sounds` | One sound, or a list of up to 20. Music is cooked `flat` |
| `group` | A row of `Table_MusicPlayer`, such as `GrasslandsMusic`. The game picks at random among the group's tracks and the mod's whenever the music changes |
| `when` | With `group`: `day` (default), `night` or `combat` |
| `replace` | With `group`: `true` makes the mod's tracks the only ones for that time |
| `at`, `radius` | Instead of `group`, a spherical music area with a radius from 100 to 100000 cm. Entering plays from its tracks at random. Leaving restores the previous music. In overlapping areas, the first active entry in load order plays |
| `fadeIn`, `fadeOut` | Seconds. Default: the group's own, 2 for a place |
| `event` | Only while an [event](#events) of the mod or a game holiday is on. Not with `replace` |

## ambience

A mod's sounds among the short sounds the game plays now and then around the player in an area. Tutorial: [Sound and music](../examples/tutorial-sounds.md#4-sounds-of-an-area)

```lua
ambience = {
    {zone = "Grasslands", sound = "Audio/SFX_Chirp", hours = {7, 19}, chance = 0.5, every = {8, 20}},
}
```

| Key | Meaning |
| --- | --- |
| `zone` | A row of `Table_Zone_Audio`, such as `Grasslands` |
| `sound` or `sounds` | One sound, or up to 50 picked at random |
| `hours` | `{from, to}`, whole hours from 0 to 24. `{22, 4}` goes over midnight. Default `{0, 24}` |
| `chance` | Above 0 up to 1. Default 0.5 |
| `every` | `{min, max}` seconds between tries. Default `{10, 30}` |
| `distance` | `{min, max}` cm from the player. Default `{100, 4000}` |
| `holiday` | `NewYear`, `Valentines`, `StPatrick`, `Easter`, `Halloween` or `Winter`: only during that holiday of the game |
| `event` | Only while an [event](#events) of the mod or a game holiday is on |

## replaceSounds

A game sound that plays another sound wherever the game uses it. Tutorial: [Sound and music](../examples/tutorial-sounds.md#6-replace-a-game-sound)

```lua
replaceSounds = {
    {sound = "/Game/Audio/Sfx/Creature/Weevil/sfx_cre_weevil_vo_sniff", with = "Audio/SFX_Chirp"},
}
```

`sound` is the full path of a game Sound Cue, `with` a sound of the mod or the game. A cue is replaced by one mod only

## looks

Looks of creatures, picked by weight when a creature appears, optionally only in an area or a place. Tutorial: [Creature appearance variants](../examples/tutorial-looks.md)

```lua
looks = {
    {creature = "Aphid", variants = {
        {weight = 2},
        {slots = {m_aphid_01 = {Albedo = "Textures/T_Aphid_Pink"}}},
    }},
    {creature = "Aphid", zone = "Snackbar_Area", variants = {
        {slots = {m_aphid_01 = {Albedo = "Textures/T_Aphid_Orange"}}},
    }},
}
```

| Key | Meaning |
| --- | --- |
| `creature` | A row of `Table_CharacterData` |
| `variants` | 1 to 50 looks: `{weight, slots}`. Without `slots` the game's own look |
| `weight` | How often the variant is picked compared to the others, above 0. Default 1 |
| `slots` | `{[material slot] = {Parameter = value}}`: a texture, a color `"RRGGBB"` or `"AARRGGBB"`, a number, or `material = path` for a whole material |
| `zone` | Only in an area, a row of `Table_Zones` |
| `at`, `radius` | Only in a place, `radius` from 100 to 100000 cm |
| `event` | Only for creatures that appear while an [event](#events) of the mod or a game holiday is on |

A creature in a place takes that entry, else its area's, else the entry without either

## events

A mod's events, on between two dates every year or during a game holiday. Entries of `vfx`, `sounds`, `music`, `ambience` and `looks` with `event` belong to one. Tutorial: [Calendar events](../examples/tutorial-events.md)

```lua
events = {
    {name = "Harvest", from = {10, 1}, to = {11, 30}},
    {name = "Frost", from = {12, 20}, to = {1, 6}},
    {name = "Spooky", holiday = "Halloween"},
}
```

| Key | Meaning |
| --- | --- |
| `name` | The event's name in the mod: a letter first, then letters, digits, `_` or `-`, up to 64. Not one of the game's holidays |
| `from`, `to` | `{month, day}`, both days included. A range over the new year works |
| `holiday` | Instead of the dates: `NewYear`, `Valentines`, `StPatrick`, `Easter`, `Halloween` or `Winter` |

`event` takes the name of an event of the mod or of a game holiday. The state follows the computer's date and is checked at each world load and once a minute. The console command `cfevent` lists the events, `cfevent <Mod>.<Event> on`, `off` or `auto` turns one on, off or back to the date until the game is closed, and the holidays work the same: `cfevent Halloween on`. Scripts use [api.events](scripting.md#api-reference)

## patches

A patch changes fields of existing rows, from the game or another mod

```lua
patches = {
    {table = "AllItemsTable", row = "SpearTier3", set = {RecycleReward = 20, Tier = 2}},
    {table = "/Game/Blueprints/Attacks/AllAttacks.AllAttacks", row = "SwordAntRed*", multiply = {["DamageData.Damage"] = 1.5}},
    {table = "CraftingRecipeTable", row = {"SpearTier3", "SwordAntRed"}, add = {CraftedItemCount = 1}},
}
```

| Key | Meaning |
| --- | --- |
| `table` | A `GlobalTableData` name or a table's object path |
| `row` | A row name, or a list of them. `*` matches any part of a name: `SwordAntRed*` is every row whose name starts with `SwordAntRed`. Rows of your own mod include the namespace |
| `set` | `{Field = value}`: replaces the values |
| `add`, `subtract`, `multiply`, `divide` | `{Field = number}`: changes numbers. Use whole results on integer fields. Dividing by 0 is an error |
| `append` | `{Field = list}`: adds `{handles = ...}` or `{unreal = "(...)"}` entries to a list |

A field inside a struct is written with dots: `["DamageData.Damage"]`. Array indices are not supported. Set the whole array instead. One patch can use several of `set`, `add`, `subtract`, `multiply`, `divide` and `append`. They apply in that order

A named row that does not exist yet makes the mod wait ("not ready") until it does. A row still missing when a world starts loading turns the mod off. `*` matches the rows the table has when the mod applies: the game's rows and those of mods before it in load order. A `*` that matches nothing is an error

The game reads many tables through composite tables, such as `Table_AllItems` and `AllAttacks`, which hold copies of the rows of smaller tables. A change to a smaller table, such as `CreatureAttacks`, also goes to every composite that includes it. A change to a row of a composite also goes to the smaller table the row comes from

## order

Some game menus list rows in the order of their table. An `order` entry moves one row next to another, for rows of the game or of mods

```lua
order = {
    {table = "KeyItemsTable", row = "BestiaryAphid", before = "BestiaryAntRedWorker"},
    {table = "KeyItemsTable", row = "BestiaryWaterBoatman", before = "BestiaryAphid"},
    {table = "CraftingRecipeTable", row = "BandageTier3TangWorkbench", before = "BandageTier3Workbench"},
}
```

| Key | Meaning |
| --- | --- |
| `table` | A `GlobalTableData` name or a table's object path |
| `row` | The row to move. Rows of your own mod include the namespace |
| `before`, `after` | The row it goes before or after. Use one of them |

In 0.2.9, use `PerksTable` for the Mutations screen. Supply both final row names and keep them in the same in-game category. For example, `{table = "PerksTable", row = "Master", before = "KillFists"}` places an exact-name mutation called `Master` before `KillFists`. This changes the display order and keeps the saved counter slots in place

The Data and crafting menus sort by `Tier` first and use table order only among rows of the same tier:

- The Data menu sorts the creature cards of a section by the card's `Tier`, lowest first. The sections themselves follow the table order of their first cards: the first entry above puts the Harmless section above Neutral
- The crafting menu sorts the recipes of a section by the `Tier` of the crafted item, highest first

For other Data-menu items, if both entries have `KeyItemDateYear` set, the game compares their `KeyItemDateYear`, `KeyItemDateMonth` and `KeyItemDateDay` before table order. Otherwise it compares tiers

A row with another tier needs a `Tier` patch to move further. By default, new rows of mods follow the game's rows of the same tier

The move also applies to the smaller table the row comes from and to the composites built on it. Entries apply in their order, after the mod's new rows and patches. With several mods, a later mod in load order moves rows after the earlier ones did

Item-table moves also apply to the Playgrounds item catalog, including items from different source tables. The catalog keeps its category filters and sorts by `PlacementData.SubcategoryOrderPriority` first, lowest first. Rows with the same priority follow the declared order. Favorites keep the player's own order

Backpack **Sort** uses the game's equipment-slot and stack groups and preserves slot order between different item rows. For the crafting screen, move the recipe in `CraftingRecipeTable`

## Values

| Form | Use |
| --- | --- |
| `5`, `0.25`, `true`, `"Name"` | Numbers, booleans, names and object paths (`"/Game/..."`), for soft and direct object fields such as `DisplayData.Icon` |
| `"Infinite"` | A choice field (an enum), by the name of its value: `DurationType = "Infinite"`. A wrong name fails with the list of names the field takes |
| `"Category.ActorPlacement.BuildingGrid.Equippables.Trinkets"` | A gameplay tag field, by the tag's name: `["PlacementData.UGCSubcategoryTag"] = "..."` |
| `{unreal = "..."}` | Anything else, in Unreal's text format: `{unreal = '(TagName="Recipe.Crafting.Tools.Ranged")'}`, `{unreal = "()"}` for an empty list, a class reference |
| `{handle = {table = "AllItemsTable", row = "Twig"}}` | A reference to a row |
| `{unreal = '(TagName="My.New.Tag")'}` | A gameplay tag the game does not have. It is written as it is: it matches itself and, in a tag list, its parent tags. The game's own tag list does not change |
| `{handles = {{table = ..., row = ...}, ...}}` | A list of row references. With `template = '(Attacks={handles},...)'` the list is placed inside a larger value |
| `{ingredients = {{item = "Twig", count = 4}}}` | Recipe requirements |
| `{struct = {Field = value}}`, `{array = {value, value}}` | Nested native structures and arrays ([Item fields](item-fields.md#structs-and-arrays)) |
| `{tag = "WeaponUpgrade.MintChop"}`, `{enum = "Item"}` | Gameplay tags and enum values inside a structure |
| `{text = "rush.name"}` | A text of the mod's language files, for fields such as `DisplayData.Name` |

The [game data export](game-data.md) shows every field in the format `{unreal = ...}` accepts. A value the game rejects fails before the row changes

Direct object references must resolve to an asset of the field's required class. A missing or wrong-type asset fails without clearing the previous reference. Use `"None"` to clear an object or soft reference

Numeric scalar fields accept the native signed and unsigned integer widths and 32-bit or 64-bit floating-point values. Nested vector and rotation components use ordinary numbers too, such as `["PlacementData.PlacementOriginOffset.X"] = 12.25`. Values must fit the field's range, and floating-point values must be finite

Quote a full-width integer when Lua cannot represent it as a signed integer, for example `"18446744073709551615"` for an unsigned 64-bit field. Use `set` for these values. Arithmetic outside Lua's exact signed-integer range is rejected instead of wrapping or rounding

An optional field, which the export shows in double brackets such as `((Angle=55.0))`, also takes its value in single brackets, `(Angle=135.0)`

## Rules between mods

| Situation | Result |
| --- | --- |
| Two mods change different fields of one row | Both apply |
| Two mods `set` the same field | The later mod in load order wins |
| A mod `set`s a list other mods `append`ed to before it | The `set` replaces the list |
| One mod writes a struct, another a field inside it | The later mod in load order wins for that part |
| Two mods add a row with the same `exactName` | The later mod sets its fields on the row |
| Several mods add, subtract, multiply or divide the same field | Applied in load order |
| Several mods `append` to the same list | All entries are added |

No mod is turned off because another one changes the same values: everything else of the earlier mod still applies. The UE4SS log names each case, for example `GameTweaks overrides MyMod: allattacks / swordantred / damagedata.damage`, and `cfstatus` lists them. To change which mod wins, change the load order in the mod manager. Applying again after the game reloads a table never multiplies twice

## loot

Drops of creatures, grass, containers and food come from a component in each actor's Blueprint. Loot rules change them

```lua
loot = {
    {source = "BP_Weevil_C", item = "WeevilNose", set = {chance = 1}},
    {source = "BP_Ant_*", item = "AntHead", multiply = {chance = 2}},
    {source = "BP_Gnat_C", item = "FuzzGnat", add = {count = 1}},
    {source = "BP_Snail_*", item = "SnailSlime", remove = true},
    {source = "BP_Ladybug_*", drop = {item = "MyMod_Ingot", count = 1, chance = 0.25}},
}
```

| Key | Meaning |
| --- | --- |
| `source` | Class name of the actor, for example `BP_Weevil_C`. `*` matches any part |
| `item` | Row name of a drop the class has at this point in load order, including one an earlier mod added |
| `set`, `add`, `subtract`, `multiply`, `divide` | `{chance = n}`, `{count = n}` or `{multiplier = n}` for that drop. `chance` is from 0 to 1 |
| `remove = true` | Sets the chance of that drop to 0 |
| `drop = {item, count = 1, chance = 1}` | Adds a new drop. The rule itself has no `item` key |

Rules always start from the original drops, so they never stack on repeated application. When two mods set the same drop value, or one removes what another sets, the later one in load order wins. Class names and their drops are in `loot.json` of the [game data export](game-data.md#loot)

## Text

Names, descriptions and other texts come from the mod's language files, `text/<language>.json`, one key per text. Text fields of the manifest take the key: `displayName`, `description`, `title`. A table field that holds a text takes `{text = "key"}`. The packer builds the game's text tables from the files and the mod manager registers them. No Unreal Engine is needed. Tutorial: [Text and translations](../examples/tutorial-localization.md)

## Order of work and errors

The framework applies a mod in this order: assets, imports, buildings, rows, items, recipes, models, patches. Loot rules apply after all mods

| Message | Meaning |
| --- | --- |
| `not ready: <table>.<row>` | A row or table the mod needs does not exist yet. In the main menu the mod waits, and the mods after it in load order wait too |
| `turned off, <table>.<row> is still missing when the world loads` | The row never appeared. Only this mod is off for the session. The mods after it apply |
| `row collision` | Two mods with the same namespace add a row of the same name. The mod is turned off |
| `invalid ...`, `... must be ...` | A mistake in the manifest. The mod is turned off |

`cfstatus` in the game console shows the state of each mod. See [Troubleshooting](../troubleshooting/troubleshooting.md)
<!-- {% endraw %} -->
