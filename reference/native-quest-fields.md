---
permalink: /native-quest-fields.html
title: Native quest fields
parent: Reference
nav_order: 2.8
---
<!-- {% raw %} -->

# Native quest fields

Use `rows` or `patches` targeting `QuestsTable` for the native quest fields below. The [quest helper](manifest.md#quests) creates variable-driven quests

```lua
return {
    rows = {
        {table = "QuestsTable", name = "Quest", template = "MilkNugsPersonal", fields = {
            DisplayName = {text = "example.text"},
            StartsAsStickied = true,
        }},
    },
}
```

This copies the template's objectives and start conditions too. Replace those before using the row as a new quest. `Objectives` contains native objective entries, including their variable conditions, counters, markers and conversations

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
| `DisplayName` | `FLocString` | Name shown for the quest or objective | `{text = "example.text"}` |
| `Description` | `FLocString` | Quest description | `{text = "example.description"}` |
| `Objectives` | `TArray<FObjectiveData>` ([members](native-values.md#fobjectivedata)) | Ordered native quest objectives | [Example](#example-objectives) |
| `GlobalVariableData` | `FQuestGlobalVariableData` ([members](native-values.md#fquestglobalvariabledata)) | Conditions and variable changes for starting and completing | [Example](#example-globalvariabledata) |
| `QuestStartConversation` | `FQuestConversationData` ([members](native-values.md#fquestconversationdata)) | Conversation started with the quest | [Example](#example-queststartconversation) |
| `QuestStartConversationPriority` | `EConversationPlayPriority` ([values](native-values.md#econversationplaypriority)) | Priority of the quest-start conversation | `{enum = "High"}` |
| `QuestStartConversationDelay` | `float` | Delay before the quest-start conversation | `5.0` |
| `QuestCompleteConversation` | `FQuestConversationData` ([members](native-values.md#fquestconversationdata)) | Conversation played when the quest completes | [Example](#example-questcompleteconversation) |
| `QuestCompleteConversationPriority` | `EConversationPlayPriority` ([values](native-values.md#econversationplaypriority)) | Priority of the quest-completion conversation | `{enum = "Medium"}` |
| `QuestCompleteConversationDelay` | `float` | Delay before the quest-completion conversation | `0.0` |
| `DisabledForPackageFlags` | `uint32` | Native package-exclusion bitmask | `0` |
| `OnlyValidInDevelopmentContent` | `bool` | Restricts the quest to development content | `false` |
| `IsLocalClientQuest` | `bool` | Keeps quest state local to the client | `true` |
| `StartsAsStickied` | `bool` | Pins the quest when it starts | `true` |
| `Tutorial` | `bool` | Marks the quest as a tutorial | `true` |
| `IsCritPathQuest` | `bool` | Marks the quest as part of the critical path | `true` |
| `AutoSaveOnComplete` | `bool` | Requests an autosave on completion | `true` |
| `IsCut` | `bool` | Marks the quest as cut content | `true` |
| `NeverHideStickyObjectives` | `bool` | Keeps pinned objectives visible | `true` |
| `AutoCompleteIfNoCreatures` | `bool` | Allows completion when no required creatures remain | `true` |
| `AutoCompleteIfNoBuildings` | `bool` | Allows completion when no required buildings remain | `true` |
| `AutoCompleteIfNoCrafting` | `bool` | Allows completion when no required crafting remains | `true` |

<a id="example-objectives"></a>

### Example: Objectives

```lua
Objectives = {
    array = {
        {
            struct = {
                DisplayName = {text = "example.text"},
                VerboseName = {text = "example.text"},
                StartsHidden = false,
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
        },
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
},
```

<a id="example-queststartconversation"></a>

### Example: QuestStartConversation

```lua
QuestStartConversation = {
    struct = {
        ConversationReference = {unreal = "(ID=0A3EAC72CBAE481A941E2B20B300EA8D,ConversationAsset=None)"},
        NodeId = 0,
    },
},
```

<a id="example-questcompleteconversation"></a>

### Example: QuestCompleteConversation

```lua
QuestCompleteConversation = {
    struct = {
        ConversationReference = {unreal = "(ID=00000000000000000000000000000000,ConversationAsset=None)"},
        NodeId = 3,
    },
},
```

## GlobalVariableData members

The field path includes `GlobalVariableData.`, for example:

```lua
["GlobalVariableData.TriggerStartGlobal"] = {variable = "example_counter"},
```

| Field | Native type | Meaning | Lua example |
| --- | --- | --- | --- |
| `GlobalVariableData.TriggerStartGlobal` | `FGlobalVariableReference` | Global variable tested by the single-variable start condition | `{variable = "example_counter"}` |
| `GlobalVariableData.TriggerStartGlobalComparisonOperator` | `EComparisonOperator` ([values](native-values.md#ecomparisonoperator)) | Comparison used by that start condition | `{enum = "Equals"}` |
| `GlobalVariableData.TriggerStartGlobalValue` | `int32` | Value compared by that start condition | `1` |
| `GlobalVariableData.TriggerCompleteGlobal` | `FGlobalVariableReference` | Global variable tested by the single-variable completion condition | `{variable = "example_counter"}` |
| `GlobalVariableData.TriggerCompleteGlobalComparisonOperator` | `EComparisonOperator` ([values](native-values.md#ecomparisonoperator)) | Comparison used by that completion condition | `{enum = "Equals"}` |
| `GlobalVariableData.TriggerCompleteGlobalValue` | `int32` | Value compared by that completion condition | `1` |
| `GlobalVariableData.OnStartGlobalVariable` | `FGlobalVariableReference` | Global variable assigned when starting | `{variable = "example_counter"}` |
| `GlobalVariableData.OnStartGlobalVariableValue` | `int32` | Value assigned to that start variable | `0` |
| `GlobalVariableData.OnCompleteGlobalVariable` | `FGlobalVariableReference` | Global variable assigned when completing | `{variable = "example_counter"}` |
| `GlobalVariableData.OnCompleteGlobalVariableValue` | `int32` | Value assigned to that completion variable | `0` |
| `GlobalVariableData.TriggerStartConditional` | `FGlobalVariableReferenceConditionalGroup` ([members](native-values.md#fglobalvariablereferenceconditionalgroup)) | Group of conditions required to start | [Example](#example-globalvariabledata-triggerstartconditional) |
| `GlobalVariableData.TriggerCompleteConditional` | `FGlobalVariableReferenceConditionalGroup` ([members](native-values.md#fglobalvariablereferenceconditionalgroup)) | Group of conditions required to complete | [Example](#example-globalvariabledata-triggercompleteconditional) |
| `GlobalVariableData.OnStartGlobalVarOperations` | `FGlobalVariableOperationGroup` ([members](native-values.md#fglobalvariableoperationgroup)) | Variable operations run when starting | [Example](#example-globalvariabledata-onstartglobalvaroperations) |
| `GlobalVariableData.OnCompleteGlobalVarOperations` | `FGlobalVariableOperationGroup` ([members](native-values.md#fglobalvariableoperationgroup)) | Variable operations run when completing | [Example](#example-globalvariabledata-oncompleteglobalvaroperations) |

<a id="example-globalvariabledata-triggerstartconditional"></a>

### Example: GlobalVariableData.TriggerStartConditional

```lua
["GlobalVariableData.TriggerStartConditional"] = {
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

<a id="example-globalvariabledata-triggercompleteconditional"></a>

### Example: GlobalVariableData.TriggerCompleteConditional

```lua
["GlobalVariableData.TriggerCompleteConditional"] = {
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

<a id="example-globalvariabledata-onstartglobalvaroperations"></a>

### Example: GlobalVariableData.OnStartGlobalVarOperations

```lua
["GlobalVariableData.OnStartGlobalVarOperations"] = {
    struct = {
        Operations = {
            array = {{struct = {GlobalVariable = {variable = "example_counter"}, Operation = {enum = "Set"}, Value = 1}}},
        },
    },
},
```

<a id="example-globalvariabledata-oncompleteglobalvaroperations"></a>

### Example: GlobalVariableData.OnCompleteGlobalVarOperations

```lua
["GlobalVariableData.OnCompleteGlobalVarOperations"] = {
    struct = {
        Operations = {
            array = {{struct = {GlobalVariable = {variable = "example_counter"}, Operation = {enum = "Set"}, Value = 1}}},
        },
    },
},
```

## GlobalVariableData.TriggerStartConditional members

The field path includes `GlobalVariableData.TriggerStartConditional.`, for example:

```lua
["GlobalVariableData.TriggerStartConditional.GlobalVariableConditionals"] = {
    array = {
        {
            struct = {GlobalVariable = {variable = "example_counter"}, ComparisonOperator = {enum = "Equals"}, Value = 1},
        },
    },
},
```

| Field | Native type | Meaning | Lua example |
| --- | --- | --- | --- |
| `GlobalVariableData.TriggerStartConditional.GlobalVariableConditionals` | `TArray<FGlobalVariableReferenceConditional>` ([members](native-values.md#fglobalvariablereferenceconditional)) | Variable comparisons in this condition group | [Example](#example-globalvariabledata-triggerstartconditional-globalvariableconditionals) |
| `GlobalVariableData.TriggerStartConditional.ConditionalLogic` | `ELogicalOperator` ([values](native-values.md#elogicaloperator)) | Logical operator joining the comparisons | `{enum = "Or"}` |

<a id="example-globalvariabledata-triggerstartconditional-globalvariableconditionals"></a>

### Example: GlobalVariableData.TriggerStartConditional.GlobalVariableConditionals

```lua
["GlobalVariableData.TriggerStartConditional.GlobalVariableConditionals"] = {
    array = {
        {
            struct = {GlobalVariable = {variable = "example_counter"}, ComparisonOperator = {enum = "Equals"}, Value = 1},
        },
    },
},
```

## GlobalVariableData.TriggerCompleteConditional members

The field path includes `GlobalVariableData.TriggerCompleteConditional.`, for example:

```lua
["GlobalVariableData.TriggerCompleteConditional.GlobalVariableConditionals"] = {
    array = {
        {
            struct = {GlobalVariable = {variable = "example_counter"}, ComparisonOperator = {enum = "Equals"}, Value = 1},
        },
    },
},
```

| Field | Native type | Meaning | Lua example |
| --- | --- | --- | --- |
| `GlobalVariableData.TriggerCompleteConditional.GlobalVariableConditionals` | `TArray<FGlobalVariableReferenceConditional>` ([members](native-values.md#fglobalvariablereferenceconditional)) | Variable comparisons in this condition group | [Example](#example-globalvariabledata-triggercompleteconditional-globalvariableconditionals) |
| `GlobalVariableData.TriggerCompleteConditional.ConditionalLogic` | `ELogicalOperator` ([values](native-values.md#elogicaloperator)) | Logical operator joining the comparisons | `{enum = "Or"}` |

<a id="example-globalvariabledata-triggercompleteconditional-globalvariableconditionals"></a>

### Example: GlobalVariableData.TriggerCompleteConditional.GlobalVariableConditionals

```lua
["GlobalVariableData.TriggerCompleteConditional.GlobalVariableConditionals"] = {
    array = {
        {
            struct = {GlobalVariable = {variable = "example_counter"}, ComparisonOperator = {enum = "Equals"}, Value = 1},
        },
    },
},
```

## GlobalVariableData.OnStartGlobalVarOperations members

The field path includes `GlobalVariableData.OnStartGlobalVarOperations.`, for example:

```lua
["GlobalVariableData.OnStartGlobalVarOperations.Operations"] = {
    array = {{struct = {GlobalVariable = {variable = "example_counter"}, Operation = {enum = "Set"}, Value = 1}}},
},
```

| Field | Native type | Meaning | Lua example |
| --- | --- | --- | --- |
| `GlobalVariableData.OnStartGlobalVarOperations.Operations` | `TArray<FGlobalVariableOperation>` ([members](native-values.md#fglobalvariableoperation)) | Variable operations in execution order | [Example](#example-globalvariabledata-onstartglobalvaroperations-operations) |

<a id="example-globalvariabledata-onstartglobalvaroperations-operations"></a>

### Example: GlobalVariableData.OnStartGlobalVarOperations.Operations

```lua
["GlobalVariableData.OnStartGlobalVarOperations.Operations"] = {
    array = {{struct = {GlobalVariable = {variable = "example_counter"}, Operation = {enum = "Set"}, Value = 1}}},
},
```

## GlobalVariableData.OnCompleteGlobalVarOperations members

The field path includes `GlobalVariableData.OnCompleteGlobalVarOperations.`, for example:

```lua
["GlobalVariableData.OnCompleteGlobalVarOperations.Operations"] = {
    array = {{struct = {GlobalVariable = {variable = "example_counter"}, Operation = {enum = "Set"}, Value = 1}}},
},
```

| Field | Native type | Meaning | Lua example |
| --- | --- | --- | --- |
| `GlobalVariableData.OnCompleteGlobalVarOperations.Operations` | `TArray<FGlobalVariableOperation>` ([members](native-values.md#fglobalvariableoperation)) | Variable operations in execution order | [Example](#example-globalvariabledata-oncompleteglobalvaroperations-operations) |

<a id="example-globalvariabledata-oncompleteglobalvaroperations-operations"></a>

### Example: GlobalVariableData.OnCompleteGlobalVarOperations.Operations

```lua
["GlobalVariableData.OnCompleteGlobalVarOperations.Operations"] = {
    array = {{struct = {GlobalVariable = {variable = "example_counter"}, Operation = {enum = "Set"}, Value = 1}}},
},
```

## QuestStartConversation members

The field path includes `QuestStartConversation.`, for example:

```lua
["QuestStartConversation.ConversationReference"] = {unreal = "(ID=0A3EAC72CBAE481A941E2B20B300EA8D,ConversationAsset=None)"},
```

| Field | Native type | Meaning | Lua example |
| --- | --- | --- | --- |
| `QuestStartConversation.ConversationReference` | `FConversationReference` | Conversation identifier and optional asset reference | `{unreal = "(ID=0A3EAC72CBAE481A941E2B20B300EA8D,ConversationAsset=None)"}` |
| `QuestStartConversation.NodeId` | `int32` | Starting node in the conversation | `1` |


## QuestCompleteConversation members

The field path includes `QuestCompleteConversation.`, for example:

```lua
["QuestCompleteConversation.ConversationReference"] = {unreal = "(ID=00000000000000000000000000000000,ConversationAsset=None)"},
```

| Field | Native type | Meaning | Lua example |
| --- | --- | --- | --- |
| `QuestCompleteConversation.ConversationReference` | `FConversationReference` | Conversation identifier and optional asset reference | `{unreal = "(ID=00000000000000000000000000000000,ConversationAsset=None)"}` |
| `QuestCompleteConversation.NodeId` | `int32` | Starting node in the conversation | `3` |


<!-- {% endraw %} -->
