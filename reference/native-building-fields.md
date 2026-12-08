---
permalink: /native-building-fields.html
title: Native building fields
parent: Reference
nav_order: 2.82
---
<!-- {% raw %} -->

# Native building fields

Use these assignments in a `buildings` entry's `fields`, in `rows.fields`, or in `patches.set` targeting `BuildingsTable`

```lua
return {
    patches = {
        {table = "BuildingsTable", row = "Workbench", set = {
            CozinessContribution = 2,
            bShowCozinessInfoInUI = true,
        }},
    },
}
```

For a new building's model, components and placement class, see [Building entries](models.md#building-entry) and [Building parts](../examples/tutorial-walls.md)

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
| `LocalizedWildcardDisplayName` | `FLocString` | Alternative name used by wildcard text | `{text = "example.text"}` |
| `SearchableKeywords` | `TArray<FLocString>` | Additional localized search terms | `{array = {{text = "example.text"}}}` |
| `LocalizedDescription` | `FLocString` | Description shown in item details | `{text = "example.description"}` |
| `IconSoft` | `TSoftObjectPtr<UObject>` | UI icon asset | `"/Engine/EditorResources/S_Trigger.S_Trigger"` |
| `ModIconSoft` | `TSoftObjectPtr<UObject>` | Mod icon used with this row | `"/Game/UI/Images/System/T_UI_PetAphid.T_UI_PetAphid"` |
| `HudIcon` | `TSoftObjectPtr<UObject>` | Icon used for this row in the HUD | `"/Game/UI/Images/System/RaceMarkers/Materials/MI_UI_MM_Race_Start_Marker.MI_UI_MM_Race_Start_Marker"` |
| `Heat` | `int32` | Building contribution to base heat | `1` |
| `bBaseBuilding` | `bool` | Marks the row as a base-building piece | `true` |
| `WaveDamageScore` | `float` | Score assigned to damage against this building during a wave | `1.0` |
| `PlacementData` | `FPlacementData` | Actor variants, placement restrictions and Playgrounds settings | [Example](#example-placementdata) |
| `GridPlacementData` | `FGridPlacementData` | Diagonal variants and repeated grid-placement settings | [Example](#example-gridplacementdata) |
| `bShowHealthInfoInUI` | `bool` | Shows the building's health information in UI | `true` |
| `bShowCozinessInfoInUI` | `bool` | Shows the building's coziness information in UI | `true` |
| `CozinessContribution` | `int32` | Base contribution to nearby coziness | `5` |
| `CozinessAdditionalContribution` | `float` | Additional contribution used by the coziness calculation | `5.0` |
| `bCozinessStructural` | `bool` | Treats the piece as structural in coziness calculations | `true` |
| `ModelViewerMeshOverride` | `TSoftObjectPtr<UStaticMesh>` | Static mesh used by the building's model viewer | `"/Game/Art/Effects/Fog/Cube.Cube"` |
| `ModelViewerMaterialsOverride` | `TArray<TSoftObjectPtr<UMaterialInterface>>` | Replacement materials for the model-viewer mesh | `{array = {"/Game/Blueprints/UGC/Materials/MI_Racing_01.MI_Racing_01"}}` |
| `InspectModelOverrideSoft` | `TSoftClassPtr<AActor>` | Actor class used for the inspect model | `"/Game/Blueprints/Items/Buildings/BP_LogStorage_Inspect.BP_LogStorage_Inspect_C"` |
| `bModelViewerAddOverheadSpotlight` | `bool` | Adds overhead lighting in the model viewer | `true` |
| `ModelViewerYRotation` | `float` | Model-viewer rotation around Y, in degrees | `30.0` |
| `bModelViewerAutoRotate` | `bool` | Rotates the model automatically in the viewer | `true` |
| `bCanCollapse` | `bool` | Allows the building to collapse through the native support system | `true` |
| `PivotUpdateHistory` | `TArray<FBuildingPivotUpdate>` ([members](native-values.md#fbuildingpivotupdate)) | Versioned pivot changes used when updating saved buildings | [Example](#example-pivotupdatehistory) |
| `PlacementType` | `uint8` | Native placement-mode value, chosen from a compatible building template | `1` |
| `DevDisplayName` | `FString` | Development display name stored in the row | `"Example row"` |
| `DevDescription` | `FString` | Development description stored in the row | `"Example row"` |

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
        bPermitExtraRotationAxes = true,
        bPermitRescaling = true,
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

<a id="example-gridplacementdata"></a>

### Example: GridPlacementData

```lua
GridPlacementData = {
    struct = {
        ActorDiagonal = "None",
        ActorDiagonalFlipped = "None",
        bOverrideZoopAxes = true,
        bPermitZoopX = true,
        bPermitZoopY = true,
        bPermitZoopZ = false,
        bZoopAlternateRotationZ = false,
    },
},
```

<a id="example-pivotupdatehistory"></a>

### Example: PivotUpdateHistory

```lua
PivotUpdateHistory = {
    array = {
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
        },
    },
},
```

## PlacementData members

The field path includes `PlacementData.`, for example:

```lua
["PlacementData.bPermitForUGC"] = true,
```

| Field | Native type | Meaning | Lua example |
| --- | --- | --- | --- |
| `PlacementData.bPermitForUGC` | `bool` | Makes the item available to Playgrounds placement | `true` |
| `PlacementData.bHasUGCInteractions` | `bool` | Marks the placed actor as having Playgrounds interactions | `true` |
| `PlacementData.MonthToUnlockForUGC` | `EPlacementDataMonthUnlock` ([values](native-values.md#eplacementdatamonthunlock)) | Native month-based Playgrounds unlock setting | `{enum = "None"}` |
| `PlacementData.UGCSubcategoryTag` | `FGameplayTag` | Category tag used by the Playgrounds catalog | `{tag = "Category.ActorPlacement.Buildings.Floors"}` |
| `PlacementData.SubcategoryOrderPriority` | `int32` | Catalog priority within that category, lowest first | `2` |
| `PlacementData.bRequiresFoundersPackForUGC` | `bool` | Requires the Founders Pack for Playgrounds availability | `true` |
| `PlacementData.Actor` | `TSoftClassPtr<AActor>` | Actor class used for ordinary placement | `"/Game/_Dev/Items/Buildings/BP_AntNest.BP_AntNest_C"` |
| `PlacementData.ActorFlipped` | `TSoftClassPtr<AActor>` | Actor class for the flipped placement variant | `"/Game/Blueprints/Items/Buildings/BaseBuilding/BP_RoofCorner.BP_RoofCorner_C"` |
| `PlacementData.ActorWall` | `TSoftClassPtr<AActor>` | Actor class for the wall placement variant | `"/Game/Blueprints/Items/Buildings/BP_Sign.BP_Sign_C"` |
| `PlacementData.ActorCeiling` | `TSoftClassPtr<AActor>` | Actor class for the ceiling placement variant | `"/Game/Blueprints/Items/Buildings/BP_LabLightLED.BP_LabLightLED_C"` |
| `PlacementData.ActorWallVisualRotator` | `FRotator` | Visual rotation of the wall placement variant | `{struct = {Pitch = 90.0, Yaw = 0.0, Roll = 0.0}}` |
| `PlacementData.SlotType` | `EBuildingSlotType` ([values](native-values.md#ebuildingslottype)) | Native placement slot type | `{enum = "Wall"}` |
| `PlacementData.bUseAlternateSlotType` | `bool` | Uses the alternate placement slot type | `true` |
| `PlacementData.AlternateSlotType` | `EBuildingSlotType` ([values](native-values.md#ebuildingslottype)) | Alternate placement slot type | `{enum = "Cell"}` |
| `PlacementData.EmbedMode` | `EBuildingGroundEmbedMode` ([values](native-values.md#ebuildinggroundembedmode)) | Native ground-embedding mode | `{enum = "Permitted"}` |
| `PlacementData.bPlaceAtPlayerRotation` | `bool` | Uses the player's rotation for placement | `true` |
| `PlacementData.bPermitExtraRotationAxes` | `bool` | Allows extra rotation axes during placement | `true` |
| `PlacementData.bPermitRescaling` | `bool` | Allows resizing during placement | `true` |
| `PlacementData.bNoYaw` | `bool` | Suppresses yaw rotation during placement | `true` |
| `PlacementData.RandomRotateIncrement` | `float` | Step size for random placement rotation | `90.0` |
| `PlacementData.RotationOffset` | `float` | Additional placement rotation | `180.0` |
| `PlacementData.BuoyantPlacement` | `EBuildingBuoyantPlacementMode` ([values](native-values.md#ebuildingbuoyantplacementmode)) | Native buoyant-placement mode | `{enum = "Any"}` |
| `PlacementData.TerrainConform` | `EBuildingTerrainConformMode` ([values](native-values.md#ebuildingterrainconformmode)) | How the placement conforms to terrain | `{enum = "AlwaysLevel"}` |
| `PlacementData.MaxSlope` | `float` | Maximum placement slope | `20.0` |
| `PlacementData.OverridePlacementDistance` | `float` | Override distance used by placement | `800.0` |
| `PlacementData.PlacementOriginOffset` | `FVector` | Offset of the placement origin | `{struct = {X = 0.0, Y = 0.0, Z = -113.0}}` |
| `PlacementData.AttachedPlacementOffset` | `FVector` | Offset used for attached placement | `{struct = {X = 0.0, Y = 0.0, Z = 70.0}}` |
| `PlacementData.bDoOverrideAllowedWallNormal` | `bool` | Enables the custom allowed-wall-normal range | `true` |
| `PlacementData.OverrideAllowedWallNormal` | `FFloatRange` | Allowed range for wall-normal placement | `{unreal = "(LowerBound=(Type=Open,Value=0.0),UpperBound=(Type=Open,Value=0.0))"}` |
| `PlacementData.DefaultScale` | `float` | Initial scale of the placed actor | `1.0` |
| `PlacementData.SubsequentBuilding` | `FDataTableRowHandle` | Building row used for subsequent placement | [Example](#example-placementdata-subsequentbuilding) |

<a id="example-placementdata-subsequentbuilding"></a>

### Example: PlacementData.SubsequentBuilding

```lua
["PlacementData.SubsequentBuilding"] = {
    handle = {
        table = "/Game/Blueprints/Items/BuildingTables/Table_Buildings_UGC.Table_Buildings_UGC",
        row = "UGCRaceWaypointGate",
    },
},
```

## GridPlacementData members

The field path includes `GridPlacementData.`, for example:

```lua
["GridPlacementData.ActorDiagonal"] = "/Game/Blueprints/Items/Buildings/BP_Ladder45.BP_Ladder45_C",
```

| Field | Native type | Meaning | Lua example |
| --- | --- | --- | --- |
| `GridPlacementData.ActorDiagonal` | `TSoftClassPtr<AActor>` | Actor class for diagonal grid placement | `"/Game/Blueprints/Items/Buildings/BP_Ladder45.BP_Ladder45_C"` |
| `GridPlacementData.ActorDiagonalFlipped` | `TSoftClassPtr<AActor>` | Actor class for flipped diagonal grid placement | [Example](#example-gridplacementdata-actordiagonalflipped) |
| `GridPlacementData.bOverrideZoopAxes` | `bool` | Uses this row's repeated-placement axis settings | `true` |
| `GridPlacementData.bPermitZoopX` | `bool` | Allows repeated placement along the X axis | `true` |
| `GridPlacementData.bPermitZoopY` | `bool` | Allows repeated placement along the Y axis | `true` |
| `GridPlacementData.bPermitZoopZ` | `bool` | Allows repeated placement along the Z axis | `true` |
| `GridPlacementData.bZoopAlternateRotationZ` | `bool` | Alternates rotation while repeating along Z | `true` |

<a id="example-gridplacementdata-actordiagonalflipped"></a>

### Example: GridPlacementData.ActorDiagonalFlipped

```lua
["GridPlacementData.ActorDiagonalFlipped"] = "/Game/Blueprints/Items/Buildings/BaseBuilding/BP_Awning_Crow_45_Inverted.BP_Awning_Crow_45_Inverted_C",
```

<!-- {% endraw %} -->
