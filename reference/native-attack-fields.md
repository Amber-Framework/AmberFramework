---
permalink: /native-attack-fields.html
title: Native attack fields
parent: Reference
nav_order: 2.85
---
<!-- {% raw %} -->

# Native attack fields

A Red Ant Sword swing has separate damage records for ordinary, charged and perfectly timed hits. This patch changes the ordinary hit and its stamina cost while leaving the charged hits alone

```lua
local attacks = "/Game/Blueprints/Attacks/AllAttacks.AllAttacks"
return {
    patches = {
        {table = attacks, row = "SwordAntRed", set = {
            ["DamageData.Damage"] = 30,
            StaminaCost = 8,
        }},
    },
}
```

For a separate attack, use the same assignments in `rows.fields` and point the weapon's combo at the new row. See [custom death messages](manifest.md#deathmessages) and [kill counters](manifest.md#stats)

The examples below are independent assignments. The last column names a game row that uses the sample value. A dash marks a shorter example. An array replaces the entire list. A dotted field changes one member of a structure

## Damage and charging

| Field | Unreal type | Lua assignment | Example row |
| --- | --- | --- | --- |
| `DamageData` | `FDamageData` | `["DamageData.Damage"] = 30` | `-` |
| `DamageDataSecondary` | `TArray<FDamageData>` | `["DamageDataSecondary"] = {array = {{struct = {Damage = 10}}}}` | `-` |
| `ChargedDamageData` | `FDamageData` | `["ChargedDamageData.Damage"] = 30` | `-` |
| `PerfectChargedDamageData` | `FDamageData` | `["PerfectChargedDamageData.Damage"] = 30` | `-` |
| `PerfectChargedWindow` | `float` | `["PerfectChargedWindow"] = 0.0` | `AcidSplash` |
| `bCancelable` | `bool` | `["bCancelable"] = true` | `AcidSplash` |
| `bRestartReloadIfInterrupted` | `bool` | `["bRestartReloadIfInterrupted"] = true` | `HarpoonArrowUnderwater` |
| `bCanBeTriggeredWhileBlocking` | `bool` | `["bCanBeTriggeredWhileBlocking"] = false` | `AcidSplash` |
| `ChargeTime` | `float` | `["ChargeTime"] = 0.0` | `AcidSplash` |
| `bChargeHoldChainsAttack` | `bool` | `["bChargeHoldChainsAttack"] = true` | `BuildModeRepair` |
| `bShowChargeCrosshair` | `bool` | `["bShowChargeCrosshair"] = true` | `AcidSplash` |
| `bCanStartAttackWithoutStaminaRequirements` | `bool` | `["bCanStartAttackWithoutStaminaRequirements"] = true` | `AcidSplash` |
| `bCanChargeWithoutStaminaRequirements` | `bool` | `["bCanChargeWithoutStaminaRequirements"] = true` | `AcidSplash` |

## Reach and targeting

| Field | Unreal type | Lua assignment | Example row |
| --- | --- | --- | --- |
| `Range` | `float` | `["Range"] = 0.0` | `LeechMelee` |
| `ChargedRange` | `float` | `["ChargedRange"] = 0.0` | `AcidSplash` |
| `OverrideTraceRadius` | `float` | `["OverrideTraceRadius"] = 0.0` | `AcidSplash` |
| `OverrideCrossTraceRadius` | `TOptional<float>` | `["OverrideCrossTraceRadius"] = {unreal = [=[()]=]}` | `SwordAntRed` |
| `ConeAngle` | `float` | `["ConeAngle"] = 0.0` | `AcidSplash` |
| `ConeBaseDirectionAngle` | `float` | `["ConeBaseDirectionAngle"] = 0.0` | `AcidSplash` |
| `ConeBaseDirectionSymetry` | `bool` | `["ConeBaseDirectionSymetry"] = true` | `MantisGreatCleave` |
| `bIgnoreVisibilityCheck` | `bool` | `["bIgnoreVisibilityCheck"] = true` | `ArcRMKIIPillar` |
| `bWantsMotionWarping` | `bool` | `["bWantsMotionWarping"] = true` | `DaggersWeaverFangDashStrike` |
| `AttackWarpMaxDistance` | `float` | `["AttackWarpMaxDistance"] = 600.0` | `AcidSplash` |
| `AttackWarpSphereRadius` | `float` | `["AttackWarpSphereRadius"] = 600.0` | `AcidSplash` |
| `AttackWarpAllowedAngle` | `float` | `["AttackWarpAllowedAngle"] = 90.0` | `AcidSplash` |

