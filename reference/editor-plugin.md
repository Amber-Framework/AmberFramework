---
permalink: /editor-plugin.html
title: Editor plugin
parent: Reference
nav_order: 8
---
<!-- {% raw %} -->

# Editor plugin

The plugin `Plugins/AmberFramework` of your authoring project adds an **Amber Framework** menu to the main menu bar of Unreal Editor 5.7. It is written in Python and needs no compiling. The Python Editor Script plugin must be enabled in the project

It is installed by `Tools/setup_authoring_project.py` from `Editor/AmberFramework` in the framework folder ([Authoring setup](authoring.md))

## Menu

| Entry | What it does |
| --- | --- |
| Mod: &lt;id&gt; | Lists every mod in `ModSource` and `ModSource/Tutorials`. The one picked here is the mod the entries below work on |
| New Mod... | Asks for id, name, version, author, category, tags, description, dependencies, links, a template and a preview picture. Creates `ModSource/<id>` with `mod.json` and `content/main.lua`, and the folder `/Game/Mods/<id>` for assets |
| Mod Info... | Edits `mod.json` of a mod: name, version, author, category, tags, description, dependencies, [links](create-a-mod.md#links), preview picture. Fields this window does not show are kept |
| Browse Game Data... | Opens the complete field values for a row in the latest game data export |
| Add Item... | Creates an item from a game template, with an optional crafting recipe |
| Add Crafting Recipe... | Creates a recipe for an existing game or mod item |
| Add Crafting Section... | Adds a named group of recipes under a crafting tab |
| Add Building... | Creates a building class and a recipe for the build menu |
| Change Game Data... | Creates a patch for a field chosen from exported game data |
| Copy Game Data Row... | Creates a row from a game template with optional field overrides |
| Edit Loot... | Changes the count or chance of a drop, adds a drop or removes one |
| Edit Creature Spawns... | Replaces a creature, sets its spawn count or removes a spawn entry |
| Cook & Pack Mod | Saves changed assets, cooks `/Game/Mods/<id>` in the background, patches static meshes and packs the mod into `Build/Packages/<id>`. A message reports the result |
| Check in Game | Builds the selected mod, installs and enables it in the active profile, then starts Grounded 2 |
| Open Mod Folder | Opens `ModSource/<id>` in Explorer |
| Framework Documentation | Opens this site |
| Settings... | The framework folder, the `python.exe` used for the tools, the mod manager executable and the documentation URL |

A mod made with New Mod becomes the picked one

## Other content

**Copy Game Data Row** and **Change Game Data** also work with status effects, mutations and other exported tables. The field picker shows each field's current value. Use the [native item](native-item-fields.md), [recipe](native-recipe-fields.md) and [quest](native-quest-fields.md) references for field types and assignment examples

Use Unreal's asset editors for the content below, then **Cook & Pack Mod**:

| Content | Authoring route |
| --- | --- |
| Creature models and animation | Skeletal Mesh, Skeleton, Animation Blueprint and creature Blueprint editors, see [Custom creature rigs](../advanced/tutorial-creatures.md#own-skeleton-and-animations) |
| Rideable creatures | Creature, saddle and hatch-data assets, see [Custom mounts](../advanced/tutorial-mount.md) |
| Station interfaces | Widget Blueprint Designer and Graph, see [Authored station windows](../advanced/tutorial-station-window.md) |
| Particles | Niagara System editor, see [Particle effects](../examples/tutorial-vfx.md) |
| Audio | Sound Wave and Sound Cue editors, see [Sounds and music](../examples/tutorial-sounds.md) |

## Browse Game Data

After [exporting game data](game-data.md#export), choose **Browse Game Data...**, select a table and a row, and press **OK**. Use the search box in the row's Details panel to find a field. Press **OK** to browse another row or **Cancel** to close the browser

## Add Item

[Export game data](game-data.md#export) and choose **Amber Framework > Add Item...**. Pick an item with the behavior you want, then enter a unique row name and the name to display in the game. A blank description keeps the template's description

Import a static or skeletal mesh under `/Game/Mods/<id>` and select it in **Mesh**. **Icon** accepts a Texture2D in the same mod folder. Set the mesh's materials in Unreal. **Cook & Pack Mod** builds the item classes for the selected mesh

Enable **Add recipe** if the item should be craftable. The recipe template sets its station and crafting category. To put the recipe in another section, enter its **Category Tag**. Choose the ingredients and their counts, then set how many items one craft makes. **Known from the start** gives the recipe when a world loads

The form writes the item and recipe to `content/<row name>.lua` and adds the display text to `text/enus.json`. The selected model adds an item entry to `SourceArt/assets.json`, using `mesh` for a static mesh or `skeletal` for a skeletal mesh. See [Models](models.md#item-entry) for placement and animation

## Add Crafting Recipe

Pick a recipe template and an item to craft. For a mod item, enter its full row name in **Result row**, such as `MyMod_Cord`. Set the output count and add each ingredient. **Item row** accepts a full row name for an ingredient from a mod

The recipe takes its station, crafting category and production time from the template. You can override them in the form. See [recipe fields](manifest.md#recipes) for station and category tags. The editor writes the recipe to `content/`

## Add Crafting Section

Choose **Add Crafting Section...** and select the tab where the recipes belong. Enter a **Section ID**, such as `Cordage`, and the **Name** players will see. The editor shows the recipe category tag after saving

Use that tag in **Category Tag** in **Add Crafting Recipe...** or in the recipe on **Add Item...**. Choose a template that appears in the crafting menu. For Crude Rope, use `WovenFiberWorkbench`. The `WovenFiber` template has `bHideInCraftingMenu` enabled

Recipes with the same tag appear together under your heading. To translate the heading, use the section's key from `text/enus.json` in your other language files

## Add Building

Choose **Amber Framework > Add Building...** and pick a building template from the export. Give the new building a unique row name and a display name. Select an imported static or skeletal mesh in **Mesh**, or a Texture2D in **Icon**, under `/Game/Mods/<id>`

The recipe template sets the build menu category. A blank **Template** in the **Recipe** section uses the recipe with the building template's row name. Leave ingredients empty to keep that recipe's materials. **Known from the start** makes the recipe available without unlocking it

For a [custom crafting station](../examples/tutorial-own-station.md), enable **Custom crafting station** and choose the Workbench, Oven, Kiln, Cookery or Quern. In **Add Crafting Recipe...**, enter the building's row name in **Station**. For example, a building named `SapKiln` lists recipes with `SapKiln` as their station

**Cook & Pack Mod** builds the new class even when it inherits the original mesh. See [Building entry](models.md#building-entry) to set placement or change individual parts such as a door's leaf

## Change Game Data

[Export game data](game-data.md#export) from the mod manager. In the editor, pick your mod and choose **Amber Framework > Change Game Data...**

Choose a table, row and field from the latest completed export. The row picker shows the in-game name where available. The field picker shows the exported value. Enter your new value in [Unreal text form](manifest.md#patches) and choose a file name. The editor writes the patch as a new Lua file in the mod's `content` folder

## Copy Game Data Row

Pick a table and a template row, then enter the new row name. Add an **Overrides** entry for each field you want to change. The copy inherits every other value from the template

The mod id prefixes the new row name. Enable **Keep exact name** when another asset refers to the row by the name you entered. The form writes a [row declaration](manifest.md#rows) in `content/`

## Edit Loot

Choose **Amber Framework > Edit Loot...**, then pick an actor class and an action. For an existing drop, the item picker shows its original count and chance. If the same item appears several times, the rule applies to each entry for that item

To add a drop, choose a game item or enter the full row name of a mod item. Set the count and the chance as a percentage. Choose a file name for the new rule in `content/`. See [Loot rules](manifest.md#loot)

## Edit Creature Spawns

Pick a creature from the game data export and choose an action. **Custom creature** and **Custom replacement** accept a full row name or class path. Use a spawn count of zero to keep the entry and spawn no creatures

Enter the exact actor name in **Encounter** to target one spawner. Enable **Limit to area** to set a center and radius in centimeters. The form writes a [spawn rule](manifest.md#spawns) in `content/`

## Check in Game

In **Amber Framework > Settings**, set **Mod manager** to `Grounded2ModManager.exe` from the same release as the plugin. Pick the mod in the **Mod** submenu and choose **Check in Game**. A mod with only scripts or data goes straight to packing

## New Mod defaults

The form starts with Name "My Mod", Id "MyMod" and your last used author name. If you change the name and leave the id as "MyMod", the id is made from the name

Templates write a starting `content/main.lua` with commented examples:

| Template | Section |
| --- | --- |
| Empty | `items`, `buildings`, `patches`, `loot` |
| New item | `items` |
| New weapon | `items` with a model |
| New building | `buildings` |
| Change game data | `patches` |
| Loot changes | `loot` |

The new mod loads without errors before you edit anything

## Dependencies

Enter one dependency per line. Use `SteelGear>=1.0.0` for a minimum version or `SteelGear: >=1.0.0 <2.0.0` for a range. The mod manager adds Amber Framework automatically. See [Dependencies](create-a-mod.md#dependencies)

Put the type in brackets before the mod id, for example `[recommended] SteelGear: >=1.0.0 <2.0.0`

## Without the editor

`Cook & Pack` runs `python Tools/cook_project_mod.py <id>`, which can also be used from a console. It finds the static meshes of the mod by itself and gives each the PadSM2 patch
<!-- {% endraw %} -->
