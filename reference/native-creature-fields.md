---
permalink: /native-creature-fields.html
title: Native creature-row fields
parent: Reference
nav_order: 2.83
---
<!-- {% raw %} -->

# Native creature-row fields

These are fields of `Table_CharacterData`, which holds creature names, placement, taming, pet and mount metadata. Use `rows.fields` or `patches.set` targeting `CharactersTable`

```lua
return {
    patches = {
        {table = "CharactersTable", row = "Ant_Worker_Brown", set = {
            SummoningFromWheelCooldownTime = 10,
            BuildingCapabilities = 7,
        }},
    },
}
```

Set health, movement and behavior through [creature classes and components](../advanced/tutorial-creatures.md#2-its-class). [Custom mounts](../advanced/tutorial-mount.md) covers saddles, hatching and evolution

`BuildingCapabilities` combines native flags: `1` permits placement, `2` relocation and `4` recycling. `7` permits all three. `MountStats` stores the native crafting, building, combat and traversal ratings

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
| `Icon` | `UObject*` | Creature icon asset | `"/Game/Blueprints/Items/Icons/ICO_Koi.ICO_Koi"` |
| `ModIcon` | `TSoftObjectPtr<UObject>` | Additional icon used to identify the modded item | `"/Game/UI/Images/System/T_UI_Mod_ORC.T_UI_Mod_ORC"` |
| `HudIcon` | `UObject*` | Icon used for this row in the HUD | `"/Game/Blueprints/Items/Icons/ICO_Temp.ICO_Temp"` |
| `CharacterName` | `FLocString` | Localized creature name | `{text = "example.text"}` |
| `CharacterTags` | `FGameplayTagContainer` | Tags that identify the creature to native filters | `{unreal = "(GameplayTags=((TagName=\"Stats.Player\")))"}` |
| `bTameable` | `bool` | Allows the creature to participate in the native taming system | `true` |
| `bNotifyOnTame` | `bool` | Raises the native taming notification when tamed | `true` |
| `TamingFood` | `TArray<FDataTableRowHandle>` | Item rows accepted as taming food | [Example](#example-tamingfood) |
| `PetPersonalities` | `TArray<FDataTableRowHandle>` | Personality rows available to pets of this creature type | [Example](#example-petpersonalities) |
| `ActivePetPassiveEffects` | `TArray<FDataTableRowHandle>` | Status effects supplied by an active pet | [Example](#example-activepetpassiveeffects) |
| `TamedAbilitiesDescription` | `FLocString` | Localized description of the tamed creature's abilities | `{text = "example.description"}` |
| `BestiaryItem` | `FDataTableRowHandle` | Item row for the creature's bestiary card | `{unreal = "()"}` |
| `PlacementData` | `FPlacementData` | Spawn actor class and shared placement settings | [Example](#example-placementdata) |
| `SpawnerCustomPropertyData` | `UCustomPropertyDataAsset*` | Additional property data supplied when spawning this creature | `"/Game/Design/CustomizablePropertyData/DefaultCreatureSpawnerData.DefaultCreatureSpawnerData"` |
| `SummoningFromWheelCooldownTime` | `float` | Cooldown in seconds for summoning from the wheel | `15.0` |
| `SummoningEQSRequest` | `UEQSRequest*` | Environment Query request used to find a summon position | `"/Game/_Dev/AI/EQS/Buggies/EQSRequest_BuggySummoning_Ant.EQSRequest_BuggySummoning_Ant"` |
| `SummoningUnderwaterEQSRequest` | `UEQSRequest*` | Environment Query request used for underwater summon positions | [Example](#example-summoningunderwatereqsrequest) |
| `TamedTeam` | `FDataTableRowHandle` | Team row for the tamed creature | `{handle = {table = "/Game/Blueprints/Table_Teams.Table_Teams", row = "SubjectV"}}` |
| `CombatTamedTeam` | `FDataTableRowHandle` | Team row used by the tamed creature in combat | `{handle = {table = "/Game/Blueprints/Table_Teams.Table_Teams", row = "SubjectV"}}` |
| `MountingRequiredEquippedItem` | `FDataTableRowHandle` | Equipment row required for mounting, such as a saddle | `{handle = {table = "/Game/Blueprints/Items/Table_AllItems.Table_AllItems", row = "AntSaddle"}}` |
| `MountStats` | `FMountStats` | Native crafting, building, combat and traversal ratings | `{struct = {Crafting = 2.0, Building = 2.0, Combat = 100.0, Traversal = 77.5}}` |
| `MountQuickSlot` | `TEnumAsByte<EMountQuickSlotType>` ([values](native-values.md#emountquickslottype)) | Quick-slot category used for this mount | `{enum = "ANY_ANT"}` |
| `BuildingCapabilities` | `uint8` | Mounted building actions: 1 place, 2 relocate and 4 recycle | `7` |
| `SpecificMountedInputMappingContext` | `UInputMappingContext*` | Enhanced Input mapping context used while riding this creature | `"/Game/_Augusta/Inputs/InputMappingContexts/IMC_Mounted_Spider.IMC_Mounted_Spider"` |

<a id="example-tamingfood"></a>

### Example: TamingFood

```lua
TamingFood = {
    array = {{handle = {table = "/Game/Blueprints/Items/Table_AllItems.Table_AllItems", row = "PlantSlurry"}}},
},
```

<a id="example-petpersonalities"></a>

### Example: PetPersonalities

```lua
PetPersonalities = {
    array = {
        {
            handle = {
                table = "/Game/Blueprints/DataTables/Table_PetPersonalities.Table_PetPersonalities",
                row = "Absentminded",
            },
        },
    },
},
```

<a id="example-activepetpassiveeffects"></a>

### Example: ActivePetPassiveEffects

```lua
ActivePetPassiveEffects = {
    array = {
        {
            handle = {table = "/Game/Blueprints/Attacks/Table_StatusEffects.Table_StatusEffects", row = "ArmorAntSet"},
        },
    },
},
```

<a id="example-placementdata"></a>

### Example: PlacementData

```lua
PlacementData = {
    struct = {
        bPermitForUGC = false,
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
        bPlaceAtPlayerRotation = false,
        bPermitExtraRotationAxes = false,
        bPermitRescaling = false,
        bNoYaw = false,
        RandomRotateIncrement = 0.0,
        RotationOffset = 0.0,
        BuoyantPlacement = {enum = "None"},
        TerrainConform = {enum = "MatchTerrain"},
        MaxSlope = 20.0,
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

<a id="example-summoningunderwatereqsrequest"></a>

### Example: SummoningUnderwaterEQSRequest

```lua
SummoningUnderwaterEQSRequest = "/Game/Releases/Release_0_5_0/AI/EQS/Buggies/EQSRequest_BuggySummoning_ToeBiter_Underwater.EQSRequest_BuggySummoning_ToeBiter_Underwater",
```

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
| `PlacementData.UGCSubcategoryTag` | `FGameplayTag` | Category tag used by the Playgrounds catalog | `{tag = "Category.ActorPlacement.BuildingGrid.Creatures.ORC"}` |
| `PlacementData.SubcategoryOrderPriority` | `int32` | Catalog priority within that category, lowest first | `2147483647` |
| `PlacementData.bRequiresFoundersPackForUGC` | `bool` | Requires the Founders Pack for Playgrounds availability | `false` |
| `PlacementData.Actor` | `TSoftClassPtr<AActor>` | Actor class used for ordinary placement | `"/Game/Blueprints/Creatures/Mant/BP_Mant.BP_Mant_C"` |
| `PlacementData.ActorFlipped` | `TSoftClassPtr<AActor>` | Actor class for the flipped placement variant | `"None"` |
| `PlacementData.ActorWall` | `TSoftClassPtr<AActor>` | Actor class for the wall placement variant | `"None"` |
| `PlacementData.ActorCeiling` | `TSoftClassPtr<AActor>` | Actor class for the ceiling placement variant | `"None"` |
| `PlacementData.ActorWallVisualRotator` | `FRotator` | Visual rotation of the wall placement variant | `{struct = {Pitch = 0.0, Yaw = 0.0, Roll = 0.0}}` |
| `PlacementData.SlotType` | `EBuildingSlotType` ([values](native-values.md#ebuildingslottype)) | Native placement slot type | `{enum = "None"}` |
| `PlacementData.bUseAlternateSlotType` | `bool` | Uses the alternate placement slot type | `true` |
| `PlacementData.AlternateSlotType` | `EBuildingSlotType` ([values](native-values.md#ebuildingslottype)) | Alternate placement slot type | `{enum = "Cell"}` |
| `PlacementData.EmbedMode` | `EBuildingGroundEmbedMode` ([values](native-values.md#ebuildinggroundembedmode)) | Native ground-embedding mode | `{enum = "None"}` |
| `PlacementData.bPlaceAtPlayerRotation` | `bool` | Uses the player's rotation for placement | `false` |
| `PlacementData.bPermitExtraRotationAxes` | `bool` | Allows extra rotation axes during placement | `false` |
| `PlacementData.bPermitRescaling` | `bool` | Allows resizing during placement | `false` |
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


## MountStats members

The field path includes `MountStats.`, for example:

```lua
["MountStats.Crafting"] = 2.0,
```

| Field | Native type | Meaning | Lua example |
| --- | --- | --- | --- |
| `MountStats.Crafting` | `float` | Crafting rating stored for the mount | `2.0` |
| `MountStats.Building` | `float` | Building rating stored for the mount | `2.0` |
| `MountStats.Combat` | `float` | Combat rating stored for the mount | `50.0` |
| `MountStats.Traversal` | `float` | Traversal rating stored for the mount | `50.0` |


<!-- {% endraw %} -->