## Timing, noise and hit rules

| Field | Unreal type | Lua assignment | Example row |
| --- | --- | --- | --- |
| `Duration` | `float` | `["Duration"] = 0.0` | `AcidSplash` |
| `bInfiniteDuration` | `bool` | `["bInfiniteDuration"] = true` | `SpiderAugustaWeb_Mounted_SpeedBoostAttack` |
| `SoundIntensity` | `float` | `["SoundIntensity"] = 0.0` | `AcidSplash` |
| `SoundRange` | `float` | `["SoundRange"] = 0.0` | `AcidSplash` |
| `HitResolutionType` | `EAttackHitType` | `["HitResolutionType"] = {unreal = [=[AOE]=]}` | `AcidSplash` |
| `bCanAOEHitBurrowedTargets` | `bool` | `["bCanAOEHitBurrowedTargets"] = true` | `AcidSplash` |
| `bIsHostile` | `uint8` | `["bIsHostile"] = true` | `AcidSplash` |
| `bIgnoreFriendliesEvenIfIsHostileFalse` | `uint8` | `["bIgnoreFriendliesEvenIfIsHostileFalse"] = true` | `OmniToolChopping_Tier1` |
| `bAlwaysHitFriendlies` | `uint8` | `["bAlwaysHitFriendlies"] = true` | `LadybugBuggy_Turret_WaterSizzleReduction` |
| `AlwaysHitTargetsWithTags` | `FGameplayTagContainer` | `["AlwaysHitTargetsWithTags"] = {unreal = [=[()]=]}` | `SwordAntRed` |
| `bFriendlyFire` | `uint8` | `["bFriendlyFire"] = true` | `AntBlackLunge` |
| `bIgnoreOwner` | `uint8` | `["bIgnoreOwner"] = true` | `AcidSplash` |
| `bIgnoreParentActor` | `uint8` | `["bIgnoreParentActor"] = true` | `LadybugBuggy_Turret_WaterRound_AntiFlyer` |
| `bDropHauledItems` | `uint8` | `["bDropHauledItems"] = true` | `AcidSplash` |
| `FireAttackOnFullCharge` | `uint8` | `["FireAttackOnFullCharge"] = true` | `AcidSplash` |
| `bCancelChargeAttackIfReleasingBeforeFullyCharged` | `uint8` | `["bCancelChargeAttackIfReleasingBeforeFullyCharged"] = false` | `AcidSplash` |
| `bEndAttackOnHit` | `uint8` | `["bEndAttackOnHit"] = true` | `BeeStingCharged` |
| `TagsNotEndingAttackOnHit` | `FGameplayTagContainer` | `["TagsNotEndingAttackOnHit"] = {struct = {GameplayTags = {array = {{tag = "Stats.Creatures.Gnat"}}}}}` | `-` |
| `bHitFrameLoops` | `uint8` | `["bHitFrameLoops"] = true` | `FIreworksLauncherAttack` |
| `bIsJumpAttack` | `uint8` | `["bIsJumpAttack"] = true` | `CricketAttackLeapOfFaith` |
| `bChargeHitOnlyOnCharacter` | `uint8` | `["bChargeHitOnlyOnCharacter"] = true` | `SpiderAugustaWeb_Mounted_SpeedBoostAttack` |
| `bSelfDestruct` | `uint8` | `["bSelfDestruct"] = true` | `BombUnderwater` |
| `bDestroyTarget` | `uint8` | `["bDestroyTarget"] = true` | `KoiEat` |

## AI and stamina

