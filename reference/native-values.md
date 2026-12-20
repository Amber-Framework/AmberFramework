---
permalink: /native-values.html
title: Native values
parent: Reference
nav_order: 2.9
---
<!-- {% raw %} -->

# Native values

The native [attack](native-attack-fields.md), [item](native-item-fields.md), [recipe](native-recipe-fields.md), [quest](native-quest-fields.md), [status-effect](native-effect-fields.md), [building](native-building-fields.md), [creature-row](native-creature-fields.md) and [mutation](native-mutation-fields.md) catalogs use these value forms

| Native type | Lua form |
| --- | --- |
| `bool` | `true` or `false`, including native bitfields |
| `int32`, `uint8`, `uint32` | An integer within the type's range |
| `float`, `double` | A finite number |
| `FName`, `FString` | A quoted string |
| An enum such as `EEquipmentSlot` | `{enum = "Head"}`, with a name from the enum lists below |
| `FLocString` | `{text = "example.text"}`, a key from `text/enus.json` |
| `FGlobalVariableReference` | `{variable = "example_counter"}`, defined in `variables.json` |
| `FGameplayTag` | `{tag = "WeaponUpgrade.MintChop"}` |
| `FGameplayTagContainer` | `{unreal = '(GameplayTags=((TagName="WeaponUpgrade.MintChop")))'}` |
| `FDataTableRowHandle` | `{handle = {table = "AllItemsTable", row = "Sap"}}` |
| `TSoftObjectPtr<T>`, `T*` | An object path such as `"/Game/Mods/MyMod/Textures/T_Icon.T_Icon"`, or `"None"` to clear |
| `TSoftClassPtr<T>`, `TSubclassOf<T>` | A class path ending in `_C` for Blueprints, or `"None"` to clear |
| `TArray<T>` | `{array = {value, value}}`, or `{array = {}}` to clear |
| A named structure | `{struct = {Member = value}}` |
| `TMap<K, V>` and other containers | `{unreal = "..."}` using the native exported text |

Use actor class paths for actor properties, mesh paths for mesh properties and texture or UI-material paths for icons. Declare the mod's assets in [assets](manifest.md#assets) so they are loaded and checked

A row handle names its table and row. Use a native name such as `AllItemsTable`, `CraftingRecipeTable` or `QuestsTable`, or the full table object path. Existing native names such as `SmoothieAnt+` are valid references. New mod names still use letters, numbers, `_` and `-`

## Array and nested structure members

The following tables describe the members inside arrays and nested structures. Place their member assignments inside the enclosing `{struct = {...}}`

## FGameplayTagChange

```lua
{struct = {From = {tag = "WeaponUpgrade.Mint"}, To = {tag = "WeaponUpgrade.MintStab"}}}
```

| Field | Native type | Meaning | Lua example |
| --- | --- | --- | --- |
| `From` | `FGameplayTag` | Original tag before conversion | `{tag = "WeaponUpgrade.Mint"}` |
| `To` | `FGameplayTag` | Replacement tag after conversion | `{tag = "WeaponUpgrade.MintStab"}` |


## FEquippedActorOption

```lua
{
    struct = {
        CharacterType = {tag = "Stats.Creatures.Aphid"},
        EquippedActor = "/Game/Blueprints/Items/PetEquipment/Equippable/Aphid/BP_Equippable_Aphid_Equipment_AntHelmet.BP_Equippable_Aphid_Equipment_AntHelmet_C",
    },
}
```

