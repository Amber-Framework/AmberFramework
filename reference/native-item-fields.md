---
permalink: /native-item-fields.html
title: Native item fields
parent: Reference
nav_order: 2.6
---
<!-- {% raw %} -->

# Native item fields

Use these assignments in an `items` entry's `fields`, in `rows.fields`, or in `patches.set` targeting `AllItemsTable`. The [item-field guide](item-fields.md) explains repairs, enhancement migration, inspect actors and helmet overlays

```lua
return {
    items = {
        {name = "Charm", template = "AccessorySpeed", fields = {
            Tier = 2,
            ["InspectData.ModelScale"] = 1.5,
        }},
    },
}
```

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
| `Comment` | `FString` | Editor note stored with the item row | `"Example row"` |
| `LocalizedDisplayName` | `FLocString` | Name shown for one item | `{text = "example.text"}` |
| `LocalizedWildcardDisplayName` | `FLocString` | Alternative name used by wildcard text | `{text = "example.text"}` |
| `SearchableKeywords` | `TArray<FLocString>` | Additional localized search terms | `{array = {{text = "example.text"}}}` |
| `LocalizedDescription` | `FLocString` | Description shown in item details | `{text = "example.description"}` |
| `Icon` | `TSoftObjectPtr<UObject>` | Inventory and crafting icon, as a texture or UI material | `"/Game/_Dev/UI/HUD/ICO_Omni_Axe.ICO_Omni_Axe"` |
| `ModIcon` | `TSoftObjectPtr<UObject>` | Additional icon used to identify the modded item | `"/Game/UI/Images/System/T_UI_AmmoIcon.T_UI_AmmoIcon"` |
| `ItemType` | `EItemType` ([values](native-values.md#eitemtype)) | Native item classification | `{enum = "General"}` |
| `bNewGamePlus` | `bool` | Marks the item as New Game Plus content | `false` |
| `bCanBeAddedToInventory` | `bool` | Allows the item to enter an inventory | `true` |
| `DuplicateBaseCost` | `int32` | Base science cost for duplication | `50` |
| `RecycleReward` | `int32` | Science returned when recycling the item | `1` |
| `RarityTag` | `FGameplayTag` | Rarity classification tag | `{tag = "Resource.Rare"}` |
| `StackSizeTag` | `FGameplayTag` | Tag selecting the native stack-size rules | `{tag = "StackSize.Food"}` |
| `KeyItemCategory` | `FGameplayTag` | Data-menu category for a key item | `{tag = "KeyItem.UGC"}` |
| `KeyItemSubCategory` | `FGameplayTag` | Section within that key-item category | `{tag = "KeyItem.UGC.Keys"}` |
| `BestiaryData` | `FDataTableRowHandle` | Creature-data row associated with a creature card | `{handle = {table = "/Game/Blueprints/DataTables/Table_Bestiary.Table_Bestiary", row = "Bee"}}` |
| `OnKeyItemPickupVariable` | `FGlobalVariableReference` | Global variable changed when the key item is collected | `{variable = "example_counter"}` |
| `OnKeyItemPickupVariableValue` | `int32` | Value assigned to that pickup variable | `1` |
| `OnKeyItemTurnedInVariable` | `FGlobalVariableReference` | Global variable changed when the key item is turned in | `{variable = "example_counter"}` |
| `OnKeyItemTurnedInVariableValue` | `int32` | Value assigned to that turn-in variable | `1` |
| `KeyItemDateDay` | `uint8` | Day used for dated Data-menu entries | `6` |
| `KeyItemDateMonth` | `uint8` | Month used for dated Data-menu entries | `5` |
| `KeyItemDateYear` | `uint8` | Year used for dated Data-menu entries | `92` |
| `UnlockRecipes` | `TArray<FDataTableRowHandle>` | Recipes unlocked by acquiring this item | [Example](#example-unlockrecipes) |
| `ResearchUnlockRecipes` | `TArray<FDataTableRowHandle>` | Recipe references for the item's research unlock path | `{array = {{unreal = "()"}}}` |
| `NewResearchUnlockRecipes` | `TArray<FDataTableRowHandle>` | Recipe references for new research unlocks | [Example](#example-newresearchunlockrecipes) |
| `TechTreeUnlocks` | `TArray<FDataTableRowHandle>` | Entries unlocked in the native tech tree | [Example](#example-techtreeunlocks) |
| `WorldActor` | `TSoftClassPtr<ASpawnedItem>` | Actor class used for the dropped item | `"/Game/Blueprints/Items/World/BP_World_Web.BP_World_Web_C"` |
| `DynamicMesh` | `TSoftObjectPtr<UStaticMesh>` | Static mesh selected by dynamic item visuals | `"/Game/Art/Items/Weapons/Arrow01/SM_Arrow01.SM_Arrow01"` |
| `DynamicMaterials` | `TArray<TSoftObjectPtr<UMaterialInterface>>` | Materials applied to that dynamic mesh, in slot order | `{array = {"/Game/Art/Items/Weapons/Arrow01/Textures/V01/MI_Arrow01_V01_Equip.MI_Arrow01_V01_Equip"}}` |
| `Tier` | `int32` | Item tier used by the game's stats and menus | `1` |
| `bWorldMarker` | `bool` | Enables a world marker for the item | `true` |
| `bCanEnhance` | `bool` | Allows enhancements on the item | `true` |
| `ValidEnhancementTags` | `FGameplayTagContainer` | Enhancement tags accepted by the item | `{unreal = "(GameplayTags=((TagName=\"WeaponUpgrade.Default\")))"}` |
| `EnhancementTagUpdates` | `TArray<FGameplayTagChange>` ([members](native-values.md#fgameplaytagchange)) | From/To mappings for saved enhancement tags | [Example](#example-enhancementtagupdates) |
| `bCanUpgradeTier` | `bool` | Allows the item's tier-upgrade path | `true` |
| `TierUpgradeTag` | `FGameplayTag` | Tag selecting the tier-upgrade path | `{tag = "TierUpgrade.Armor.Mage"}` |
| `bHotDroppable` | `bool` | Allows the hot-drop action for this item | `true` |
| `bTrashable` | `bool` | Allows the item to be trashed | `true` |
| `bIsFlammable` | `bool` | Marks the item as flammable | `true` |
| `bWasCut` | `bool` | Marks the item as cut content | `false` |
| `bDecomposeOnLoad` | `bool` | Native load-time decomposition flag | `false` |
| `PlayerEquippedActor` | `TSoftClassPtr<ASpawnedItem>` | Actor class used while the item is equipped | `"/Game/Blueprints/Items/FoodProps/BP_FoodProp_Mint.BP_FoodProp_Mint_C"` |
| `PlayerEquippedActorPropReplacement` | `TMap<TSoftClassPtr<ASpawnedItem>, TSoftClassPtr<AActor>>` | Prop-class replacements for particular equipped item classes | [Example](#example-playerequippedactorpropreplacement) |
| `CustomEquippedActors` | `TArray<FEquippedActorOption>` ([members](native-values.md#fequippedactoroption)) | Equipped actor variants selected by character or creature tags | [Example](#example-customequippedactors) |
| `ArmorAttachData` | `FArmorAttachData` | Armor actor and socket for the normal view | [Example](#example-armorattachdata) |
| `FirstPersonArmorAttachData` | `FArmorAttachData` | Armor actor and socket for first-person view | [Example](#example-firstpersonarmorattachdata) |
| `EquippableData` | `FEquippableData` | Durability, armor, equip effects and repair requirements | [Example](#example-equippabledata) |
| `Slot` | `EEquipmentSlot` ([values](native-values.md#eequipmentslot)) | Native equipment slot occupied by the item | `{enum = "Head"}` |
| `TwoHanded` | `bool` | Reserves both hands when equipped | `true` |
| `bCanUnequipWhileAttacking` | `bool` | Allows unequipping during an attack | `true` |
| `bCanEquipUnderwater` | `bool` | Allows equipping the item underwater | `true` |
| `Stance` | `int32` | Native stance value used while equipped | `1` |
| `OverrideEquipSocket` | `ESocketName` ([values](native-values.md#esocketname)) | Socket override for the equipped actor | `{enum = "LeftHand"}` |
| `InputMappingContext` | `UInputMappingContext*` | Enhanced Input mapping context used by the item | `"/Game/_Augusta/Inputs/InputMappingContexts/IMC_Throwables.IMC_Throwables"` |
| `MarkerType` | `EHUDMarkerType` ([values](native-values.md#ehudmarkertype)) | Kind of HUD marker used for the item | `{enum = "TechChip"}` |
| `MarkerVariation` | `int32` | Variation within that marker type | `1` |
| `ItemSlotTintTag` | `FGameplayTag` | Tag selecting an item-slot tint | `{tag = "None"}` |
| `bNeverAddToDiscoveredResources` | `bool` | Suppresses discovery as a resource | `true` |
| `bIsLightSource` | `bool` | Marks the equipped item as a light source | `true` |
| `bHasHigherPriorityOverOmniToolable` | `bool` | Gives the item priority in Omni-Tool interaction selection | `true` |
| `CritChance` | `float` | Critical-hit chance supplied by the item | `0.02` |
| `bCanBlock` | `bool` | Allows blocking with the item | `true` |
| `bCanBlockWhileHauling` | `bool` | Allows blocking while hauling | `true` |
| `bCannotBlockWhileAttacking` | `bool` | Prevents blocking during an attack | `true` |
| `bRequireChargingToAimDownSight` | `bool` | Requires charging before aiming down sights | `true` |
| `BlockDamageMultiplier` | `float` | Incoming damage multiplier while blocking | `0.3` |
| `BlockStaminaCost` | `float` | Stamina cost of blocking | `30.0` |
| `BlockStaminaRegenMultiplier` | `float` | Stamina-regeneration multiplier while blocking | `1.0` |
| `BlockAnim` | `TSoftObjectPtr<UAnimMontage>` | Character animation used for blocking | [Example](#example-blockanim) |
| `BlockItemAnim` | `TSoftObjectPtr<UAnimMontage>` | Animation used by the equipped item while blocking | `"/Game/Art/Items/Weapons/Bow02/Animation/AM_Bow_Block.AM_Bow_Block"` |
| `BlockedEffectAnim` | `UBaseAnimEffect*` | Animation-effect object run for a blocked hit | `"/Game/Blueprints/Player/Anim_Player_Blocked.Anim_Player_Blocked"` |
| `BlockSound` | `TSoftObjectPtr<USoundBase>` | Sound used for an ordinary block | `"/Game/Audio/Sfx/Item/Weapon/Bow/sfx_wpn_block_bow_Cue.sfx_wpn_block_bow_Cue"` |
| `PerfectBlockSound` | `TSoftObjectPtr<USoundBase>` | Sound override for a perfect block | `"None"` |
| `AttackComboData` | `FAttackComboData` | Primary attack sequence | `{struct = {Attacks = {array = {{unreal = "()"}}}, bLoop = true, ScalingType = {tag = "None"}}}` |
| `AlternateAttackComboData` | `FAttackComboData` | Alternate attack sequence | [Example](#example-alternateattackcombodata) |
| `SwimmingAttackComboData` | `FAttackComboData` | Attack sequence used while swimming | [Example](#example-swimmingattackcombodata) |
| `AmmoAttackReference` | `FDataTableRowHandle` | Attack row used by ammunition | `{handle = {table = "/Game/Blueprints/Items/Table_AllItems.Table_AllItems", row = "Bow"}}` |
| `AmmoAttackData` | `TArray<FAttackAmmoData>` ([members](native-values.md#fattackammodata)) | Ammunition item and attack-row pairs | [Example](#example-ammoattackdata) |
| `ShowItemStatsInUI` | `bool` | Displays item stats in native item details | `true` |
| `AmmoUseStyle` | `uint8` | Native numeric ammunition-use mode | `1` |
| `BuoyancyForceMultiplier` | `float` | Buoyancy-force multiplier for the item | `1.0` |
| `ConsumableData` | `TArray<FDataTableRowHandle>` | Consumable-effect rows applied when using the item | [Example](#example-consumabledata) |
| `ConsumeChatterType` | `EChatterConsumableType` ([values](native-values.md#echatterconsumabletype)) | Native category of consumption chatter | `{enum = "Candy"}` |
| `ConsumeChatterEvent` | `FChatterEventReference` | Specific chatter event for consuming this item | `{unreal = "(ID=1A3D12B592244CFAB653429FBEE57A09)"}` |
| `ConsumeAudio` | `TSoftObjectPtr<USoundCue>` | Sound played when the item is consumed | `"/Game/Audio/Sfx/Character/Player/Foley/Drink/S_UI_Drink_Cue.S_UI_Drink_Cue"` |
| `ConsumeAnimType` | `EInteractAnimType` ([values](native-values.md#einteractanimtype)) | Interaction animation used while consuming | `{enum = "Eat"}` |
| `bHasConsumableCooldown` | `bool` | Uses the native consumable cooldown | `true` |
| `bShouldBeConsumedByRiderWhenMounted` | `bool` | Sends consumption to the rider while mounted | `true` |
| `bBurgleQuestCanAnalyze` | `bool` | Allows Ranger challenges to request analysis of the item | `true` |
| `BurgleQuestAnalyzeRewardLevel` | `int32` | Reward level for those analysis challenges | `1` |
| `OverrideTemplateConsumeAction` | `UGoapActionConsumeItem*` | Object override for the native consume action | `"None"` |
| `HaulingData` | `FHaulingData` | Hauling capacity, socket and effects | [Example](#example-haulingdata) |
| `ProcessingOptions` | `TArray<FItemProcessingStateChange>` ([members](native-values.md#fitemprocessingstatechange)) | Processing type and resulting item pairs | [Example](#example-processingoptions) |
| `ProcessingActorOverride` | `TSoftClassPtr<ASpawnedItem>` | Actor class used for processing visuals | `"/Game/Blueprints/Items/World/Food/BP_Cooking_Raw_Aphid_Meat.BP_Cooking_Raw_Aphid_Meat_C"` |
| `HatchTime` | `float` | Time value used by native hatching logic | `0.0` |
| `bRequiresManualHatch` | `bool` | Requires the manual hatch interaction | `true` |
| `HatchData` | `TSoftObjectPtr<UHatchingDataAsset>` | Hatching definition data asset | `"/Game/Blueprints/Items/Hatching/AntBuggyEggHatchData.AntBuggyEggHatchData"` |
| `GardenModifierType` | `EGardenModifierType` ([values](native-values.md#egardenmodifiertype)) | Native garden modifier supplied by the item | `{enum = "Duration"}` |
| `GardenModifierValue` | `float` | Value of that garden modifier | `0.1` |
| `SpoilData` | `FSpoilData` | Spoilage state, result, sound and timing | [Example](#example-spoildata) |
| `ThrowData` | `FThrowData` | Throwing behavior and impact settings | [Example](#example-throwdata) |
| `PowerData` | `FItemPowerData` | Power use, charges and conversion rules | [Example](#example-powerdata) |
| `InspectData` | `FInspectData` | Model, material and conversation settings for item inspection | [Example](#example-inspectdata) |
| `GlidingData` | `FGlidingData` | Glider movement and stamina settings | [Example](#example-glidingdata) |
| `PlacementData` | `FPlacementData` | Playgrounds availability, category and placement settings | [Example](#example-placementdata) |
| `SensingData` | `FSensingData` | Periodic sensing sound-event settings | [Example](#example-sensingdata) |
| `StorageData` | `FStorageData` | Visual override used when stored | [Example](#example-storagedata) |
| `bCanZipUp` | `bool` | Enables upward zipline travel with the ascender item | `true` |
| `ResourceCategory` | `FGameplayTagContainer` | Resource-category tags used by native systems | `{unreal = "(GameplayTags=((TagName=\"Resource.Natural\")))"}` |
| `Tags` | `FGameplayTagContainer` | Other gameplay tags carried by the item | `{unreal = "(GameplayTags=((TagName=\"Faction.Moth\")))"}` |
| `TelemetryTag` | `FGameplayTag` | Native telemetry classification tag | `{tag = "None"}` |
| `WaveSpawnWeight` | `int32` | Weight used when selecting items for wave spawning | `3` |
| `PickupAudio` | `TSoftObjectPtr<USoundCue>` | Sound used when picking up the item | `"/Game/Audio/Sfx/Item/Quest/Key/S_UI_Loot_Cue.S_UI_Loot_Cue"` |
| `AudioData` | `TSoftObjectPtr<UCharacterAudioData>` | Character-audio data override | `"/Game/Audio/_Settings/DataAssets/Armor/da_armor_ant.da_armor_ant"` |
| `InteractAnimType` | `EInteractAnimType` ([values](native-values.md#einteractanimtype)) | Animation type used for item interactions | `{enum = "Pickup"}` |
| `bDropsOnDeath` | `bool` | Allows the item to drop on death | `true` |

<a id="example-unlockrecipes"></a>

### Example: UnlockRecipes

```lua
UnlockRecipes = {
    array = {
        {
            handle = {table = "/Game/Blueprints/Items/Table_BuildingRecipes.Table_BuildingRecipes", row = "StatueKoi"},
        },
    },
},
```

<a id="example-newresearchunlockrecipes"></a>

### Example: NewResearchUnlockRecipes

```lua
NewResearchUnlockRecipes = {
    array = {
        {
            handle = {table = "/Game/Blueprints/Items/Table_BuildingRecipes.Table_BuildingRecipes", row = "TrapEMP"},
        },
    },
},
```

<a id="example-techtreeunlocks"></a>

### Example: TechTreeUnlocks

```lua
TechTreeUnlocks = {
    array = {{handle = {table = "/Game/Blueprints/Items/Table_TechTrees.Table_TechTrees", row = "PondTechTree"}}},
},
```

<a id="example-enhancementtagupdates"></a>

### Example: EnhancementTagUpdates

```lua
EnhancementTagUpdates = {array = {{struct = {From = {tag = "WeaponUpgrade.Default"}, To = {tag = "WeaponUpgrade.Special"}}}}},
```

<a id="example-playerequippedactorpropreplacement"></a>

### Example: PlayerEquippedActorPropReplacement

```lua
PlayerEquippedActorPropReplacement = {
    unreal = "((\"/Game/Blueprints/Items/Equippable/BP_Equippable_Canteen.BP_Equippable_Canteen_C\",\"/Game/Blueprints/Items/Props/BP_Prop_Canteen.BP_Prop_Canteen_C\"))",
},
```

<a id="example-customequippedactors"></a>

### Example: CustomEquippedActors

```lua
CustomEquippedActors = {
    array = {
        {
            struct = {
                CharacterType = {tag = "Stats.Creatures.Spider.Broodmother"},
                EquippedActor = "/Game/Releases/Release_0_3_0/Blueprints/Items/Equippable/Pet/BP_Equippable_Broodmother_Equipment_Saddle.BP_Equippable_Broodmother_Equipment_Saddle_C",
            },
        },
    },
},
```

<a id="example-armorattachdata"></a>

### Example: ArmorAttachData

```lua
ArmorAttachData = {
    struct = {
        ArmorAttachActor = "/Game/Art/Characters/Clothing/Head_FireFly_Lantern/BP_Head_FireFly_Lantern_Light.BP_Head_FireFly_Lantern_Light_C",
        ArmorAttachSocket = "Head_Socket",
    },
},
```

<a id="example-firstpersonarmorattachdata"></a>

### Example: FirstPersonArmorAttachData

```lua
FirstPersonArmorAttachData = {
    struct = {
        ArmorAttachActor = "/Game/Art/Characters/Clothing/Head_FireFly_Lantern/BP_Head_FireFly_Lantern_Light_1P.BP_Head_FireFly_Lantern_Light_1P_C",
        ArmorAttachSocket = "Camera_Socket",
    },
},
```

<a id="example-equippabledata"></a>

### Example: EquippableData

```lua
EquippableData = {
    struct = {
        EquipAudio = "/Game/Audio/Sfx/Item/_Shared/Equip/Equip_Foley_Axe_Cue.Equip_Foley_Axe_Cue",
        EquipAnim = "None",
        Durability = 0.0,
        FlatDamageReduction = 0.0,
        PercentageDamageReduction = 0.0,
        StatusEffects = {array = {{unreal = "()"}}},
        HiddenStatusEffects = {array = {{unreal = "()"}}},
        RepairRecipe = {
            array = {
                {
                    struct = {
                        Type = {enum = "Item"},
                        Item = {handle = {table = "/Game/Blueprints/Items/Table_AllItems.Table_AllItems", row = "Sap"}},
                        ItemCount = 1,
                        bShowCount = true,
                    },
                },
            },
        },
        HairType = {tag = "None"},
        RandomEffectType = {enum = "None"},
        DisablesThirdPersonShadowCastingInFirstPerson = false,
        MorphTargetData = {array = {{struct = {MorphTargetName = "BackPack_Adjustment", Value = 0.0}}}},
    },
},
```

<a id="example-blockanim"></a>

### Example: BlockAnim

```lua
BlockAnim = "/Game/Art/Characters/Player_Male01/Animation/Combat/AM_Player_Character_Block_1H.AM_Player_Character_Block_1H",
```

<a id="example-alternateattackcombodata"></a>

### Example: AlternateAttackComboData

```lua
AlternateAttackComboData = {
    struct = {
        Attacks = {array = {{handle = {table = "/Game/Blueprints/Attacks/ItemAttacks.ItemAttacks", row = "AxeAlt"}}}},
        bLoop = false,
        ScalingType = {tag = "None"},
    },
},
```

<a id="example-swimmingattackcombodata"></a>

### Example: SwimmingAttackComboData

```lua
SwimmingAttackComboData = {
    struct = {
        Attacks = {
            array = {{handle = {table = "/Game/Blueprints/Attacks/AllAttacks.AllAttacks", row = "ShovelSwimming"}}},
        },
        bLoop = false,
        ScalingType = {tag = "None"},
    },
},
```

<a id="example-ammoattackdata"></a>

### Example: AmmoAttackData

```lua
AmmoAttackData = {
    array = {
        {
            struct = {
                AmmoItem = {handle = {table = "/Game/Blueprints/Items/Table_AllItems.Table_AllItems", row = "ArrowUnderwater"}},
                Attack = {
                    handle = {
                        table = "/Game/Releases/Release_0_5_0/Blueprints/Attacks/ItemAttacks_Summer.ItemAttacks_Summer",
                        row = "HarpoonArrowUnderwater",
                    },
                },
            },
        },
    },
},
```

<a id="example-consumabledata"></a>

### Example: ConsumableData

```lua
ConsumableData = {
    array = {{handle = {table = "/Game/Blueprints/Items/Table_Consumables.Table_Consumables", row = "FoodTiny"}}},
},
```

<a id="example-haulingdata"></a>

### Example: HaulingData

```lua
HaulingData = {
    struct = {
        HaulingSocket = {enum = "Log"},
        MaxHaulCount = 5,
        StackHeight = 15.0,
        bRequiresFullHaulingCapacity = false,
        OverrideHaulingIcon = "None",
        StartHaulingStatusEffects = {array = {{unreal = "()"}}},
        StopHaulingStatusEffects = {array = {{unreal = "()"}}},
        DangerThresholdTags = {unreal = "(GameplayTags=())"},
    },
},
```

<a id="example-processingoptions"></a>

### Example: ProcessingOptions

```lua
ProcessingOptions = {
    array = {
        {
            struct = {
                ProcessingType = {tag = "ItemProcessing.Drying"},
                ResultItem = {handle = {table = "/Game/Blueprints/Items/Table_AllItems.Table_AllItems", row = "Fabric"}},
                ResultItemCount = 1,
            },
        },
    },
},
```

<a id="example-spoildata"></a>

### Example: SpoilData

```lua
SpoilData = {
    struct = {
        SpoilState = {enum = "None"},
        SpoiledResultItem = {unreal = "()"},
        SpoilSFX = "None",
        bOverrideGlobalSpoilingTime = false,
        SpoilingTimeInHoursOverride = 36.0,
        bOnlySpoilWhenPlayerOwned = false,
    },
},
```

<a id="example-throwdata"></a>

### Example: ThrowData

```lua
ThrowData = {
    struct = {
        bCanThrow = true,
        bCanThrowUnderWater = true,
        AimAdditionalPitchAngle = 0.0,
        bAddThrowerVelocity = true,
        bRotateToVelocity = false,
        BaseRotationAngle = 0.0,
        SpawnOffset = {struct = {X = 0.0, Y = 0.0, Z = -25.0}},
        GravityCounteractMultiplier = 0.0,
        bDestroyOnAttack = false,
        bDestroyOnDelay = false,
        ThrowAttackType = {enum = "Impact"},
        ThrowSpeedMultiplier = 1.0,
        ThrowSpeedMultiplierInWater = 2.5,
        AttackDelay = 0.0,
        OverrideImpactAttack = {unreal = "()"},
        ImpactType = {tag = "None"},
        ThrowAnim = "None",
    },
},
```

<a id="example-powerdata"></a>

### Example: PowerData

```lua
PowerData = {
    struct = {
        UsesPower = true,
        AlwaysOn = true,
        bConsumesPowerDuringRest = false,
        bCanBeUsedInWater = true,
        UsesPowerType = {tag = "None"},
        PowerConversions = {
            array = {{struct = {From = {tag = "Power.Liquid.Water.Dirty"}, To = {tag = "Power.Liquid.Water.Clean"}}}},
        },
        ProvidesPower = {tag = "None"},
        TotalPowerTimeInHours = 1.0,
        TotalCharges = 0.0,
        ChargingAnimType = {enum = "None"},
    },
},
```

<a id="example-inspectdata"></a>

### Example: InspectData

```lua
InspectData = {
    struct = {
        InspectModelOverrideSoft = "None",
        InspectStaticMeshOverrideSoft = "None",
        InspectSkeletalMeshOverrideSoft = "None",
        InspectModel2DTextureOverrideSoft = "None",
        InspectMaterialsOverride = {array = {"/Game/Art/Items/Weapons/Torch01/MI_Torch_Sap.MI_Torch_Sap"}},
        ModelScale = 1.0,
        Conversation = {unreal = "(ID=00000000000000000000000000000000,ConversationAsset=None)"},
        ConversationStartNode = 0,
        bUseConversationAsInspectDescription = true,
        InspectKeyItemOnPickup = true,
        bAllowYRotation = true,
        bShowSkyLight = false,
    },
},
```

<a id="example-glidingdata"></a>

### Example: GlidingData

```lua
GlidingData = {
    struct = {
        Style = {enum = "None"},
        StaminaDrainPerSecond = 1.5,
        ForwardAcceleration = 500.0,
        MaxForwardVelocity = 800.0,
        DescendSpeed = 150.0,
        DescendDrag = 0.8,
        LiftAcceleration = 0.0,
        bUseWhileSwimming = false,
    },
},
```

<a id="example-placementdata"></a>

### Example: PlacementData

```lua
PlacementData = {
    struct = {
        bPermitForUGC = true,
        bHasUGCInteractions = false,
        MonthToUnlockForUGC = {enum = "None"},
        UGCSubcategoryTag = {tag = "None"},
        SubcategoryOrderPriority = 2147483647,
        bRequiresFoundersPackForUGC = false,
        Actor = "None",
        ActorFlipped = "None",
        ActorWall = "None",
        ActorCeiling = "None",
        ActorWallVisualRotator = {struct = {Pitch = 0.0, Yaw = 0.0, Roll = 0.0}},
        SlotType = {enum = "None"},
        bUseAlternateSlotType = true,
        AlternateSlotType = {enum = "Cell"},
        EmbedMode = {enum = "None"},
        bPlaceAtPlayerRotation = true,
        bPermitExtraRotationAxes = true,
        bPermitRescaling = true,
        bNoYaw = false,
        RandomRotateIncrement = 0.0,
        RotationOffset = 0.0,
        BuoyantPlacement = {enum = "None"},
        TerrainConform = {enum = "MatchTerrain"},
        MaxSlope = 360.0,
        OverridePlacementDistance = 0.0,
        PlacementOriginOffset = {struct = {X = 0.0, Y = 0.0, Z = 0.0}},
        AttachedPlacementOffset = {struct = {X = 0.0, Y = 0.0, Z = 0.0}},
        bDoOverrideAllowedWallNormal = false,
        OverrideAllowedWallNormal = {unreal = "(LowerBound=(Type=Open,Value=0.0),UpperBound=(Type=Open,Value=0.0))"},
        DefaultScale = 1.0,
        SubsequentBuilding = {unreal = "()"},
    },
},
```

<a id="example-sensingdata"></a>

### Example: SensingData

```lua
SensingData = {struct = {SoundEventPeriod = -1.0, PeriodicSoundEventIntensity = 0.0, PeriodicSoundEventRange = 0.0}},
```

<a id="example-storagedata"></a>

### Example: StorageData

```lua
StorageData = {struct = {MeshToDisplayWhenStored = "/Game/Art/World/ZN01_Grass/Weeds/SM_Weed_Log_B.SM_Weed_Log_B"}},
```

## ArmorAttachData members

The field path includes `ArmorAttachData.`, for example:

```lua
["ArmorAttachData.ArmorAttachActor"] = "/Game/Art/Characters/Clothing/Head_FireFly_Lantern/BP_Head_FireFly_Lantern_Light.BP_Head_FireFly_Lantern_Light_C",
```

| Field | Native type | Meaning | Lua example |
| --- | --- | --- | --- |
| `ArmorAttachData.ArmorAttachActor` | `TSoftClassPtr<AActor>` | Actor class attached for the armor visual | [Example](#example-armorattachdata-armorattachactor) |
| `ArmorAttachData.ArmorAttachSocket` | `FName` | Socket receiving that armor actor | `"Head_Socket"` |

<a id="example-armorattachdata-armorattachactor"></a>

### Example: ArmorAttachData.ArmorAttachActor

```lua
["ArmorAttachData.ArmorAttachActor"] = "/Game/Art/Characters/Clothing/Head_FireFly_Lantern/BP_Head_FireFly_Lantern_Light.BP_Head_FireFly_Lantern_Light_C",
```

## FirstPersonArmorAttachData members

The field path includes `FirstPersonArmorAttachData.`, for example:

```lua
["FirstPersonArmorAttachData.ArmorAttachActor"] = "/Game/Art/Characters/Clothing/Head_FireFly_Lantern/BP_Head_FireFly_Lantern_Light_1P.BP_Head_FireFly_Lantern_Light_1P_C",
```

| Field | Native type | Meaning | Lua example |
| --- | --- | --- | --- |
| `FirstPersonArmorAttachData.ArmorAttachActor` | `TSoftClassPtr<AActor>` | Actor class attached for the armor visual | [Example](#example-firstpersonarmorattachdata-armorattachactor) |
| `FirstPersonArmorAttachData.ArmorAttachSocket` | `FName` | Socket receiving that armor actor | `"Camera_Socket"` |

<a id="example-firstpersonarmorattachdata-armorattachactor"></a>

### Example: FirstPersonArmorAttachData.ArmorAttachActor

```lua
["FirstPersonArmorAttachData.ArmorAttachActor"] = "/Game/Art/Characters/Clothing/Head_FireFly_Lantern/BP_Head_FireFly_Lantern_Light_1P.BP_Head_FireFly_Lantern_Light_1P_C",
```

## EquippableData members

The field path includes `EquippableData.`, for example:

```lua
["EquippableData.EquipAudio"] = "/Game/Audio/Sfx/Item/_Shared/Equip/Equip_Foley_Bow_Cue.Equip_Foley_Bow_Cue",
```

| Field | Native type | Meaning | Lua example |
| --- | --- | --- | --- |
| `EquippableData.EquipAudio` | `TSoftObjectPtr<USoundCue>` | Sound played when equipped | `"/Game/Audio/Sfx/Item/_Shared/Equip/Equip_Foley_Bow_Cue.Equip_Foley_Bow_Cue"` |
| `EquippableData.EquipAnim` | `TSoftObjectPtr<UAnimMontage>` | Character animation used when equipped | [Example](#example-equippabledata-equipanim) |
| `EquippableData.Durability` | `float` | Maximum item durability | `60.0` |
| `EquippableData.FlatDamageReduction` | `float` | Flat armor damage reduction | `3.0` |
| `EquippableData.PercentageDamageReduction` | `float` | Proportional armor damage reduction | `0.5` |
| `EquippableData.StatusEffects` | `TArray<FDataTableRowHandle>` | Visible status effects supplied while equipped | [Example](#example-equippabledata-statuseffects) |
| `EquippableData.HiddenStatusEffects` | `TArray<FDataTableRowHandle>` | Equipped status effects omitted from normal effect details | [Example](#example-equippabledata-hiddenstatuseffects) |
| `EquippableData.RepairRecipe` | `TArray<FRecipeRequirements>` ([members](native-values.md#freciperequirements)) | Requirements consumed by repair | [Example](#example-equippabledata-repairrecipe) |
| `EquippableData.HairType` | `FGameplayTag` | Hair-variation tag selected by this equipment | `{tag = "Apperance.Hair.Bee"}` |
| `EquippableData.RandomEffectType` | `ERandomEffectType` ([values](native-values.md#erandomeffecttype)) | Native random-effect selection mode | `{enum = "None"}` |
| `EquippableData.DisablesThirdPersonShadowCastingInFirstPerson` | `bool` | Suppresses the third-person shadow in first-person view | `true` |
| `EquippableData.MorphTargetData` | `TArray<FMorphTargetDatum>` ([members](native-values.md#fmorphtargetdatum)) | Morph-target names and weights applied by the equipment | `{array = {{struct = {MorphTargetName = "BackPack_Adjustment", Value = -0.5}}}}` |

<a id="example-equippabledata-equipanim"></a>

### Example: EquippableData.EquipAnim

```lua
["EquippableData.EquipAnim"] = "/Game/Art/Characters/Player_Male01/Animation/Idles/AM_Player_Character_Equip_1H.AM_Player_Character_Equip_1H",
```

<a id="example-equippabledata-statuseffects"></a>

### Example: EquippableData.StatusEffects

```lua
["EquippableData.StatusEffects"] = {
    array = {{handle = {table = "/Game/_Dev/DataTables/DT_StatusEffects.DT_StatusEffects", row = "PetMountable"}}},
},
```

<a id="example-equippabledata-hiddenstatuseffects"></a>

### Example: EquippableData.HiddenStatusEffects

```lua
["EquippableData.HiddenStatusEffects"] = {
    array = {
        {
            handle = {table = "/Game/Blueprints/Attacks/Table_StatusEffects.Table_StatusEffects", row = "BeeBowStun"},
        },
    },
},
```

<a id="example-equippabledata-repairrecipe"></a>

### Example: EquippableData.RepairRecipe

```lua
["EquippableData.RepairRecipe"] = {
    array = {
        {
            struct = {
                Type = {enum = "Item"},
                Item = {handle = {table = "/Game/Blueprints/Items/Table_AllItems.Table_AllItems", row = "Twig"}},
                ItemCount = 1,
                bShowCount = true,
            },
        },
    },
},
```

## AttackComboData members

The field path includes `AttackComboData.`, for example:

```lua
["AttackComboData.Attacks"] = {array = {{handle = {table = "/Game/Blueprints/Attacks/ItemAttacks.ItemAttacks", row = "Canteen"}}}},
```

| Field | Native type | Meaning | Lua example |
| --- | --- | --- | --- |
| `AttackComboData.Attacks` | `TArray<FDataTableRowHandle>` | Attack rows in sequence order | `{array = {{handle = {table = "/Game/Blueprints/Attacks/ItemAttacks.ItemAttacks", row = "Canteen"}}}}` |
| `AttackComboData.bLoop` | `bool` | Loops the attack sequence | `true` |
| `AttackComboData.ScalingType` | `FGameplayTag` | Attack-scaling tag | `{tag = "Combo.Standard"}` |


## AlternateAttackComboData members

The field path includes `AlternateAttackComboData.`, for example:

```lua
["AlternateAttackComboData.Attacks"] = {array = {{handle = {table = "/Game/Blueprints/Attacks/ItemAttacks.ItemAttacks", row = "AxeAlt"}}}},
```

| Field | Native type | Meaning | Lua example |
| --- | --- | --- | --- |
| `AlternateAttackComboData.Attacks` | `TArray<FDataTableRowHandle>` | Attack rows in sequence order | `{array = {{handle = {table = "/Game/Blueprints/Attacks/ItemAttacks.ItemAttacks", row = "AxeAlt"}}}}` |
| `AlternateAttackComboData.bLoop` | `bool` | Loops the attack sequence | `false` |
| `AlternateAttackComboData.ScalingType` | `FGameplayTag` | Attack-scaling tag | `{tag = "None"}` |


## SwimmingAttackComboData members

The field path includes `SwimmingAttackComboData.`, for example:

```lua
["SwimmingAttackComboData.Attacks"] = {
    array = {{handle = {table = "/Game/Blueprints/Attacks/AllAttacks.AllAttacks", row = "ShovelSwimming"}}},
},
```

| Field | Native type | Meaning | Lua example |
| --- | --- | --- | --- |
| `SwimmingAttackComboData.Attacks` | `TArray<FDataTableRowHandle>` | Attack rows in sequence order | [Example](#example-swimmingattackcombodata-attacks) |
| `SwimmingAttackComboData.bLoop` | `bool` | Loops the attack sequence | `false` |
| `SwimmingAttackComboData.ScalingType` | `FGameplayTag` | Attack-scaling tag | `{tag = "None"}` |

<a id="example-swimmingattackcombodata-attacks"></a>

### Example: SwimmingAttackComboData.Attacks

```lua
["SwimmingAttackComboData.Attacks"] = {
    array = {{handle = {table = "/Game/Blueprints/Attacks/AllAttacks.AllAttacks", row = "ShovelSwimming"}}},
},
```

## HaulingData members

The field path includes `HaulingData.`, for example:

```lua
["HaulingData.HaulingSocket"] = {enum = "Log"},
```

| Field | Native type | Meaning | Lua example |
| --- | --- | --- | --- |
| `HaulingData.HaulingSocket` | `ESocketName` ([values](native-values.md#esocketname)) | Socket used by hauled items | `{enum = "Log"}` |
| `HaulingData.MaxHaulCount` | `int32` | Maximum number of hauled items | `5` |
| `HaulingData.StackHeight` | `float` | Spacing between stacked hauled items | `5.0` |
| `HaulingData.bRequiresFullHaulingCapacity` | `bool` | Requires the full hauling capacity | `true` |
| `HaulingData.OverrideHaulingIcon` | `TSoftObjectPtr<UTexture>` | Icon override while hauling | `"/Game/_Augusta/UI/Images/T_UI_HUD_Egg_Buggy_Hatch.T_UI_HUD_Egg_Buggy_Hatch"` |
| `HaulingData.StartHaulingStatusEffects` | `TArray<FDataTableRowHandle>` | Effects applied when hauling starts | [Example](#example-haulingdata-starthaulingstatuseffects) |
| `HaulingData.StopHaulingStatusEffects` | `TArray<FDataTableRowHandle>` | Effects applied when hauling stops | [Example](#example-haulingdata-stophaulingstatuseffects) |
| `HaulingData.DangerThresholdTags` | `FGameplayTagContainer` | Threshold tags used by hauling danger logic | `{unreal = "(GameplayTags=((TagName=\"Stats.Creatures.Ladybug.Normal\")))"}` |

<a id="example-haulingdata-starthaulingstatuseffects"></a>

### Example: HaulingData.StartHaulingStatusEffects

```lua
["HaulingData.StartHaulingStatusEffects"] = {
    array = {
        {
            handle = {
                table = "/Game/_Dev/DataTables/DT_StatusEffects.DT_StatusEffects",
                row = "InfiniteProximityPotatoEggHaulingPerceptionRangeMultiplier",
            },
        },
    },
},
```

<a id="example-haulingdata-stophaulingstatuseffects"></a>

### Example: HaulingData.StopHaulingStatusEffects

```lua
["HaulingData.StopHaulingStatusEffects"] = {
    array = {
        {
            handle = {
                table = "/Game/_Dev/DataTables/DT_StatusEffects.DT_StatusEffects",
                row = "InfiniteProximityPotatoEggHaulingPerceptionRangeMultiplier",
            },
        },
    },
},
```

## SpoilData members

The field path includes `SpoilData.`, for example:

```lua
["SpoilData.SpoilState"] = {enum = "Unspoiled"},
```

| Field | Native type | Meaning | Lua example |
| --- | --- | --- | --- |
| `SpoilData.SpoilState` | `ESpoilState` ([values](native-values.md#espoilstate)) | Native spoilage state | `{enum = "Unspoiled"}` |
| `SpoilData.SpoiledResultItem` | `FDataTableRowHandle` | Item produced by spoilage | `{handle = {table = "/Game/Blueprints/Items/Table_AllItems.Table_AllItems", row = "FoodRotten"}}` |
| `SpoilData.SpoilSFX` | `TSoftObjectPtr<USoundCue>` | Sound played when the item spoils | `"/Game/Audio/Sfx/Item/Haulable/Eggs_Decay/Obj_Eggs_Decay_Rotten.Obj_Eggs_Decay_Rotten"` |
| `SpoilData.bOverrideGlobalSpoilingTime` | `bool` | Uses the item's own spoilage duration | `true` |
| `SpoilData.SpoilingTimeInHoursOverride` | `float` | Override spoilage duration in game hours | `36.0` |
| `SpoilData.bOnlySpoilWhenPlayerOwned` | `bool` | Runs spoilage only for player-owned items | `true` |


## ThrowData members

The field path includes `ThrowData.`, for example:

```lua
["ThrowData.bCanThrow"] = true,
```

| Field | Native type | Meaning | Lua example |
| --- | --- | --- | --- |
| `ThrowData.bCanThrow` | `bool` | Allows the item to be thrown | `true` |
| `ThrowData.bCanThrowUnderWater` | `bool` | Allows throwing underwater | `true` |
| `ThrowData.AimAdditionalPitchAngle` | `float` | Additional vertical aiming angle | `5.0` |
| `ThrowData.bAddThrowerVelocity` | `bool` | Adds the thrower's velocity to the throw | `true` |
| `ThrowData.bRotateToVelocity` | `bool` | Aligns the thrown item with its velocity | `true` |
| `ThrowData.BaseRotationAngle` | `float` | Initial rotation angle for throwing | `90.0` |
| `ThrowData.SpawnOffset` | `FVector` | Offset from the thrower's spawn position | `{struct = {X = -5.0, Y = 0.0, Z = 0.0}}` |
| `ThrowData.GravityCounteractMultiplier` | `float` | Gravity compensation for the thrown item | `0.0` |
| `ThrowData.bDestroyOnAttack` | `bool` | Destroys the thrown item on its attack | `true` |
| `ThrowData.bDestroyOnDelay` | `bool` | Uses delayed destruction after throwing | `true` |
| `ThrowData.ThrowAttackType` | `EThrowAttackType` ([values](native-values.md#ethrowattacktype)) | Native thrown-attack mode | `{enum = "Time"}` |
| `ThrowData.ThrowSpeedMultiplier` | `float` | Throw-speed multiplier | `1.0` |
| `ThrowData.ThrowSpeedMultiplierInWater` | `float` | Throw-speed multiplier underwater | `1.0` |
| `ThrowData.AttackDelay` | `float` | Delay before the thrown attack becomes active | `3.0` |
| `ThrowData.OverrideImpactAttack` | `FDataTableRowHandle` | Attack row overriding the item's impact attack | `{handle = {table = "/Game/Blueprints/Attacks/ItemAttacks.ItemAttacks", row = "Bomb"}}` |
| `ThrowData.ImpactType` | `FGameplayTag` | Impact classification tag | `{tag = "ThrowImpact"}` |
| `ThrowData.ThrowAnim` | `TSoftObjectPtr<UAnimMontage>` | Animation montage used for the throw | [Example](#example-throwdata-throwanim) |

<a id="example-throwdata-throwanim"></a>

### Example: ThrowData.ThrowAnim

```lua
["ThrowData.ThrowAnim"] = "/Game/Art/Characters/Player_Male01/Animation/Combat/AM_Player_Character_Throw_1H.AM_Player_Character_Throw_1H",
```

## PowerData members

The field path includes `PowerData.`, for example:

```lua
["PowerData.UsesPower"] = true,
```

| Field | Native type | Meaning | Lua example |
| --- | --- | --- | --- |
| `PowerData.UsesPower` | `bool` | Enables power consumption | `true` |
| `PowerData.AlwaysOn` | `bool` | Keeps the powered item on | `true` |
| `PowerData.bConsumesPowerDuringRest` | `bool` | Continues consuming power during rest | `false` |
| `PowerData.bCanBeUsedInWater` | `bool` | Allows the powered item to work in water | `true` |
| `PowerData.UsesPowerType` | `FGameplayTag` | Power-type tag consumed by the item | `{tag = "Power.Liquid"}` |
| `PowerData.PowerConversions` | `TArray<FItemPowerConversion>` ([members](native-values.md#fitempowerconversion)) | Input/output power-tag conversions | [Example](#example-powerdata-powerconversions) |
| `PowerData.ProvidesPower` | `FGameplayTag` | Power-type tag supplied by the item | `{tag = "None"}` |
| `PowerData.TotalPowerTimeInHours` | `float` | Power duration in game hours | `8.0` |
| `PowerData.TotalCharges` | `float` | Charge capacity | `2.0` |
| `PowerData.ChargingAnimType` | `EInteractAnimType` ([values](native-values.md#einteractanimtype)) | Animation type used while charging | `{enum = "Scoop"}` |

<a id="example-powerdata-powerconversions"></a>

### Example: PowerData.PowerConversions

```lua
["PowerData.PowerConversions"] = {
    array = {{struct = {From = {tag = "Power.Liquid.Water.Dirty"}, To = {tag = "Power.Liquid.Water.Clean"}}}},
},
```

## InspectData members

The field path includes `InspectData.`, for example:

```lua
["InspectData.InspectModelOverrideSoft"] = "/Game/Art/Creatures/Grub01/Mesh/BP_Grub_Bestiary.BP_Grub_Bestiary_C",
```

| Field | Native type | Meaning | Lua example |
| --- | --- | --- | --- |
| `InspectData.InspectModelOverrideSoft` | `TSoftClassPtr<AActor>` | Actor class used for the inspect model | `"/Game/Art/Creatures/Grub01/Mesh/BP_Grub_Bestiary.BP_Grub_Bestiary_C"` |
| `InspectData.InspectStaticMeshOverrideSoft` | `TSoftObjectPtr<UStaticMesh>` | Static mesh used for the inspect model | `"/Game/Art/Creatures/Mite01/SM_Mite01.SM_Mite01"` |
| `InspectData.InspectSkeletalMeshOverrideSoft` | `TSoftObjectPtr<USkeletalMesh>` | Skeletal mesh used for the inspect model | `"/Game/_Augusta/Art/Items/Equipable/SCAB2000/SK_SCAB2000_Max_01.SK_SCAB2000_Max_01"` |
| `InspectData.InspectModel2DTextureOverrideSoft` | `TSoftObjectPtr<UTexture>` | Texture used for a 2D inspect preview | `"/Game/Art/World/Misc/POI_LocationImages/POI_MIXR.POI_MIXR"` |
| `InspectData.InspectMaterialsOverride` | `TArray<TSoftObjectPtr<UMaterialInterface>>` | Inspect-model materials in slot order | `{array = {"/Game/Art/Items/Food/Spicy_Candy_Chunk/MI_Spicy_Candy_Chunk.MI_Spicy_Candy_Chunk"}}` |
| `InspectData.ModelScale` | `float` | Camera framing for the inspect preview | `1.0` |
| `InspectData.Conversation` | `FConversationReference` | Conversation reference used during inspection | `{unreal = "(ID=95E3A72D620E4CE896B013B0FB2A8065,ConversationAsset=None)"}` |
| `InspectData.ConversationStartNode` | `int32` | Starting node in that inspect conversation | `0` |
| `InspectData.bUseConversationAsInspectDescription` | `bool` | Uses conversation text as the inspect description | `true` |
| `InspectData.InspectKeyItemOnPickup` | `bool` | Opens inspection when this key item is picked up | `true` |
| `InspectData.bAllowYRotation` | `bool` | Allows the inspect model to rotate around Y | `true` |
| `InspectData.bShowSkyLight` | `bool` | Enables the inspect skylight | `false` |


## GlidingData members

The field path includes `GlidingData.`, for example:

```lua
["GlidingData.Style"] = {enum = "FallingSlowly"},
```

| Field | Native type | Meaning | Lua example |
| --- | --- | --- | --- |
| `GlidingData.Style` | `EGlidingStyle` ([values](native-values.md#eglidingstyle)) | Native gliding style | `{enum = "FallingSlowly"}` |
| `GlidingData.StaminaDrainPerSecond` | `float` | Stamina consumed per second of gliding | `1.5` |
| `GlidingData.ForwardAcceleration` | `float` | Forward acceleration while gliding | `500.0` |
| `GlidingData.MaxForwardVelocity` | `float` | Maximum forward gliding speed | `800.0` |
| `GlidingData.DescendSpeed` | `float` | Downward gliding speed | `150.0` |
| `GlidingData.DescendDrag` | `float` | Drag applied while descending | `0.8` |
| `GlidingData.LiftAcceleration` | `float` | Upward acceleration while gliding | `0.0` |
| `GlidingData.bUseWhileSwimming` | `bool` | Allows use while swimming | `false` |


## PlacementData members

The field path includes `PlacementData.`, for example:

```lua
["PlacementData.bPermitForUGC"] = true,
```

| Field | Native type | Meaning | Lua example |
| --- | --- | --- | --- |
| `PlacementData.bPermitForUGC` | `bool` | Makes the item available to Playgrounds placement | `true` |
| `PlacementData.bHasUGCInteractions` | `bool` | Marks the placed actor as having Playgrounds interactions | `false` |
| `PlacementData.MonthToUnlockForUGC` | `EPlacementDataMonthUnlock` ([values](native-values.md#eplacementdatamonthunlock)) | Native month-based Playgrounds unlock setting | `{enum = "None"}` |
| `PlacementData.UGCSubcategoryTag` | `FGameplayTag` | Category tag used by the Playgrounds catalog | `{tag = "Category.ActorPlacement.BuildingGrid.Equippables.Head"}` |
| `PlacementData.SubcategoryOrderPriority` | `int32` | Catalog priority within that category, lowest first | `2147483647` |
| `PlacementData.bRequiresFoundersPackForUGC` | `bool` | Requires the Founders Pack for Playgrounds availability | `false` |
| `PlacementData.Actor` | `TSoftClassPtr<AActor>` | Actor class used for ordinary placement | `"/Game/Blueprints/Items/World/BP_World_Web.BP_World_Web_C"` |
| `PlacementData.ActorFlipped` | `TSoftClassPtr<AActor>` | Actor class for the flipped placement variant | `"None"` |
| `PlacementData.ActorWall` | `TSoftClassPtr<AActor>` | Actor class for the wall placement variant | `"None"` |
| `PlacementData.ActorCeiling` | `TSoftClassPtr<AActor>` | Actor class for the ceiling placement variant | `"None"` |
| `PlacementData.ActorWallVisualRotator` | `FRotator` | Visual rotation of the wall placement variant | `{struct = {Pitch = 0.0, Yaw = 0.0, Roll = 0.0}}` |
| `PlacementData.SlotType` | `EBuildingSlotType` ([values](native-values.md#ebuildingslottype)) | Native placement slot type | `{enum = "None"}` |
| `PlacementData.bUseAlternateSlotType` | `bool` | Uses the alternate placement slot type | `true` |
| `PlacementData.AlternateSlotType` | `EBuildingSlotType` ([values](native-values.md#ebuildingslottype)) | Alternate placement slot type | `{enum = "Cell"}` |
| `PlacementData.EmbedMode` | `EBuildingGroundEmbedMode` ([values](native-values.md#ebuildinggroundembedmode)) | Native ground-embedding mode | `{enum = "None"}` |
| `PlacementData.bPlaceAtPlayerRotation` | `bool` | Uses the player's rotation for placement | `true` |
| `PlacementData.bPermitExtraRotationAxes` | `bool` | Allows extra rotation axes during placement | `true` |
| `PlacementData.bPermitRescaling` | `bool` | Allows resizing during placement | `true` |
| `PlacementData.bNoYaw` | `bool` | Suppresses yaw rotation during placement | `false` |
| `PlacementData.RandomRotateIncrement` | `float` | Step size for random placement rotation | `0.0` |
| `PlacementData.RotationOffset` | `float` | Additional placement rotation | `0.0` |
| `PlacementData.BuoyantPlacement` | `EBuildingBuoyantPlacementMode` ([values](native-values.md#ebuildingbuoyantplacementmode)) | Native buoyant-placement mode | `{enum = "None"}` |
| `PlacementData.TerrainConform` | `EBuildingTerrainConformMode` ([values](native-values.md#ebuildingterrainconformmode)) | How the placement conforms to terrain | `{enum = "MatchTerrain"}` |
| `PlacementData.MaxSlope` | `float` | Maximum placement slope | `20.0` |
| `PlacementData.OverridePlacementDistance` | `float` | Override distance used by placement | `0.0` |
| `PlacementData.PlacementOriginOffset` | `FVector` | Offset of the placement origin | `{struct = {X = 0.0, Y = 0.0, Z = 0.0}}` |
| `PlacementData.AttachedPlacementOffset` | `FVector` | Offset used for attached placement | `{struct = {X = 0.0, Y = 0.0, Z = 0.0}}` |
| `PlacementData.bDoOverrideAllowedWallNormal` | `bool` | Enables the custom allowed-wall-normal range | `false` |
| `PlacementData.OverrideAllowedWallNormal` | `FFloatRange` | Allowed range for wall-normal placement | `{unreal = "(LowerBound=(Type=Open,Value=0.0),UpperBound=(Type=Open,Value=0.0))"}` |
| `PlacementData.DefaultScale` | `float` | Initial scale of the placed actor | `1.0` |
| `PlacementData.SubsequentBuilding` | `FDataTableRowHandle` | Building row used for subsequent placement | `{unreal = "()"}` |


## SensingData members

The field path includes `SensingData.`, for example:

```lua
["SensingData.SoundEventPeriod"] = -1.0,
```

| Field | Native type | Meaning | Lua example |
| --- | --- | --- | --- |
| `SensingData.SoundEventPeriod` | `float` | Interval between periodic sensing sound events | `-1.0` |
| `SensingData.PeriodicSoundEventIntensity` | `float` | Intensity of each periodic sensing sound event | `0.0` |
| `SensingData.PeriodicSoundEventRange` | `float` | Range of each periodic sensing sound event | `0.0` |


## StorageData members

The field path includes `StorageData.`, for example:

```lua
["StorageData.MeshToDisplayWhenStored"] = "/Game/Art/World/ZN01_Grass/Weeds/SM_Weed_Log_B.SM_Weed_Log_B",
```

| Field | Native type | Meaning | Lua example |
| --- | --- | --- | --- |
| `StorageData.MeshToDisplayWhenStored` | `TSoftObjectPtr<UStaticMesh>` | Mesh used by stored-item visuals | `"/Game/Art/World/ZN01_Grass/Weeds/SM_Weed_Log_B.SM_Weed_Log_B"` |


<!-- {% endraw %} -->