| Field | Unreal type | Lua assignment | Example row |
| --- | --- | --- | --- |
| `AIParams` | `FAttackAIParams` | `["AIParams.MaxDist"] = 350` | `-` |
| `StaminaCost` | `int32` | `["StaminaCost"] = 0` | `AntRedShieldDamage` |
| `ChargedStaminaCost` | `int32` | `["ChargedStaminaCost"] = 0` | `AntRedSoldierAugustaSpecialAbility_Mounted` |
| `bConsumeStaminaOnHitFrame` | `uint8` | `["bConsumeStaminaOnHitFrame"] = true` | `AntClub` |
| `bSkipSoundOnNoDamage` | `bool` | `["bSkipSoundOnNoDamage"] = true` | `SpiderAugustaWeb_Mounted_SpeedBoostAttack` |

## Projectiles and summons

| Field | Unreal type | Lua assignment | Example row |
| --- | --- | --- | --- |
| `ProjectilePhysicsCheckMaximumDistance` | `float` | `["ProjectilePhysicsCheckMaximumDistance"] = 0.0` | `AcidSplash` |
| `ProjectilePhysicsCheckCollisionChannel` | `TEnumAsByte<ECollisionChannel>` | `["ProjectilePhysicsCheckCollisionChannel"] = {unreal = [=[ECC_GameTraceChannel6]=]}` | `AcidSplash` |
| `ProjectileHomingTargetMaximumDistance` | `float` | `["ProjectileHomingTargetMaximumDistance"] = 0.0` | `AcidSplash` |
| `ProjectileHomingTargetRadius` | `float` | `["ProjectileHomingTargetRadius"] = 30.0` | `AcidSplash` |
| `ProjectileHomingAccelerationMagnitude` | `float` | `["ProjectileHomingAccelerationMagnitude"] = 0.0` | `AcidSplash` |
| `ProjectileClass` | `TSoftClassPtr<AProjectile>` | `["ProjectileClass"] = "/Game/Blueprints/Creatures/Mantis/BP_MantisGroundSlash.BP_MantisGroundSlash_C"` | `MantisComboSlash` |
| `ChargedProjectileClass` | `TSoftClassPtr<AProjectile>` | `["ChargedProjectileClass"] = "/Game/Blueprints/Attacks/Projectiles/Tools/BP_Projectile_SpicyStaff_Charged.BP_Projectile_SpicyStaff_Charged_C"` | `StaffMage2` |
| `PerfectChargedProjectileClass` | `TSoftClassPtr<AProjectile>` | `["PerfectChargedProjectileClass"] = "/Game/_Augusta/Blueprints/Attacks/Projectiles/BP_BowProjectilePerfectCharge.BP_BowProjectilePerfectCharge_C"` | `BowArrow` |
| `NumProjectiles` | `int32` | `["NumProjectiles"] = 1` | `AcidSplash` |
| `ChargedNumProjectiles` | `int32` | `["ChargedNumProjectiles"] = 0` | `AcidSplash` |
| `PerfectChargedNumProjectiles` | `int32` | `["PerfectChargedNumProjectiles"] = 0` | `AcidSplash` |
| `ProjectilePatternOffsets` | `TArray<FProjectilePatternEntry>` | `["ProjectilePatternOffsets"] = {array = {{struct = {Rotation = {struct = {Yaw = 10}}}}}}` | `-` |
| `ChargedProjectilePatternOffsets` | `TArray<FProjectilePatternEntry>` | `["ChargedProjectilePatternOffsets"] = {array = {{struct = {Rotation = {struct = {Yaw = 10}}}}}}` | `-` |
| `PerfectChargedProjectilePatternOffsets` | `TArray<FProjectilePatternEntry>` | `["PerfectChargedProjectilePatternOffsets"] = {array = {{struct = {Rotation = {struct = {Yaw = 10}}}}}}` | `-` |
| `SummonClass` | `TSoftClassPtr<ASurvivalCharacter>` | `["SummonClass"] = "/Game/Blueprints/Creatures/Mant/Mechanics/BP_Mant_Summon.BP_Mant_Summon_C"` | `PlayerSummonMant` |
| `MaxActiveSummons` | `int32` | `["MaxActiveSummons"] = 3` | `AcidSplash` |
| `Hazards` | `TArray<FAttackHazardParams>` | `["Hazards"] = {unreal = [=[((HazardClass="/Game/Blueprints/Attacks/Hazards/BP_Hazard_Moth.BP_Hazard_Moth_C"))]=]}` | `MothScaleShake` |

