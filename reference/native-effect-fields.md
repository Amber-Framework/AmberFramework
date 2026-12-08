---
permalink: /native-effect-fields.html
title: Native status-effect fields
parent: Reference
nav_order: 2.81
---
<!-- {% raw %} -->

# Native status-effect fields

Use these assignments in `rows.fields` or `patches.set` targeting `/Game/Blueprints/Attacks/Table_StatusEffects.Table_StatusEffects`. [Status effects](../examples/tutorial-effects.md) explains applying effects and combining damage and clearing masks

```lua
return {
    rows = {
        {table = "/Game/Blueprints/Attacks/Table_StatusEffects.Table_StatusEffects",
         name = "Burn", template = "InfusionBurnDoT", fields = {
            Value = -2,
            Duration = 8,
            Interval = 1,
        }},
    },
}
```

`ExtraData` selects supporting rows for effects such as team changes and [proximity triggers](manifest.md#proximity-trigger-rows). `ActivationVFX` and `DeactivationVFX` take `VisualEffect` assets, as in [Particle effects](../examples/tutorial-vfx.md)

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
| `DisplayData` | `FStatusEffectUIData` | Icon and localized text for the status effect | [Example](#example-displaydata) |
| `Type` | `EStatusEffectType` ([values](native-values.md#estatuseffecttype)) | The attribute or behavior changed by the effect | `{enum = "Food"}` |
| `Value` | `float` | Amount or multiplier interpreted by the selected effect type | `1.1` |
| `DurationType` | `EStatusEffectDurationType` ([values](native-values.md#estatuseffectdurationtype)) | Lifetime mode: timed, infinite, instant or day/night | `{enum = "Instant"}` |
| `Duration` | `float` | Lifetime in seconds for a timed effect | `5.0` |
| `Interval` | `float` | Seconds between applications of an over-time effect | `5.0` |
| `MaxStackCount` | `int32` | Maximum simultaneous stacks of this effect | `1` |
| `DamageTypeFlags` | `uint32` | Damage-category mask used by attack-related modifiers | `8` |
| `DamageType` | `TSubclassOf<USurvivalDamageType>` | Damage class used by effects that deal damage | `"/Game/Blueprints/Attacks/DamageTypes/BP_GasDamage.BP_GasDamage_C"` |
| `ApplicationTags` | `FGameplayTagContainer` | Tags used by the effect's application checks | `{unreal = "(GameplayTags=((TagName=\"StatusEffect.Gas\")))"}` |
| `EffectTags` | `FGameplayTagContainer` | Tags carried by the active effect | `{unreal = "(GameplayTags=((TagName=\"StatusEffect.Gas\")))"}` |
| `DamageSourceTags` | `FGameplayTagContainer` | Required tags on the damage source | `{unreal = "(GameplayTags=((TagName=\"Stats.Attacks\")))"}` |
| `BlockingDamageSourceTags` | `FGameplayTagContainer` | Damage-source tags that block this modifier | `{unreal = "(GameplayTags=((TagName=\"States.InCombat\")))"}` |
| `DamageTargetTags` | `FGameplayTagContainer` | Required tags on the damage target | `{unreal = "(GameplayTags=((TagName=\"Buggies\")))"}` |
| `BlockingDamageTargetTags` | `FGameplayTagContainer` | Damage-target tags that block this modifier | `{unreal = "(GameplayTags=((TagName=\"States.InCombat\")))"}` |
| `UniqueTag` | `FGameplayTag` | Identity tag used to distinguish an effect group | `{tag = "StatusEffect.Rest1"}` |
| `BlockTags` | `FGameplayTagContainer` | Effect tags used by the blocking check | `{unreal = "(GameplayTags=((TagName=\"StatusEffect.NormalBodyTemperature\")))"}` |
| `RequiredTags` | `FGameplayTagContainer` | Tags required by the application filter | `{unreal = "(GameplayTags=((TagName=\"Stats.Player\")))"}` |
| `RequiredTagsToTakeEffect` | `FGameplayTagContainer` | Tags required for the active effect to contribute | `{unreal = "(GameplayTags=())"}` |
| `ApplyType` | `EStatusEffectApplyType` ([values](native-values.md#estatuseffectapplytype)) | Applies a modifier, an over-time change or an instant change | `{enum = "Instant"}` |
| `AttackChargeType` | `EStatusEffectAttackChargeType` ([values](native-values.md#estatuseffectattackchargetype)) | Selects charged, uncharged or ordinary attack handling | `{enum = "Default"}` |
| `ClearFlags` | `uint32` | Event mask that removes the effect, see the status-effect guide | `8` |
| `ExtraData` | `FDataTableRowHandle` | Supporting data row for the selected type, such as team or proximity-trigger data | `{handle = {table = "/Game/Blueprints/Table_Teams.Table_Teams", row = "Charmed"}}` |
| `AttackItemOwner` | `FDataTableRowHandle` | Item row associated with the effect's owning attack | `{unreal = "()"}` |
| `SpawnedActor` | `TSoftClassPtr<ASpawnedEffectActor>` | Spawned-effect actor class, such as the game's web effect | `"/Game/Blueprints/Attacks/BP_WebEffect.BP_WebEffect_C"` |
| `ScreenEffectData` | `UScreenEffectData*` | Screen-effect data asset associated with the effect | `"/Game/Art/Effects/Blueprints/DataAssets/ScreenEffects/ScreenEffect_Rage.ScreenEffect_Rage"` |
| `ActivationVFX` | `TSoftObjectPtr<UVisualEffect>` | VisualEffect asset used when the effect starts | `"/Game/Art/Effects/Blueprints/DataAssets/DA_VFX_Poison_Nova.DA_VFX_Poison_Nova"` |
| `DeactivationVFX` | `TSoftObjectPtr<UVisualEffect>` | VisualEffect asset used when the effect ends | `"None"` |
| `ActivationSFXAttached` | `TSoftObjectPtr<USoundBase>` | Start sound attached to the affected actor | [Example](#example-activationsfxattached) |
| `ActivationSFXAtLocation` | `TSoftObjectPtr<USoundBase>` | Start sound played at the effect's location | [Example](#example-activationsfxatlocation) |
| `DeactivationSFXAttached` | `TSoftObjectPtr<USoundBase>` | End sound attached to the affected actor | `"None"` |
| `DeactivationSFXAtLocation` | `TSoftObjectPtr<USoundBase>` | End sound played at the effect's location | `"None"` |
| `Anim` | `UAnimMontage*` | Animation montage associated with the effect | `"None"` |
| `bShowInUI` | `bool` | Shows the effect in the player's effect UI | `true` |
| `bIsNegativeEffectInUI` | `bool` | Uses the harmful-effect UI treatment | `true` |
| `bStackInUI` | `bool` | Shows stack information in the effect UI | `true` |
| `bTickWhileMounted` | `bool` | Keeps effect ticks active while the character is mounted | `true` |
| `ActorSpawnParameters` | `FStatusEffectSpawnActorParams` | Actor class and recipient settings for an actor-spawn effect | `{struct = {ActorClass = "None", bSpawnOnSelf = false, bSpawnOnOtherPlayers = false}}` |

<a id="example-displaydata"></a>

### Example: DisplayData

```lua
DisplayData = {struct = {Icon = "None", Name = {text = "example.text"}, Description = {text = "example.description"}}},
```

<a id="example-activationsfxattached"></a>

### Example: ActivationSFXAttached

```lua
ActivationSFXAttached = "/Game/Audio/Sfx/User_Interface/HUD_Global/Corrosion/sfx_dst_corrosion_hit_enemy_Cue1.sfx_dst_corrosion_hit_enemy_Cue1",
```

<a id="example-activationsfxatlocation"></a>

### Example: ActivationSFXAtLocation

```lua
ActivationSFXAtLocation = "/Game/Audio/Sfx/Creature/StinkBug/sfx_cre_stinkbug_foley_spray_fast.sfx_cre_stinkbug_foley_spray_fast",
```

## DisplayData members

The field path includes `DisplayData.`, for example:

```lua
["DisplayData.Icon"] = "/Game/UI/Images/Perks/T_Mut_Apex.T_Mut_Apex",
```

| Field | Native type | Meaning | Lua example |
| --- | --- | --- | --- |
| `DisplayData.Icon` | `UTexture2D*` | Effect icon texture | `"/Game/UI/Images/Perks/T_Mut_Apex.T_Mut_Apex"` |
| `DisplayData.Name` | `FLocString` | Localized effect name | `{text = "example.text"}` |
| `DisplayData.Description` | `FLocString` | Localized effect description | `{text = "example.description"}` |


## ActorSpawnParameters members

The field path includes `ActorSpawnParameters.`, for example:

```lua
["ActorSpawnParameters.ActorClass"] = "None",
```

| Field | Native type | Meaning | Lua example |
| --- | --- | --- | --- |
| `ActorSpawnParameters.ActorClass` | `TSoftClassPtr<AActor>` | Actor class used by the actor-spawn operation | `"None"` |
| `ActorSpawnParameters.bSpawnOnSelf` | `bool` | Includes the effect owner as a spawn target | `false` |
| `ActorSpawnParameters.bSpawnOnOtherPlayers` | `bool` | Includes other players as spawn targets | `false` |


<!-- {% endraw %} -->
