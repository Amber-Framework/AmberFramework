---
permalink: /tutorial-station-window.html
title: Authored station windows
parent: Advanced Modding
nav_order: 24.5
---
<!-- {% raw %} -->

# Authored station windows

Finished project: `ModSource/Tutorials/CustomStation` in the [Modder Kit](https://amber-framework.github.io/AmberFramework/files.html#AmberFramework-ModderKit.zip)

Custom Station Window adds a Lighting Station with four light presets, a brightness slider and a power switch. Its window uses the game's Ominent background, buttons, color swatches and slider. The layout and control events are editable Widget Blueprint assets

![The authored Lighting Station window](../assets/images/station-window.png)

## 1. The window

Create a Widget Blueprint with **Interaction Widget** as its parent. The example is `UI/WBP_Station`

An Interaction Widget belongs to the building that opened it. **Get Interactable Actor** returns that building, and **Handle Initialize** receives it when the native interaction opens the window. Use that actor to read or change the selected station

Open `WBP_Station` in the Widget Blueprint Editor. The title Text Block is named `HeaderText`, which lets the framework's `title` option find it. The Designer contains these game widgets:

| Widget | Game asset | Purpose |
| --- | --- | --- |
| `NativeBackground` | `UI/UI_PopupBG_Station` | Full-screen station frame |
| `Warm`, `Daylight`, `Cool`, `Firefly` | `UI/Buttons/UI_NormalButton` | Light presets |
| `SwatchWarm`, `SwatchDaylight`, `SwatchCool`, `SwatchFirefly` | `UI/Buttons/UI_ColorSwatchButton` | Preset colors |
| `Brightness` | `UI/Options/UI_LabeledSlider` | Light intensity |
| `Power` | `UI/Buttons/UI_NormalButton` | Power |
| `Close` | `UI/Buttons/UI_BottomButton` | Closing and Cancel shortcut |

Asset paths in this table start at `/Game/`. In the Graph, each preset follows this chain:

1. **On Normal Button Clicked**
2. **Get Interactable Actor**
3. **Find Component by Tag**, with **Point Light Component** selected and tag `StationLight`
4. **Cast to Point Light Component**
5. **Set Light Color**, with the button's color
6. **Refresh Lighting**, which updates the displayed state through the script

The slider's **On Value Changed Event** multiplies its value by `25000` and calls **Set Intensity** on the same light. Power calls **Toggle Visibility**. Both then call **Refresh Lighting**

The Close button calls **Close Window**, inherited from **Window Widget**. Its **Input Name** is `UICancel`, which supplies the key hint. The **Handle Key Event Chord** override uses **Does Chord Match Action Mapping** with `UICancel` to recognize the player's Cancel binding. A match calls **Close Window** and returns `true` to mark the input handled

The game owns window opening, input mode, cursor and closing. The window's Class Defaults expose those settings, including **Input Mode**, **Hides HUD** and **Cache on Close**

## 2. The station

Open `Buildings/BP_Station`, a child of the game's workbench Blueprint. Its **Station Light** component is a movable Point Light with the component tag `StationLight`

Select **Widget Interaction Component**. Its **Widget Class** points to `WBP_Station`. A use interaction opens that class and passes the building to it. Each station instance supplies its own target actor

The building's **Building Data** row is `CustomStation_Station`. The declaration in `content/station.lua` creates that row:

```lua
buildings = {
    {name = "Station", template = "Workbench", displayName = "station.name", description = "station.description",
        fields = {["PlacementData.Actor"] = "/Game/Mods/CustomStation/Buildings/BP_Station.BP_Station_C"}},
},
```

`template` copies the workbench's building values. `PlacementData.Actor` selects the authored class placed in the world. See [Buildings](../reference/manifest.md#buildings) for the remaining declaration keys

## 3. Source assets

Both Blueprints are supplied under `Unreal/Content/Mods/CustomStation`. The asset list preserves them during cooking:

```json
{"type": "asset", "folder": "UI", "name": "WBP_Station"},
{"type": "asset", "folder": "Buildings", "name": "BP_Station"}
```

The `gameAsset` entries provide authoring stand-ins for the native workbench, controls, background and fonts. The game supplies those assets when the mod loads. See [Asset entries](../reference/models.md#asset-entry-fields)

For script-built windows and controls, see [Inventory panels](tutorial-panels.md). For extra buttons in an existing building window, see [Building window buttons](tutorial-window-button.md)

## 4. Lua callbacks

`api.onWindow` receives authored Interaction Widget windows after their building target has been initialized. `window.find` returns a named widget from the layout. The example fills labels from `text/enus.json`:

```lua
api.onWindow{
    building = "CustomStation_Station",
    title = {text = "window.title"},
    onOpen = function(window)
        window.find("Description"):SetText(FText(api.text("window.description")))
    end,
}
```

`building` selects the building row. `onOpen` receives the initialized window and its `window.building` handle. `onClose` receives the building handle when the native window closes. See [Building windows](../reference/scripting.md#buttons-in-building-windows) for the callback fields

The script also reads the target light to set the slider, power text and current-preset label. The active preset's text is highlighted. Its `RegisterHook` on **Refresh Lighting** repeats that update after a Blueprint control changes the light

For initial keyboard focus, the script calls **Set User Focus** on Warm's `Button_NormalInner`. This is the focusable Button inside the game's `UI_NormalButton` widget. The example's recursive `find` helper searches inside nested User Widgets as well as panel children

## Check

[Build and install](../reference/build.md) the mod. Build a Lighting Station, choose a preset, adjust brightness and turn the light off and on. Close the window and use the station again

Next: [Player mesh replacement](tutorial-player.md)
<!-- {% endraw %} -->