## Aim and origin

| Field | Unreal type | Lua assignment | Example row |
| --- | --- | --- | --- |
| `bUseAimOriginAndDirection` | `bool` | `["bUseAimOriginAndDirection"] = true` | `OmniToolChopping_Tier1` |
| `bIsOwnerAimingWhilePerforming` | `bool` | `["bIsOwnerAimingWhilePerforming"] = false` | `AcidSplash` |
| `bRangedAttack` | `bool` | `["bRangedAttack"] = true` | `AcidSplash` |
| `bUseSocketAsOriginEvenIfRanged` | `bool` | `["bUseSocketAsOriginEvenIfRanged"] = true` | `BasketballShoot` |
| `bBurrowAttack` | `bool` | `["bBurrowAttack"] = true` | `AntlionRoamerBurrowStrike` |
| `bBurrowOnEndAttack` | `bool` | `["bBurrowOnEndAttack"] = false` | `AcidSplash` |
| `bUnBurrowOnEndAttack` | `bool` | `["bUnBurrowOnEndAttack"] = false` | `AcidSplash` |
| `bForceSwapFoliageOnHit` | `bool` | `["bForceSwapFoliageOnHit"] = true` | `LadybugBuggy_Turret_WaterRound_AntiFlyer` |
| `ProjectileAttackTime` | `float` | `["ProjectileAttackTime"] = 0.0` | `AcidSplash` |
| `OriginSocket` | `FName` | `["OriginSocket"] = "Head_M"` | `CockroachQueen_Slam` |
| `ThirdPersonAttackOriginOffset` | `FVector` | `["ThirdPersonAttackOriginOffset"] = {unreal = [=[(X=0.000000,Y=0.000000,Z=0.000000)]=]}` | `AcidSplash` |
| `FirstPersonAttackOriginOffset` | `FVector` | `["FirstPersonAttackOriginOffset"] = {unreal = [=[(X=0.000000,Y=0.000000,Z=0.000000)]=]}` | `AcidSplash` |
| `LaunchOrientationOffset` | `FRotator` | `["LaunchOrientationOffset"] = {unreal = [=[(Pitch=0.000000,Yaw=0.000000,Roll=0.000000)]=]}` | `AcidSplash` |
| `ThirdPersonLaunchOrientationOffset` | `FRotator` | `["ThirdPersonLaunchOrientationOffset"] = {unreal = [=[(Pitch=0.000000,Yaw=0.000000,Roll=0.000000)]=]}` | `AcidSplash` |
| `FirstPersonLaunchOrientationOffset` | `FRotator` | `["FirstPersonLaunchOrientationOffset"] = {unreal = [=[(Pitch=0.000000,Yaw=0.000000,Roll=0.000000)]=]}` | `AcidSplash` |
| `LaunchOrientationDeviation` | `FRotator` | `["LaunchOrientationDeviation"] = {unreal = [=[(Pitch=0.000000,Yaw=0.000000,Roll=0.000000)]=]}` | `AcidSplash` |
| `bUseLegacyOffset` | `bool` | `["bUseLegacyOffset"] = true` | `AcidSplash` |

## Throws and movement

