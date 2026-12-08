---
permalink: /tutorial-panels.html
title: Inventory panels
parent: Advanced Modding
nav_order: 28
---
<!-- {% raw %} -->

# Inventory panels

Finished project: `ModSource/Tutorials/UIPanelDemo` in the [Modder Kit](https://amber-framework.github.io/AmberFramework/files.html#AmberFramework-ModderKit.zip)

Inventory Panels adds a **Panel** button to the inventory. It opens an interactive panel with text, a button, a toggle, a choice and a slider. The example changes no gameplay data. Its source is `ModSource/Tutorials/UIPanelDemo`

![A mod button in the inventory](../assets/images/panels-inventory.jpg)

The framework provides UI infrastructure. The separate mod supplies the content and behavior of its interface

## Register an inventory button

`content/scripts/panel.lua` returns a setup function. The button has a stable id and a label from `text/enus.json`:

```lua
return function(api)
    api.ui.inventoryButton{
        id = "OpenPanel",
        label = {text = "button.open"},
        key = "F6",
        gamepad = "Gamepad_LeftThumbstick",
        onPress = function()
            api.ui.open{
                id = "demo", title = {text = "panel.title"},
                controls = {
                    {type = "text", id = "info", text = "Hello from a mod."},
                },
            }
        end,
    }
end
```

The button appears before Close in the inventory footer. The key and gamepad shortcut appear in the game's controls settings and can be rebound. Keep the button id stable between releases. Use a text key for its label so the controls list can show a translated name

The shortcut runs while the inventory page is active. Opening another page or a modal window prevents it from activating behind that interface

## Add controls

`api.ui.open` returns a panel handle. Each control has an id local to that panel:

```lua
local panel = api.ui.open{
    id = "tools", title = "TOOLS",
    controls = {
        {type = "text", id = "status", text = "Ready"},
        {type = "button", id = "run", label = "Run", onPress = function(view)
            view.set("status", "Done")
        end},
        {type = "toggle", id = "enabled", label = "Enabled", value = false,
            onChange = function(value, view) api.log(tostring(value)) end},
        {type = "choice", id = "mode", label = "Mode", value = "compact",
            options = {{value = "compact", label = "Compact"}, {value = "full", label = "Full"}}},
        {type = "slider", id = "amount", label = "Amount", min = 0, max = 100, step = 5, value = 50},
    },
    onClose = function(view, reason) api.log("Closed: " .. reason) end,
}
```

![An interactive mod panel](../assets/images/panels-controls.jpg)

`onChange(value, view)` is optional for toggle, choice and slider controls. `onPress(view)` is required for buttons. A callback can update other controls with `view.set(id, value)`. Programmatic changes through the handle do not run `onChange`. `view.get(id)` returns the current value. Choice callbacks return the stable option value, independently of the displayed language. Slider changes are clamped and snapped to their declared range and step

Text, titles, labels and option labels accept plain strings or `{text = "key", args = {...}}`. Text keys follow a language change while the panel is open, retaining its values. The full example has English and German translations

## Closing and lifetime

Panels use the game's window stack. Escape or the controller's cancel action closes the panel. Enter/A is available to the focused control. Controls have keyboard/gamepad navigation, and closing an inventory-opened panel returns focus to its inventory button

`panel.close()` closes it from a script. `panel.isOpen()` reports its state. Opening another panel with the same id in the same mod replaces the old one. Different mods may use the same id without sharing their controls. `onClose` runs once with a reason such as `closed`, `replaced` or `travel`. World travel closes panels and discards their live widget references. A closed handle cannot change a replacement panel

The API does not save a panel's values. A mod chooses whether to save them in its own settings or [world variables](../reference/scripting.md#world-variables)

## Check

[Build and install](../reference/build.md) the mod. Open the inventory and press Panel. Change the toggle, choice and slider, then close the panel with Cancel

Next: [Emotes](tutorial-emotes.md)
<!-- {% endraw %} -->
