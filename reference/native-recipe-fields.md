---
permalink: /native-recipe-fields.html
title: Native recipe fields
parent: Reference
nav_order: 2.7
---
<!-- {% raw %} -->

# Native recipe fields

Use these assignments in a `recipes` entry's `fields`, in `rows.fields`, or in `patches.set` targeting `CraftingRecipeTable`. `result` selects a full item row name. `crafts` selects the short name of an item declared by this mod, so use one or the other

```lua
return {
    recipes = {
        {name = "SapRecipe", template = "BowWorkbench", result = "Sap", fields = {
            CraftedItemCount = 2,
            Requirements = {ingredients = {{item = "FiberRaw", count = 3}}},
        }},
    },
}
```

The `result` helper and the native `CraftedItem` handle name the same output. [Recipe helpers](manifest.md#recipes) provide shorter forms for ingredients and station requirements

Each example is one independent assignment inside `fields`. Copy only the fields you need. Examples use native table values and the text and variable definitions below. `"None"` clears an optional asset reference

The tables list native types so you can compare them with the [game data export](game-data.md). [Native values](native-values.md) explains their Lua forms, enum choices and array members

For examples containing `{text = "example.text"}` or `{text = "example.description"}`, add these keys to `text/enus.json`:

```json
{"example.text": "Example name", "example.description": "Example description"}
```

For `{variable = "example_counter"}`, add `{"example_counter": 0}` to `variables.json`

Setting a whole `struct` or `array` replaces that value. Omitted structure members take their native defaults. Use a dotted field path to change one member while keeping the rest of the copied template. To change an array member, supply the complete array

## Row fields

| Field | Native type | Meaning | Lua example |
| --- | --- | --- | --- |
| `MetaRecipe` | `FMetaRecipeIdentifier` | Category and variant references for native meta recipes | [Example](#example-metarecipe) |
| `Visibility` | `ERecipeVisibility` ([values](native-values.md#erecipevisibility)) | Native recipe-visibility mode | `{enum = "Visible"}` |
| `bWasCut` | `bool` | Marks the item as cut content | `false` |
| `bHideInCraftingMenu` | `bool` | Hides the recipe from the crafting screen | `true` |
| `bHideInTechTreeMenu` | `bool` | Hides the recipe from the tech-tree screen | `true` |
| `bQuestCritical` | `bool` | Marks the recipe as quest-critical | `false` |
| `bIsBrainpowerExclusive` | `bool` | Restricts the recipe to its brainpower path | `false` |
| `CategoryTag` | `FGameplayTag` | Tab and section tag in the crafting screen | `{tag = "Recipe.Crafting.Kiln"}` |
| `Requirements` | `TArray<FRecipeRequirements>` ([members](native-values.md#freciperequirements)) | Ingredients and other recipe requirements | [Example](#example-requirements) |
| `ReplaceRecipe` | `FDataTableRowHandle` | Recipe row superseded by this recipe | [Example](#example-replacerecipe) |
| `CraftedItem` | `FDataTableRowHandle` | Item row produced by crafting | `{handle = {table = "/Game/Blueprints/Items/Table_AllItems.Table_AllItems", row = "Bow"}}` |
| `CraftedItemCount` | `int32` | Number of items produced per craft | `1` |
| `ToolRequired` | `FDataTableRowHandle` | Item required as a crafting tool | `{unreal = "()"}` |
| `CraftingBuildingTag` | `FGameplayTag` | Station tag required by the recipe | `{tag = "CraftingBuilding.Kiln"}` |
| `bOverridesProductionTime` | `bool` | Uses the recipe's own production duration | `true` |
| `bAlwaysDropIngredientsOnDestroy` | `bool` | Always returns ingredients when the crafted object is destroyed | `true` |
| `ProductionTime` | `float` | Native production-time value | `4.0` |
| `RecipeMods` | `TArray<FRecipeMod>` ([members](native-values.md#frecipemod)) | Modifier-item and resulting-item pairs | [Example](#example-recipemods) |
| `bBurgleQuestCanCraft` | `bool` | Allows Ranger challenges to request this recipe | `true` |
| `BurgleQuestCraftRewardLevel` | `int32` | Reward level for those crafting challenges | `1` |
| `BurgleQuestMinCount` | `int32` | Minimum requested crafting count | `1` |
| `BurgleQuestMaxCount` | `int32` | Maximum requested crafting count | `1` |
| `BurgleQuestMaxCountProgress` | `float` | Progression scaling for the maximum requested count | `5.0` |

<a id="example-metarecipe"></a>

### Example: MetaRecipe

```lua
MetaRecipe = {
    struct = {
        Category = {handle = {table = "/Game/Blueprints/Items/Table_MetaItems.Table_MetaItems", row = "Bait"}},
        Variant = {handle = {table = "/Game/Blueprints/Items/Table_MetaItemsVariant.Table_MetaItemsVariant", row = "T1"}},
    },
},
```

<a id="example-requirements"></a>

### Example: Requirements

```lua
Requirements = {
    array = {
        {
            struct = {
                Type = {enum = "Item"},
                Item = {handle = {table = "/Game/Blueprints/Items/Table_AllItems.Table_AllItems", row = "Web"}},
                ItemCount = 1,
                bShowCount = true,
            },
        },
    },
},
```

<a id="example-replacerecipe"></a>

### Example: ReplaceRecipe

```lua
ReplaceRecipe = {
    handle = {
        table = "/Game/Blueprints/Items/Table_CraftingRecipes.Table_CraftingRecipes",
        row = "OmniToolMining_Tier1",
    },
},
```

<a id="example-recipemods"></a>

### Example: RecipeMods

```lua
RecipeMods = {
    array = {
        {
            struct = {
                ModItem = {handle = {table = "/Game/Blueprints/Items/Table_AllItems.Table_AllItems", row = "FoodChocolate"}},
                ResultItem = {handle = {table = "/Game/Blueprints/Items/Table_AllItems.Table_AllItems", row = "SmoothieAnt+"}},
            },
        },
        {
            struct = {
                ModItem = {handle = {table = "/Game/Blueprints/Items/Table_AllItems.Table_AllItems", row = "GumSteel"}},
                ResultItem = {handle = {table = "/Game/Blueprints/Items/Table_AllItems.Table_AllItems", row = "SmoothieAntSticky"}},
            },
        },
        {
            struct = {
                ModItem = {handle = {table = "/Game/Blueprints/Items/Table_AllItems.Table_AllItems", row = "PumpinSeed"}},
                ResultItem = {handle = {table = "/Game/Blueprints/Items/Table_AllItems.Table_AllItems", row = "SmoothieAntBeefy"}},
            },
        },
    },
},
```

## MetaRecipe members

The field path includes `MetaRecipe.`, for example:

```lua
["MetaRecipe.Category"] = {unreal = "()"},
```

| Field | Native type | Meaning | Lua example |
| --- | --- | --- | --- |
| `MetaRecipe.Category` | `FDataTableRowHandle` | Meta-recipe category row | `{unreal = "()"}` |
| `MetaRecipe.Variant` | `FDataTableRowHandle` | Meta-recipe variant row | [Example](#example-metarecipe-variant) |

<a id="example-metarecipe-variant"></a>

### Example: MetaRecipe.Variant

```lua
["MetaRecipe.Variant"] = {handle = {table = "/Game/Blueprints/Items/Table_MetaItemsVariant.Table_MetaItemsVariant", row = "T1"}},
```

<!-- {% endraw %} -->