| Field | Unreal type | Lua assignment | Example row |
| --- | --- | --- | --- |
| `ItemToCreateSpawnAndThrowOnHitFrame` | `FDataTableRowHandle` | `["ItemToCreateSpawnAndThrowOnHitFrame"] = {unreal = [=[(DataTable="/Script/Engine.CompositeDataTable'/Game/Blueprints/Items/Table_AllItems.Table_AllItems'")]=]}` | `AcidSplash` |
| `bThrowAttack` | `bool` | `["bThrowAttack"] = true` | `BasketballShoot` |
| `MinThrowIntensity` | `float` | `["MinThrowIntensity"] = 1.0` | `AcidSplash` |
| `MaxThrowIntensity` | `float` | `["MaxThrowIntensity"] = 2.0` | `AcidSplash` |
| `bSummonBossMobsPhase` | `bool` | `["bSummonBossMobsPhase"] = true` | `MantSummonSwarm` |
| `bCanBeInterruptedByPoiseBreak` | `bool` | `["bCanBeInterruptedByPoiseBreak"] = true` | `AntBlackSoldierAugustaPowerAttack` |
| `MaxGroundSpeedOverrideWhenCharging` | `EMaxGroundSpeedOverride` | `["MaxGroundSpeedOverrideWhenCharging"] = {unreal = [=[Walk]=]}` | `AntClub` |
| `MaxGroundSpeedMultiplierWhenPerforming` | `float` | `["MaxGroundSpeedMultiplierWhenPerforming"] = 1.0` | `AcidSplash` |
| `CombatActionClass` | `TSubclassOf<UCombatAction>` | `["CombatActionClass"] = {unreal = [=[/Script/Engine.BlueprintGeneratedClass'/Game/Blueprints/Attacks/CombatActions/CA_BlockDefensive.CA_BlockDefensive_C']=]}` | `BlockDefensive` |

## Animation and death messages

| Field | Unreal type | Lua assignment | Example row |
| --- | --- | --- | --- |
| `SectionTagPlayRateContainer` | `TArray<FSectionTagPlayRate>` | `["SectionTagPlayRateContainer"] = {unreal = [=[((SectionTag=(TagName="AnimationSection.Anticipation")))]=]}` | `ScorpionNorthernAdultBurrowStrike` |
| `AttackAnim` | `UAttackAnimEffect*` | `["AttackAnim"] = {unreal = [=[/Script/Maine.AttackAnimEffect'/Game/Blueprints/Attacks/AttackAnims/AttackAnim_1H_01.AttackAnim_1H_01']=]}` | `MorningStarSalt` |
| `WeaponAnim` | `TSoftObjectPtr<UAnimMontage>` | `["WeaponAnim"] = "/Game/Art/Items/Weapons/Bow02/Animation/AM_Bow_Attack.AM_Bow_Attack"` | `ArrowHealing` |
| `DeflectAnim` | `TSoftObjectPtr<UAnimMontage>` | `["DeflectAnim"] = "/Game/Art/Creatures/Mantis01/Animation/AM_Mantis_Attack_L_Cleave_Deflect_01.AM_Mantis_Attack_L_Cleave_Deflect_01"` | `MantisCleaveLeft` |
| `HitAnim` | `TSoftObjectPtr<UAnimMontage>` | `["HitAnim"] = "/Game/_Augusta/Art/Creatures/Spider/Animations/Mounted/AM_Spider_MountedSpeedBoostAttack_Hit.AM_Spider_MountedSpeedBoostAttack_Hit"` | `SpiderAugustaWeb_Mounted_SpeedBoostAttack` |
| `MissAnim` | `TSoftObjectPtr<UAnimMontage>` | `["MissAnim"] = "None"` | `SwordAntRed` |
| `HitWithoutStaminaAnim` | `TSoftObjectPtr<UAnimMontage>` | `["HitWithoutStaminaAnim"] = "/Game/_Augusta/Art/Creatures/Spider/Animations/Mounted/AM_Spider_MountedSpeedBoostAttack_Miss.AM_Spider_MountedSpeedBoostAttack_Miss"` | `SpiderAugustaWeb_Mounted_SpeedBoostAttack` |
| `HitWithoutStoppingAnim` | `TSoftObjectPtr<UAnimMontage>` | `["HitWithoutStoppingAnim"] = "/Game/_Augusta/Art/Creatures/Spider/Animations/Mounted/AM_Spider_MountedSpeedBoostAttack_HitWithoutStopping.AM_Spider_MountedSpeedBoostAttack_HitWithoutStopping"` | `SpiderAugustaWeb_Mounted_SpeedBoostAttack` |
| `DeathNotification` | `FDataTableRowHandle` | `["DeathNotification"] = {unreal = [=[(DataTable="/Script/Engine.DataTable'/Game/Blueprints/Attacks/Table_DeathMessages.Table_DeathMessages'",RowName="Bee")]=]}` | `BeeArmorSetHazard` |

