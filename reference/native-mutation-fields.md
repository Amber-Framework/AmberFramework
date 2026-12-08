---
permalink: /native-mutation-fields.html
title: Native mutation fields
parent: Reference
nav_order: 2.84
---
<!-- {% raw %} -->

# Native mutation fields

Use these assignments in `rows.fields` or `patches.set` targeting `PerksTable`. The [mutation helper](manifest.md#mutations) provides shorter declarations for progression counters, tiers and rewards

```lua
return {
    rows = {
        {table = "PerksTable", name = "Perk", template = "KillFists", fields = {
            LocalizedDisplayName = {text = "example.text"},
            GlobalVariable = {variable = "example_counter"},
            Stat = "None",
        }},
    },
}
```

Each `Tiers` entry contains a `Condition` and a `Reward`. Its condition's `Value` is the counter threshold. The reward names status-effect and crafting-recipe rows. See [Mutation progression](../examples/tutorial-mutation.md) for a complete three-tier example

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
| `LocalizedDisplayName` | `FLocString` | Name shown for one item | `{text = "example.text"}` |
| `LocalizedDescription` | `FLocString` | Description shown in item details | `{text = "example.description"}` |
| `IconSoft` | `TSoftObjectPtr<UObject>` | UI icon asset | `"/Game/UI/Images/Perks/T_Mut_Golden.T_Mut_Golden"` |
| `Stat` | `UPlayerStatConfig*` | Player-stat asset used as the mutation's progression counter | `"/Game/Design/Perks/Stats/Misc/Stat_Coziness.Stat_Coziness"` |
| `GlobalVariable` | `FGlobalVariableReference` | World variable used as the mutation's progression counter | `{variable = "example_counter"}` |
| `Tiers` | `TArray<FPerkTier>` ([members](native-values.md#fperktier)) | Progression thresholds and rewards for each mutation tier | [Example](#example-tiers) |
| `CategoryTag` | `FGameplayTag` | Category tag used by the native mutation screen | `{tag = "Mutations.Ants"}` |
| `bAlwaysUnlocked` | `bool` | Makes the mutation available without a stat or variable prerequisite | `true` |
| `bIsPassive` | `bool` | Applies the unlocked mutation without occupying an equipped mutation slot | `true` |
| `PerkTarget` | `EPerkTarget` ([values](native-values.md#eperktarget)) | Applies the perk to the controlled character, teen, buggy or both teen and buggy | `{enum = "Teen"}` |
| `ApplyToCharactersWithAnyOfTheseTags` | `FGameplayTagContainer` | Character tags eligible to receive the mutation's effects | `{unreal = "(GameplayTags=((TagName=\"Stats.Player\")))"}` |
| `DontApplyToCharactersWithAnyOfTheseTags` | `FGameplayTagContainer` | Character tags excluded from the mutation's effects | `{unreal = "(GameplayTags=((TagName=\"Stats.Creatures.Buggie\")))"}` |

<a id="example-tiers"></a>

### Example: Tiers

```lua
Tiers = {
    array = {
        {
            struct = {
                Condition = {
                    struct = {
                        LocalizedConditionName = {text = "example.text"},
                        LocalizedConditionDescription = {text = "example.description"},
                        Value = 1,
                    },
                },
                Reward = {
                    struct = {
                        StatusEffects = {
                            array = {
                                {
                                    handle = {table = "/Game/Blueprints/Attacks/Table_StatusEffects.Table_StatusEffects", row = "PerkBarbarian"},
                                },
                            },
                        },
                        Recipes = {array = {}},
                    },
                },
            },
        },
    },
},
```

<!-- {% endraw %} -->