| Field | Native type | Meaning | Lua example |
| --- | --- | --- | --- |
| `CharacterType` | `FGameplayTag` | Character or creature tag selecting this equipped actor | `{tag = "Stats.Creatures.Aphid"}` |
| `EquippedActor` | `TSoftClassPtr<ASpawnedItem>` | Equipped actor class for that character or creature | [Example](#example-equippedactor) |

<a id="example-equippedactor"></a>

### Example: EquippedActor

```lua
EquippedActor = "/Game/Blueprints/Items/PetEquipment/Equippable/Aphid/BP_Equippable_Aphid_Equipment_AntHelmet.BP_Equippable_Aphid_Equipment_AntHelmet_C",
```

## FRecipeRequirements

```lua
{
    struct = {
        Type = {enum = "Item"},
        Item = {handle = {table = "/Game/Blueprints/Items/Table_AllItems.Table_AllItems", row = "Sap"}},
        ItemCount = 1,
        bShowCount = true,
    },
}
```

| Field | Native type | Meaning | Lua example |
| --- | --- | --- | --- |
| `Type` | `ERequirementType` ([values](native-values.md#erequirementtype)) | Native requirement kind | `{enum = "Item"}` |
| `Item` | `FDataTableRowHandle` | Required item row | `{handle = {table = "/Game/Blueprints/Items/Table_AllItems.Table_AllItems", row = "Sap"}}` |
| `ItemCount` | `int32` | Required quantity | `1` |
| `bShowCount` | `bool` | Shows the required quantity in the interface | `true` |


## FMorphTargetDatum

```lua
{struct = {MorphTargetName = "BackPack_Adjustment", Value = 0.0}}
```

| Field | Native type | Meaning | Lua example |
| --- | --- | --- | --- |
| `MorphTargetName` | `FName` | Name of the mesh morph target | `"BackPack_Adjustment"` |
| `Value` | `float` | Weight, assignment or comparison value for this entry | `0.0` |


## FAttackAmmoData

```lua
{
    struct = {
        AmmoItem = {handle = {table = "/Game/Blueprints/Items/Table_AllItems.Table_AllItems", row = "Arrow"}},
        Attack = {handle = {table = "/Game/Blueprints/Attacks/ItemAttacks.ItemAttacks", row = "BowArrow"}},
    },
}
```

| Field | Native type | Meaning | Lua example |
| --- | --- | --- | --- |
| `AmmoItem` | `FDataTableRowHandle` | Ammunition item row | `{handle = {table = "/Game/Blueprints/Items/Table_AllItems.Table_AllItems", row = "Arrow"}}` |
| `Attack` | `FDataTableRowHandle` | Attack row used with that ammunition | `{handle = {table = "/Game/Blueprints/Attacks/ItemAttacks.ItemAttacks", row = "BowArrow"}}` |


## FItemProcessingStateChange

```lua
{
    struct = {
        ProcessingType = {tag = "ItemProcessing.Drying"},
        ResultItem = {handle = {table = "/Game/Blueprints/Items/Table_AllItems.Table_AllItems", row = "Fabric"}},
        ResultItemCount = 1,
    },
}
```

| Field | Native type | Meaning | Lua example |
| --- | --- | --- | --- |
| `ProcessingType` | `FGameplayTag` | Tag selecting the processing operation | `{tag = "ItemProcessing.Drying"}` |
| `ResultItem` | `FDataTableRowHandle` | Item row produced by this operation | `{handle = {table = "/Game/Blueprints/Items/Table_AllItems.Table_AllItems", row = "Fabric"}}` |
| `ResultItemCount` | `int32` | Number of result items produced | `1` |


## FItemPowerConversion

```lua
{struct = {From = {tag = "Power.Liquid.Water.Dirty"}, To = {tag = "Power.Liquid.Water.Clean"}}}
```

| Field | Native type | Meaning | Lua example |
| --- | --- | --- | --- |
| `From` | `FGameplayTag` | Original tag before conversion | `{tag = "Power.Liquid.Water.Dirty"}` |
| `To` | `FGameplayTag` | Replacement tag after conversion | `{tag = "Power.Liquid.Water.Clean"}` |


## FRecipeMod

```lua
{
    struct = {
        ModItem = {handle = {table = "/Game/Blueprints/Items/Table_AllItems.Table_AllItems", row = "FoodChocolate"}},
        ResultItem = {handle = {table = "/Game/Blueprints/Items/Table_AllItems.Table_AllItems", row = "SmoothieAnt+"}},
    },
}
```

| Field | Native type | Meaning | Lua example |
| --- | --- | --- | --- |
| `ModItem` | `FDataTableRowHandle` | Item used as a recipe modifier | `{handle = {table = "/Game/Blueprints/Items/Table_AllItems.Table_AllItems", row = "FoodChocolate"}}` |
| `ResultItem` | `FDataTableRowHandle` | Item row produced by this operation | `{handle = {table = "/Game/Blueprints/Items/Table_AllItems.Table_AllItems", row = "SmoothieAnt+"}}` |


## FObjectiveData

```lua
{
    struct = {
        DisplayName = {text = "example.text"},
        VerboseName = {text = "example.text"},
        StartsHidden = true,
        DisplaysObjectiveMarker = false,
        AutoSaveOnComplete = false,
        CanUncomplete = false,
        RecipeOrItem = {unreal = "()"},
        ObjectiveType = {enum = "Standard"},
        MouseKeyboardControl = "None",
        GamepadControl = "None",
        HUDMarkerData = {
            struct = {
                Location = {struct = {X = 0.0, Y = 0.0, Z = 0.0}},
                ActorTagOverride = "None",
                MarkerType = {enum = "None"},
                ShowDistance = false,
            },
        },
        Zone = {unreal = "()"},
        GlobalVariableData = {
            struct = {
                TriggerStartGlobal = {variable = "example_counter"},
                TriggerStartGlobalComparisonOperator = {enum = "Equals"},
                TriggerStartGlobalValue = 0,
                TriggerCompleteGlobal = {variable = "example_counter"},
                TriggerCompleteGlobalComparisonOperator = {enum = "Equals"},
                TriggerCompleteGlobalValue = 0,
                OnStartGlobalVariable = {variable = "example_counter"},
                OnStartGlobalVariableValue = 0,
                OnCompleteGlobalVariable = {variable = "example_counter"},
                OnCompleteGlobalVariableValue = 0,
                TriggerStartConditional = {
                    struct = {
                        GlobalVariableConditionals = {
                            array = {
                                {
                                    struct = {GlobalVariable = {variable = "example_counter"}, ComparisonOperator = {enum = "Equals"}, Value = 1},
                                },
                            },
                        },
                        ConditionalLogic = {enum = "And"},
                    },
                },
                TriggerCompleteConditional = {
                    struct = {
                        GlobalVariableConditionals = {
                            array = {
                                {
                                    struct = {GlobalVariable = {variable = "example_counter"}, ComparisonOperator = {enum = "Equals"}, Value = 1},
                                },
                            },
                        },
                        ConditionalLogic = {enum = "And"},
                    },
                },
                OnStartGlobalVarOperations = {
                    struct = {
                        Operations = {
                            array = {{struct = {GlobalVariable = {variable = "example_counter"}, Operation = {enum = "Set"}, Value = 1}}},
                        },
                    },
                },
                OnCompleteGlobalVarOperations = {
                    struct = {
                        Operations = {
                            array = {{struct = {GlobalVariable = {variable = "example_counter"}, Operation = {enum = "Set"}, Value = 1}}},
                        },
                    },
                },
            },
        },
        CounterData = {
            struct = {
                CounterMax = 0,
                CounterVariableData = {variable = "example_counter"},
                bAutoCompleteOnCounterMax = true,
                bShowOnlyInVerbose = false,
            },
        },
        ObjectiveStartConversation = {
            struct = {
                ConversationReference = {unreal = "(ID=00000000000000000000000000000000,ConversationAsset=None)"},
                NodeId = 0,
            },
        },
        ObjectiveStartConversationPriority = {enum = "Medium"},
        ObjectiveStartConversationDelay = 0.0,
        ObjectiveCompleteConversation = {
            struct = {
                ConversationReference = {unreal = "(ID=00000000000000000000000000000000,ConversationAsset=None)"},
                NodeId = 0,
            },
        },
        ObjectiveCompleteConversationPriority = {enum = "Medium"},
        ObjectiveCompleteConversationDelay = 0.0,
        DisabledForPackageFlags = 0,
        AutoCompleteIfNoCreatures = false,
        AutoCompleteIfNoBuildings = false,
        AutoCompleteIfNoCrafting = false,
    },
}
```

| Field | Native type | Meaning | Lua example |
| --- | --- | --- | --- |
| `DisplayName` | `FLocString` | Name shown for the quest or objective | `{text = "example.text"}` |
| `VerboseName` | `FLocString` | Long-form objective text | `{text = "example.text"}` |
| `StartsHidden` | `bool` | Keeps the objective hidden until it starts | `true` |
| `DisplaysObjectiveMarker` | `bool` | Shows the objective's HUD marker | `false` |
| `AutoSaveOnComplete` | `bool` | Requests an autosave on completion | `false` |
| `CanUncomplete` | `bool` | Allows a completed objective to become incomplete | `false` |
| `RecipeOrItem` | `FDataTableRowHandle` | Recipe or item row used by this objective type | `{unreal = "()"}` |
| `ObjectiveType` | `EQuestObjectiveType` ([values](native-values.md#equestobjectivetype)) | Native objective kind | `{enum = "Standard"}` |
| `MouseKeyboardControl` | `FName` | Keyboard/mouse action named by the objective | `"None"` |
| `GamepadControl` | `FName` | Gamepad action named by the objective | `"None"` |
| `HUDMarkerData` | `FObjectiveHUDMarkerData` ([members](native-values.md#fobjectivehudmarkerdata)) | Location, actor tag and appearance of the objective marker | [Example](#example-hudmarkerdata) |
| `Zone` | `FDataTableRowHandle` | Zone row used by the objective | `{unreal = "()"}` |
| `GlobalVariableData` | `FQuestGlobalVariableData` ([members](native-values.md#fquestglobalvariabledata)) | Conditions and variable changes for starting and completing | [Example](#example-globalvariabledata) |
| `CounterData` | `FObjectiveCounterData` ([members](native-values.md#fobjectivecounterdata)) | Variable-backed objective counter | [Example](#example-counterdata) |
| `ObjectiveStartConversation` | `FQuestConversationData` ([members](native-values.md#fquestconversationdata)) | Conversation played when the objective starts | [Example](#example-objectivestartconversation) |
| `ObjectiveStartConversationPriority` | `EConversationPlayPriority` ([values](native-values.md#econversationplaypriority)) | Priority of the objective-start conversation | `{enum = "Medium"}` |
| `ObjectiveStartConversationDelay` | `float` | Delay before the objective-start conversation | `0.0` |
| `ObjectiveCompleteConversation` | `FQuestConversationData` ([members](native-values.md#fquestconversationdata)) | Conversation played when the objective completes | [Example](#example-objectivecompleteconversation) |
| `ObjectiveCompleteConversationPriority` | `EConversationPlayPriority` ([values](native-values.md#econversationplaypriority)) | Priority of the objective-completion conversation | `{enum = "Medium"}` |
| `ObjectiveCompleteConversationDelay` | `float` | Delay before the objective-completion conversation | `0.0` |
| `DisabledForPackageFlags` | `uint32` | Native package-exclusion bitmask | `0` |
| `AutoCompleteIfNoCreatures` | `bool` | Allows completion when no required creatures remain | `false` |
| `AutoCompleteIfNoBuildings` | `bool` | Allows completion when no required buildings remain | `false` |
| `AutoCompleteIfNoCrafting` | `bool` | Allows completion when no required crafting remains | `false` |

<a id="example-hudmarkerdata"></a>

### Example: HUDMarkerData

```lua
HUDMarkerData = {
    struct = {
        Location = {struct = {X = 0.0, Y = 0.0, Z = 0.0}},
        ActorTagOverride = "None",
        MarkerType = {enum = "None"},
        ShowDistance = false,
    },
},
```

<a id="example-globalvariabledata"></a>

### Example: GlobalVariableData

```lua
GlobalVariableData = {
    struct = {
        TriggerStartGlobal = {variable = "example_counter"},
        TriggerStartGlobalComparisonOperator = {enum = "Equals"},
        TriggerStartGlobalValue = 0,
        TriggerCompleteGlobal = {variable = "example_counter"},
        TriggerCompleteGlobalComparisonOperator = {enum = "Equals"},
        TriggerCompleteGlobalValue = 0,
        OnStartGlobalVariable = {variable = "example_counter"},
        OnStartGlobalVariableValue = 0,
        OnCompleteGlobalVariable = {variable = "example_counter"},
        OnCompleteGlobalVariableValue = 0,
        TriggerStartConditional = {
            struct = {
                GlobalVariableConditionals = {
                    array = {
                        {
                            struct = {GlobalVariable = {variable = "example_counter"}, ComparisonOperator = {enum = "Equals"}, Value = 1},
                        },
                    },
                },
                ConditionalLogic = {enum = "And"},
            },
        },
        TriggerCompleteConditional = {
            struct = {
                GlobalVariableConditionals = {
                    array = {
                        {
                            struct = {GlobalVariable = {variable = "example_counter"}, ComparisonOperator = {enum = "Equals"}, Value = 1},
                        },
                    },
                },
                ConditionalLogic = {enum = "And"},
            },
        },
        OnStartGlobalVarOperations = {
            struct = {
                Operations = {
                    array = {{struct = {GlobalVariable = {variable = "example_counter"}, Operation = {enum = "Set"}, Value = 1}}},
                },
            },
        },
        OnCompleteGlobalVarOperations = {
            struct = {
                Operations = {
                    array = {{struct = {GlobalVariable = {variable = "example_counter"}, Operation = {enum = "Set"}, Value = 1}}},
                },
            },
        },
    },
},
```

<a id="example-counterdata"></a>

### Example: CounterData

```lua
CounterData = {
    struct = {
        CounterMax = 0,
        CounterVariableData = {variable = "example_counter"},
        bAutoCompleteOnCounterMax = true,
        bShowOnlyInVerbose = false,
    },
},
```

<a id="example-objectivestartconversation"></a>

### Example: ObjectiveStartConversation

```lua
ObjectiveStartConversation = {
    struct = {
        ConversationReference = {unreal = "(ID=00000000000000000000000000000000,ConversationAsset=None)"},
        NodeId = 0,
    },
},
```

<a id="example-objectivecompleteconversation"></a>

### Example: ObjectiveCompleteConversation

```lua
ObjectiveCompleteConversation = {
    struct = {
        ConversationReference = {unreal = "(ID=00000000000000000000000000000000,ConversationAsset=None)"},
        NodeId = 0,
    },
},
```

## FGlobalVariableReferenceConditional

```lua
{
    struct = {GlobalVariable = {variable = "example_counter"}, ComparisonOperator = {enum = "Equals"}, Value = 1},
}
```

| Field | Native type | Meaning | Lua example |
| --- | --- | --- | --- |
| `GlobalVariable` | `FGlobalVariableReference` | World variable read or changed by this entry | `{variable = "example_counter"}` |
| `ComparisonOperator` | `EComparisonOperator` ([values](native-values.md#ecomparisonoperator)) | Comparison applied to the variable | `{enum = "Equals"}` |
| `Value` | `int32` | Weight, assignment or comparison value for this entry | `1` |


## FGlobalVariableOperation

```lua
{struct = {GlobalVariable = {variable = "example_counter"}, Operation = {enum = "Set"}, Value = 1}}
```

| Field | Native type | Meaning | Lua example |
| --- | --- | --- | --- |
| `GlobalVariable` | `FGlobalVariableReference` | World variable read or changed by this entry | `{variable = "example_counter"}` |
| `Operation` | `EGlobalVarOperation` ([values](native-values.md#eglobalvaroperation)) | Native operation applied to the variable | `{enum = "Set"}` |
| `Value` | `int32` | Weight, assignment or comparison value for this entry | `1` |


## FObjectiveHUDMarkerData

```lua
{
    struct = {
        Location = {struct = {X = 0.0, Y = 0.0, Z = 0.0}},
        ActorTagOverride = "None",
        MarkerType = {enum = "ObjectiveItem"},
        ShowDistance = true,
    },
}
```

| Field | Native type | Meaning | Lua example |
| --- | --- | --- | --- |
| `Location` | `FVector` | World position of the objective marker | `{struct = {X = 0.0, Y = 0.0, Z = 0.0}}` |
| `ActorTagOverride` | `FName` | Actor tag used to locate the marker target | `"None"` |
| `MarkerType` | `EHUDMarkerType` ([values](native-values.md#ehudmarkertype)) | Kind of HUD marker used for the item | `{enum = "ObjectiveItem"}` |
| `ShowDistance` | `bool` | Displays distance to the objective marker | `true` |


## FQuestGlobalVariableData

```lua
{
    struct = {
        TriggerStartGlobal = {variable = "example_counter"},
        TriggerStartGlobalComparisonOperator = {enum = "Equals"},
        TriggerStartGlobalValue = 1,
        TriggerCompleteGlobal = {variable = "example_counter"},
        TriggerCompleteGlobalComparisonOperator = {enum = "Equals"},
        TriggerCompleteGlobalValue = 1,
        OnStartGlobalVariable = {variable = "example_counter"},
        OnStartGlobalVariableValue = 0,
        OnCompleteGlobalVariable = {variable = "example_counter"},
        OnCompleteGlobalVariableValue = 0,
        TriggerStartConditional = {
            struct = {
                GlobalVariableConditionals = {
                    array = {
                        {
                            struct = {GlobalVariable = {variable = "example_counter"}, ComparisonOperator = {enum = "Equals"}, Value = 1},
                        },
                    },
                },
                ConditionalLogic = {enum = "And"},
            },
        },
        TriggerCompleteConditional = {
            struct = {
                GlobalVariableConditionals = {
                    array = {
                        {
                            struct = {GlobalVariable = {variable = "example_counter"}, ComparisonOperator = {enum = "Equals"}, Value = 1},
                        },
                    },
                },
                ConditionalLogic = {enum = "And"},
            },
        },
        OnStartGlobalVarOperations = {
            struct = {
                Operations = {
                    array = {{struct = {GlobalVariable = {variable = "example_counter"}, Operation = {enum = "Set"}, Value = 1}}},
                },
            },
        },
        OnCompleteGlobalVarOperations = {
            struct = {
                Operations = {
                    array = {{struct = {GlobalVariable = {variable = "example_counter"}, Operation = {enum = "Set"}, Value = 1}}},
                },
            },
        },
    },
}
```

| Field | Native type | Meaning | Lua example |
| --- | --- | --- | --- |
| `TriggerStartGlobal` | `FGlobalVariableReference` | Global variable tested by the single-variable start condition | `{variable = "example_counter"}` |
| `TriggerStartGlobalComparisonOperator` | `EComparisonOperator` ([values](native-values.md#ecomparisonoperator)) | Comparison used by that start condition | `{enum = "Equals"}` |
| `TriggerStartGlobalValue` | `int32` | Value compared by that start condition | `1` |
| `TriggerCompleteGlobal` | `FGlobalVariableReference` | Global variable tested by the single-variable completion condition | `{variable = "example_counter"}` |
| `TriggerCompleteGlobalComparisonOperator` | `EComparisonOperator` ([values](native-values.md#ecomparisonoperator)) | Comparison used by that completion condition | `{enum = "Equals"}` |
| `TriggerCompleteGlobalValue` | `int32` | Value compared by that completion condition | `1` |
| `OnStartGlobalVariable` | `FGlobalVariableReference` | Global variable assigned when starting | `{variable = "example_counter"}` |
| `OnStartGlobalVariableValue` | `int32` | Value assigned to that start variable | `0` |
| `OnCompleteGlobalVariable` | `FGlobalVariableReference` | Global variable assigned when completing | `{variable = "example_counter"}` |
| `OnCompleteGlobalVariableValue` | `int32` | Value assigned to that completion variable | `0` |
| `TriggerStartConditional` | `FGlobalVariableReferenceConditionalGroup` ([members](native-values.md#fglobalvariablereferenceconditionalgroup)) | Group of conditions required to start | [Example](#example-triggerstartconditional) |
| `TriggerCompleteConditional` | `FGlobalVariableReferenceConditionalGroup` ([members](native-values.md#fglobalvariablereferenceconditionalgroup)) | Group of conditions required to complete | [Example](#example-triggercompleteconditional) |
| `OnStartGlobalVarOperations` | `FGlobalVariableOperationGroup` ([members](native-values.md#fglobalvariableoperationgroup)) | Variable operations run when starting | [Example](#example-onstartglobalvaroperations) |
| `OnCompleteGlobalVarOperations` | `FGlobalVariableOperationGroup` ([members](native-values.md#fglobalvariableoperationgroup)) | Variable operations run when completing | [Example](#example-oncompleteglobalvaroperations) |

<a id="example-triggerstartconditional"></a>

### Example: TriggerStartConditional

```lua
TriggerStartConditional = {
    struct = {
        GlobalVariableConditionals = {
            array = {
                {
                    struct = {GlobalVariable = {variable = "example_counter"}, ComparisonOperator = {enum = "Equals"}, Value = 1},
                },
            },
        },
        ConditionalLogic = {enum = "And"},
    },
},
```

<a id="example-triggercompleteconditional"></a>

### Example: TriggerCompleteConditional

```lua
TriggerCompleteConditional = {
    struct = {
        GlobalVariableConditionals = {
            array = {
                {
                    struct = {GlobalVariable = {variable = "example_counter"}, ComparisonOperator = {enum = "Equals"}, Value = 1},
                },
            },
        },
        ConditionalLogic = {enum = "And"},
    },
},
```

<a id="example-onstartglobalvaroperations"></a>

### Example: OnStartGlobalVarOperations

```lua
OnStartGlobalVarOperations = {
    struct = {
        Operations = {
            array = {{struct = {GlobalVariable = {variable = "example_counter"}, Operation = {enum = "Set"}, Value = 1}}},
        },
    },
},
```

<a id="example-oncompleteglobalvaroperations"></a>

### Example: OnCompleteGlobalVarOperations

```lua
OnCompleteGlobalVarOperations = {
    struct = {
        Operations = {
            array = {{struct = {GlobalVariable = {variable = "example_counter"}, Operation = {enum = "Set"}, Value = 1}}},
        },
    },
},
```

## FObjectiveCounterData

```lua
{
    struct = {
        CounterMax = 0,
        CounterVariableData = {variable = "example_counter"},
        bAutoCompleteOnCounterMax = true,
        bShowOnlyInVerbose = false,
    },
}
```

| Field | Native type | Meaning | Lua example |
| --- | --- | --- | --- |
| `CounterMax` | `int32` | Target value of the objective counter | `0` |
| `CounterVariableData` | `FGlobalVariableReference` | World variable storing the objective count | `{variable = "example_counter"}` |
| `bAutoCompleteOnCounterMax` | `bool` | Completes the objective when its counter reaches the target | `true` |
| `bShowOnlyInVerbose` | `bool` | Shows the counter only in verbose objective details | `false` |


## FQuestConversationData

```lua
{
    struct = {
        ConversationReference = {unreal = "(ID=260BD12DCF6A43AC8B70BE475D8CE12D,ConversationAsset=None)"},
        NodeId = 0,
    },
}
```

| Field | Native type | Meaning | Lua example |
| --- | --- | --- | --- |
| `ConversationReference` | `FConversationReference` | Conversation identifier and optional asset reference | `{unreal = "(ID=260BD12DCF6A43AC8B70BE475D8CE12D,ConversationAsset=None)"}` |
| `NodeId` | `int32` | Starting node in the conversation | `0` |


## FGlobalVariableReferenceConditionalGroup

```lua
{
    struct = {
        GlobalVariableConditionals = {
            array = {
                {
                    struct = {GlobalVariable = {variable = "example_counter"}, ComparisonOperator = {enum = "Equals"}, Value = 1},
                },
            },
        },
        ConditionalLogic = {enum = "And"},
    },
}
```

| Field | Native type | Meaning | Lua example |
| --- | --- | --- | --- |
| `GlobalVariableConditionals` | `TArray<FGlobalVariableReferenceConditional>` ([members](native-values.md#fglobalvariablereferenceconditional)) | Variable comparisons in this condition group | [Example](#example-globalvariableconditionals) |
| `ConditionalLogic` | `ELogicalOperator` ([values](native-values.md#elogicaloperator)) | Logical operator joining the comparisons | `{enum = "And"}` |

<a id="example-globalvariableconditionals"></a>

### Example: GlobalVariableConditionals

```lua
GlobalVariableConditionals = {
    array = {
        {
            struct = {GlobalVariable = {variable = "example_counter"}, ComparisonOperator = {enum = "Equals"}, Value = 1},
        },
    },
},
```

## FGlobalVariableOperationGroup

```lua
{
    struct = {
        Operations = {
            array = {{struct = {GlobalVariable = {variable = "example_counter"}, Operation = {enum = "Set"}, Value = 1}}},
        },
    },
}
```

| Field | Native type | Meaning | Lua example |
| --- | --- | --- | --- |
| `Operations` | `TArray<FGlobalVariableOperation>` ([members](native-values.md#fglobalvariableoperation)) | Variable operations in execution order | [Example](#example-operations) |

<a id="example-operations"></a>

### Example: Operations

```lua
Operations = {
    array = {{struct = {GlobalVariable = {variable = "example_counter"}, Operation = {enum = "Set"}, Value = 1}}},
},
```

## FBuildingPivotUpdate

```lua
{
    struct = {
        BuildingVersion = 2,
        BuildingClass = "None",
        PivotChange = {
            struct = {
                Rotation = {struct = {X = 0.0, Y = 0.0, Z = 0.0, W = 1.0}},
                Translation = {struct = {X = 0.0, Y = -10.000019, Z = -53.87127}},
                Scale3D = {struct = {X = 1.0, Y = 1.0, Z = 1.0}},
            },
        },
    },
}
```

| Field | Native type | Meaning | Lua example |
| --- | --- | --- | --- |
| `BuildingVersion` | `int32` | Saved building version associated with this pivot change | `2` |
| `BuildingClass` | `TSoftClassPtr<ABuilding>` | Building class associated with this pivot change | `"None"` |
| `PivotChange` | `FTransform` ([members](native-values.md#ftransform)) | Transform applied by this pivot update | [Example](#example-pivotchange) |

<a id="example-pivotchange"></a>

### Example: PivotChange

```lua
PivotChange = {
    struct = {
        Rotation = {struct = {X = 0.0, Y = 0.0, Z = 0.0, W = 1.0}},
        Translation = {struct = {X = 0.0, Y = -10.000019, Z = -53.87127}},
        Scale3D = {struct = {X = 1.0, Y = 1.0, Z = 1.0}},
    },
},
```

## FPerkTier

```lua
{
    struct = {
        Condition = {
            struct = {
                LocalizedConditionName = {text = "example.text"},
                LocalizedConditionDescription = {text = "example.description"},
                Value = 40,
            },
        },
        Reward = {
            struct = {
                StatusEffects = {
                    array = {
                        {
                            handle = {table = "/Game/Blueprints/Attacks/Table_StatusEffects.Table_StatusEffects", row = "PerkBowTier1"},
                        },
                    },
                },
                Recipes = {array = {}},
            },
        },
    },
}
```

| Field | Native type | Meaning | Lua example |
| --- | --- | --- | --- |
| `Condition` | `FPerkCondition` ([members](native-values.md#fperkcondition)) | Counter threshold and localized text for this tier | [Example](#example-condition) |
| `Reward` | `FPerkReward` ([members](native-values.md#fperkreward)) | Status effects and recipes granted by this tier | [Example](#example-reward) |

<a id="example-condition"></a>

### Example: Condition

```lua
Condition = {
    struct = {
        LocalizedConditionName = {text = "example.text"},
        LocalizedConditionDescription = {text = "example.description"},
        Value = 40,
    },
},
```

<a id="example-reward"></a>

### Example: Reward

```lua
Reward = {
    struct = {
        StatusEffects = {
            array = {
                {
                    handle = {table = "/Game/Blueprints/Attacks/Table_StatusEffects.Table_StatusEffects", row = "PerkBowTier1"},
                },
            },
        },
        Recipes = {array = {}},
    },
},
```

## FTransform

```lua
{
    struct = {
        Rotation = {struct = {X = 0.0, Y = 0.0, Z = -1.0, W = 0.0}},
        Translation = {struct = {X = 0.0, Y = 0.0, Z = 0.0}},
        Scale3D = {struct = {X = 1.0, Y = 1.0, Z = 1.0}},
    },
}
```

| Field | Native type | Meaning | Lua example |
| --- | --- | --- | --- |
| `Rotation` | `FQuat` ([members](native-values.md#fquat)) | Rotation expressed as a unit quaternion | `{struct = {X = 0.0, Y = 0.0, Z = -1.0, W = 0.0}}` |
| `Translation` | `FVector` | Position offset along X, Y and Z | `{struct = {X = 0.0, Y = 0.0, Z = 0.0}}` |
| `Scale3D` | `FVector` | Scale along X, Y and Z | `{struct = {X = 1.0, Y = 1.0, Z = 1.0}}` |


## FPerkCondition

```lua
{
    struct = {
        LocalizedConditionName = {text = "example.text"},
        LocalizedConditionDescription = {text = "example.description"},
        Value = 1,
    },
}
```

| Field | Native type | Meaning | Lua example |
| --- | --- | --- | --- |
| `LocalizedConditionName` | `FLocString` | Localized name of the tier's requirement | `{text = "example.text"}` |
| `LocalizedConditionDescription` | `FLocString` | Localized description of the tier's requirement | `{text = "example.description"}` |
| `Value` | `int32` | Counter value required to unlock this tier | `1` |


## FPerkReward

```lua
{
    struct = {
        StatusEffects = {
            array = {
                {
                    handle = {table = "/Game/Blueprints/Attacks/Table_StatusEffects.Table_StatusEffects", row = "PerkBowTier1"},
                },
            },
        },
        Recipes = {array = {{handle = {table = "CraftingRecipeTable", row = "BowWorkbench"}}}},
    },
}
```

| Field | Native type | Meaning | Lua example |
| --- | --- | --- | --- |
| `StatusEffects` | `TArray<FDataTableRowHandle>` | Status-effect rows granted by the tier | [Example](#example-statuseffects) |
| `Recipes` | `TArray<FDataTableRowHandle>` | Crafting recipe rows granted by the tier | `{array = {{handle = {table = "CraftingRecipeTable", row = "BowWorkbench"}}}}` |

<a id="example-statuseffects"></a>

### Example: StatusEffects

```lua
StatusEffects = {
    array = {
        {
            handle = {table = "/Game/Blueprints/Attacks/Table_StatusEffects.Table_StatusEffects", row = "PerkBowTier1"},
        },
    },
},
```

## FQuat

```lua
{struct = {X = 0.0, Y = 0.0, Z = 0.0, W = 1.0}}
```

| Field | Native type | Meaning | Lua example |
| --- | --- | --- | --- |
| `X` | `double` | X term of the rotation quaternion | `0.0` |
| `Y` | `double` | Y term of the rotation quaternion | `0.0` |
| `Z` | `double` | Z term of the rotation quaternion | `0.0` |
| `W` | `double` | Scalar term of the quaternion, 1 for the identity rotation | `1.0` |


## Enum choices

Use the value name without its native type prefix. These are the declared values, excluding internal maximum markers

## EBuildingBuoyantPlacementMode

`None`, `Surface`, `Any`

## EBuildingGroundEmbedMode

`None`, `Permitted`, `Encouraged`

## EBuildingSlotType

`None`, `Cell`, `Floor`, `Wall`

## EBuildingTerrainConformMode

`AlwaysLevel`, `MatchTerrain`

## EChatterConsumableType

`None`, `GenericFood`, `GenericWater`, `DirtyWater`, `Juice`, `CookedMeat`, `SpoiledMeat`, `Mushroom`, `Smoothie`, `RawMeat`, `DriedMeat`, `Ice`, `Candy`

## EComparisonOperator

`Equals`, `NotEqual`, `GreaterThan`, `LessThan`, `GreaterThanOrEquals`, `LessThanOrEquals`

## EConversationPlayPriority

`Cinematic`, `High`, `Medium`, `Low`, `VeryLow`

## EEquipmentSlot

`None`, `MainHand`, `OffHand`, `Head`, `Chest`, `Arms`, `Legs`, `Glider`, `BodySkin`, `HeadSkin`

## EGardenModifierType

`None`, `Duration`, `RareSpawnChance`

## EGlidingStyle

`None`, `FallingSlowly`, `Gliding`

## EGlobalVarOperation

`Set`, `Add`, `Substract`

## EHUDMarkerType

`None`, `InProgressBuilding`, `RestingSpot`, `MarkerBuilding`, `MissionObjective`, `StarterLocation`, `Player`, `DroppedBackpack`, `DroppedItem`, `RadarLocation`, `Storage`, `ObjectiveItem`, `TheftInProgress`, `TempModelItem`, `NeedsRepairBuilding`, `Tutorial`, `TechChip`, `UnderAttack`, `Fragile`, `ActivePet`, `PlayerWaypoint`, `BuildingPowerSource`, `BuildingPowerReceiver`, `BaseUnderAttack`, `ResourceWaypoint`, `SuperTechChip`, `PartyNonPlayer`, `TalkToMe`, `DefensePoint`, `WaveSpawn`, `ThrownItem`, `Builder`, `CollectUpgrade`, `CollectColor`, `UGCMarker`, `BurgleQuestFlag`, `UGCEditModeTeleport`, `MountDroppedBackpack`, `MarkedHaulable`, `SurveyResourceCluster`, `AquaticDisc`

## EInteractAnimType

`None`, `Use`, `Pickup`, `Eat`, `Drink`, `Sleep`, `Charge`, `Steal`, `Custom`, `Scoop`, `Deposit`, `Revive`, `Craft`, `DrinkItem`, `DrinkItemProp`, `Throw`, `Scan`, `DepositTechChip`, `DepositSuperTechChip`, `ScanUnderwater`, `InsertDisc`, `RaiseFlag`, `AcquireScaB`

## EItemType

`General`, `PersonalKeyItem`, `PartyKeyItem`

## ELogicalOperator

`And`, `Or`

## EMountQuickSlotType

`None`, `ANY_ANT`, `ANY_SPIDER`, `ANY_LADYBUG`, `ANY_TOEBITER`

## EPerkTarget

`ControlledCharacter`, `Teen`, `Buggy`, `TeenAndBuggy`

## EPlacementDataMonthUnlock

`None`, `January`, `February`, `March`, `April`, `May`, `June`, `July`, `August`, `September`, `October`, `November`, `December`

## EQuestObjectiveType

`Standard`, `Recipe`, `Item`, `WaterDropTutorial`

## ERandomEffectType

`None`, `Tier1`, `Tier2`, `Tier3`

## ERecipeVisibility

`Visible`, `Hidden`, `RecipeRequired`, `TimedExclusive`, `Granted`, `FounderPackExclusive`

## ERequirementType

`Item`, `Science`

## ESocketName

`None`, `RightHand`, `LeftHand`, `Grass`, `Log`, `ShoulderFar`, `Stack`, `HaulingFallback`, `Egg`

## ESpoilState

`None`, `Unspoiled`, `Spoiled`

## EStatusEffectApplyType

`None`, `OverTime`, `Instant`

## EStatusEffectAttackChargeType

`Default`, `Charged`, `Uncharged`

## EStatusEffectDurationType

`Duration`, `Infinite`, `Instant`, `DayNight`

## EStatusEffectType

`None`, `MoveSpeed`, `CrouchMoveSpeed`, `Immunity`, `MinHealthPercent`, `MaxHealth`, `MaxStamina`, `MaxStun`, `StunImmunity`, `StaminaSprint`, `StaminaDodge`, `StaminaAttack`, `SwimSpeed`, `MaxHauling`, `FallDamage`, `WaterBreathing`, `TeamChange`, `HungerRate`, `ThirstRate`, `StaminaRegenRate`, `DisableMovement`, `SpawnActor`, `WaterBreathingRate`, `AttackDamage`, `Health`, `HealthPercentage`, `Stamina`, `Food`, `Water`, `DamageReduction`, `DamageReductionMultiplier`, `CriticalHitChance`, `ReviveTime`, `ApplyAttackEffect`, `AllowAirbornStaminaRegen`, `PerfectBlockTime`, `ApplyBlockEffect`, `ReflectDamage`, `LifeSteal`, `Invisibility`, `Stun`, `TriggerExtraAttack`, `TriggerExtraAttackOnDodgeBegin`, `EquipmentDurability`, `StaminaCapMultiplier`, `DirtyWater`, `GliderDurabilityDrainMultiplier`, `AttackSpeed`, `Sizzle`, `StaminaDelay`, `SizzleRateMultiplier`, `ApplyBlockEffectSelf`, `TokenCooldownTime`, `AbilityCooldownMultiplier`, `ApplyCritEffect`, `ApplyCritEffectSelf`, `ThreatMultiplier`, `HealingReceived`, `AttackChargeTimeMultiplier`, `ExhaustionTimeMultiplier`, `SummonStatusEffect`, `ApplyKillEffect`, `CriticalDamage`, `StunDamage`, `WeakpointDamage`, `Luck`, `FreeAmmoChance`, `StealChance`, `Mountable`, `AdditionalInventorySlots`, `PetRestriction`, `ForwardMoveSpeed`, `Recruit`, `RecruiteeStart`, `RecruiteeEnd`, `Recruited`, `Chill`, `ChillRateMultiplier`, `Saddleable`, `ApplyDodgeEffectSelf`, `ApplyDashStrikeEffectSelf`, `ApplyOnDamagedEffectSelf`, `ApplyOnDeathEffectSelf`, `ApplyLootCorpseEffectSelf`, `Fear`, `PerfectChargedTime`, `BlockStaminaCostMultiplier`, `ApplyCritEffectBuggy`, `ApplyEffectBuggy`, `FrozenShatterDamage`, `FrozenShatterDamageReduction`, `ProximityTriggerSelf`, `ProximityTrigger`, `Venom`, `VenomRateMultiplier`, `Corrosion`, `CorrosionRateMultiplier`, `JumpZVelocityMultiplier`, `PerceptionRangeMultiplier`, `ExtraTargetTokens`, `ApplyEffectOnBreakingBlock`, `PerformAttack`, `SpawnActorsAttachedToPlayers`, `Ghost`, `MinimumFallDamageVelocity`, `StaminaPercentage`, `NoStaggerHitReaction`, `PoisonGas`, `PoisonGasRateMultiplier`, `AdditionalBuggyInventorySlots`, `AdditionalReviveHealthPercentage`, `HatchingTimeMultiplier`, `AdditionalHotpouchPages`, `AttackTier`, `MaxHealthMultiplier`, `SetGravityScale`, `ByDamageTypeDamageMultiplier`, `BlockDamageMultiplier`, `ImmunityToForceDismountOnBlockedHit`, `ImmunityToStunOnBlockedHit`, `RecruitsAdditionalStatusEffect`, `RecruitsAdditionalNumber`, `DisableSwimming`, `ApplyStatusEffectSelf`, `ApplyStatusEffectMount`, `DisableAttack`, `DisableBlock`, `DisableThrow`, `TriggerExtraAttackOnHit`, `StaminaDodgeSwimming`, `WaterBreathingRestore`, `PassiveAttackPatterns`, `ApplyInCombatEffectSelf`, `TriggerExtraAttackPercentageDamage`, `OffsetStatusEffectDuration`, `AdditionalAmmoCharges`, `AttackRangeMultiplier`, `JumpZVelocityWater`, `JumpZVelocityGround`, `ApplySelfReviveEffect`, `AutoPickUpModeMoveSpeed`, `GroundFriction`, `BrakingDeceleration`, `PerfectDodgeTime`, `ApplyPerfectDodgeEffectSelf`

## EThrowAttackType

`None`, `Impact`, `Time`

<!-- {% endraw %} -->