## Effects and sound

| Field | Unreal type | Lua assignment | Example row |
| --- | --- | --- | --- |
| `StartVFX` | `TSoftObjectPtr<UVisualEffect>` | `["StartVFX"] = "/Game/Art/Effects/Blueprints/DataAssets/DA_VFX_WolfJumpStart.DA_VFX_WolfJumpStart"` | `SpiderJumpAttack` |
| `ChargingVFX` | `TSoftObjectPtr<UVisualEffect>` | `["ChargingVFX"] = "/Game/Art/Effects/Blueprints/DataAssets/DA_VFX_StaffSpicy_Charge.DA_VFX_StaffSpicy_Charge"` | `StaffMage2` |
| `ChargedVFX` | `TSoftObjectPtr<UVisualEffect>` | `["ChargedVFX"] = "/Game/_Dev/Art/Effects/DataAssets/DA_VFX_ChargedAttack.DA_VFX_ChargedAttack"` | `AntClub` |
| `LaunchVFX` | `TSoftObjectPtr<UVisualEffect>` | `["LaunchVFX"] = "/Game/Art/Effects/Particle/Items/Katana/DA_VFX_Coaltana_Hit.DA_VFX_Coaltana_Hit"` | `KatanaSpicy` |
| `AttackVFX` | `TSoftObjectPtr<UVisualEffect>` | `["AttackVFX"] = "/Game/Art/Effects/Blueprints/DataAssets/DA_VFX_BeePollen.DA_VFX_BeePollen"` | `BeePollenCloud` |
| `AttackChargedVFX` | `TSoftObjectPtr<UVisualEffect>` | `["AttackChargedVFX"] = "/Game/Art/Effects/Blueprints/DataAssets/DA_VFX_StaffSpicy_ChargedAOE.DA_VFX_StaffSpicy_ChargedAOE"` | `StaffMage2` |
| `SoundFX` | `TSoftObjectPtr<USoundBase>` | `["SoundFX"] = "/Game/Audio/Sfx/Item/Weapon/Dagger/wpn_dagger_ambush.wpn_dagger_ambush"` | `DefaultAmbushTriggered` |
| `CriticalHitSFX` | `TSoftObjectPtr<USoundBase>` | `["CriticalHitSFX"] = "None"` | `SwordAntRed` |
| `HitSFX` | `TSoftObjectPtr<USoundBase>` | `["HitSFX"] = "/Game/Audio/Sfx/Item/_Shared/Element/Shocking_Dismissal_Perk_Hit_Cue.Shocking_Dismissal_Perk_Hit_Cue"` | `ShellShockArmorAttack` |
| `ChargingSFX` | `TSoftObjectPtr<USoundBase>` | `["ChargingSFX"] = "/Game/Audio/Sfx/Item/Weapon/Staff/Staff_Mint_Charge_Cue.Staff_Mint_Charge_Cue"` | `WandMint` |
| `ChargedSFX` | `TSoftObjectPtr<USoundBase>` | `["ChargedSFX"] = "/Game/Audio/Sfx/Item/Weapon/_Shared/sfx_wep_power_charging_Bow_ready.sfx_wep_power_charging_Bow_ready"` | `ArrowHealing` |
| `LaunchSFX` | `TSoftObjectPtr<USoundBase>` | `["LaunchSFX"] = "/Game/Audio/Sfx/Item/Weapon/Bow/S_Wpn_Bow_Fire_Cue.S_Wpn_Bow_Fire_Cue"` | `BowTier2AttackDisplay` |
| `LaunchChargedSFX` | `TSoftObjectPtr<USoundBase>` | `["LaunchChargedSFX"] = "/Game/Audio/Sfx/Object/Player_Structure/Turret/sfx_turret_projectile_burny_impact_Cue.sfx_turret_projectile_burny_impact_Cue"` | `SplinterCannonShotSpicy` |
| `LaunchPerfectChargedSFX` | `TSoftObjectPtr<USoundBase>` | `["LaunchPerfectChargedSFX"] = "/Game/Audio/Sfx/Item/Weapon/Bow/wpn_bow_perfect_charge.wpn_bow_perfect_charge"` | `ArrowHealing` |
| `LaunchSFX_Pitch_AmmoCountStart` | `uint8` | `["LaunchSFX_Pitch_AmmoCountStart"] = 0` | `AcidSplash` |
| `LaunchSFX_Pitch_MaxMultiplier` | `float` | `["LaunchSFX_Pitch_MaxMultiplier"] = 1.0` | `AcidSplash` |
| `ProjectileFlightLoopSFX` | `TSoftObjectPtr<USoundBase>` | `["ProjectileFlightLoopSFX"] = "/Game/Audio/Sfx/Item/Ammo/sfx_projectile_staff_lp_cue.sfx_projectile_staff_lp_cue"` | `StaffCentipedeVenom1` |
| `HitEffect` | `TSoftObjectPtr<USurfaceEffectData>` | `["HitEffect"] = "/Game/Audio/_Settings/DataAssets/SurfaceEffects/da_surface_impact_blunt.da_surface_impact_blunt"` | `AntClub` |
| `bActivateWeaponEffects` | `bool` | `["bActivateWeaponEffects"] = true` | `RomanCandleAttack` |
| `ChargingForceFeedbackEffect` | `TSoftObjectPtr<UForceFeedbackEffect>` | `["ChargingForceFeedbackEffect"] = "/Game/_Dev/Feedback/ForceFeedback/FF_Range_Bows.FF_Range_Bows"` | `ArrowHealing` |
| `Tags` | `FGameplayTagContainer` | `["Tags"] = {unreal = [=[(GameplayTags=((TagName="Stats.Attacks.Bow")))]=]}` | `BowArrow` |

## DamageData members

The same fields exist under `ChargedDamageData` and `PerfectChargedDamageData`. Secondary hits use an array of damage records

| Field | Unreal type |
| --- | --- |
| `DamageData.Damage` | `float` |
| `DamageData.DamageType` | `TSubclassOf<USurvivalDamageType>` |
| `DamageData.DamageEventType` | `EDamageEventType` |
| `DamageData.ForcedHitReaction` | `EHitReactionType` |
| `DamageData.HitStun` | `int32` |
| `DamageData.PoiseDamage` | `float` |
| `DamageData.Pushback` | `float` |
| `DamageData.DeathNotification` | `FDataTableRowHandle` |
| `DamageData.StatusEffects` | `TArray<FDataTableRowHandle>` |
| `DamageData.StatusEffectApplyType` | `EAttackStatusEffectApplyType` |
| `DamageData.StatusEffectTypeApplySelf` | `EStatusEffectType` |
| `DamageData.Hazards` | `TArray<FAttackHazardParams>` |
| `DamageData.DamageRecord` | `TWeakObjectPtr<UDamageRecord>` |

## AIParams members

| Field | Unreal type |
| --- | --- |
| `AIParams.MinDist` | `float` |
| `AIParams.MaxDist` | `float` |
| `AIParams.PreferredMaxDist` | `float` |
| `AIParams.MaxAboveDistance` | `float` |
| `AIParams.PreferredDistPostLunge` | `float` |
| `AIParams.PreferredHeight` | `float` |
| `AIParams.RequiredSideClearance` | `float` |
| `AIParams.bLockRotation` | `bool` |
| `AIParams.bAttackDirectionForward` | `bool` |
| `AIParams.bAttackDirectionUseOriginSocketForward` | `bool` |
| `AIParams.AttackDirectionMaxPitch` | `float` |
| `AIParams.AttackDirectionMinPitch` | `float` |
| `AIParams.AttackDirectionYaw` | `float` |
| `AIParams.bRequiresFacing` | `bool` |
| `AIParams.bRequiresMoveToTarget` | `bool` |
| `AIParams.bRequiresToken` | `bool` |

<!-- {% endraw %} -->
