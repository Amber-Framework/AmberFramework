---
permalink: /tutorial-wheel.html
title: Action wheels
parent: Advanced Modding
nav_order: 31
---
<!-- {% raw %} -->

# Action wheels

Finished project: `ModSource/Tutorials/WheelDemo` in the [Modder Kit](https://amber-framework.github.io/AmberFramework/files.html#AmberFramework-ModderKit.zip)

Action Wheel adds Hello, Help, Need water and Follow me to a message wheel. Selecting an entry posts that message locally. Its source is `ModSource/Tutorials/WheelDemo`

![The quick-message wheel with Help selected](../assets/images/action-wheel.jpg)

## Open a wheel

In `content/scripts/wheel.lua`:

```lua
return function(api)
    api.onAction{
        name = "OpenWheel", label = {text = "open.label"}, key = "F9",
        onPress = function()
            api.ui.wheel{
                id = "Actions", title = "ACTION WHEEL",
                items = {
                    {id = "greet", label = "Say hello",
                        icon = "Icons/T_Message_Greeting"},
                    {id = "locked", label = "Unavailable", enabled = false}
                },
                onSelect = function(id)
                    if id == "greet" then api.chat.post("Hello") end
                end
            }
        end
    }
end
```

The wheel accepts 1 to 64 entries and displays eight per page. It uses the game's pointer, keyboard and gamepad navigation

Add `"open.label": "Open action wheel"` to `text/enus.json` for the controls entry

## Configure how the wheel opens

F9 is the default for the example's native action. Players can change Open action wheel in the game's keyboard controls. `api.onAction` registers a saved, rebindable action, while `api.onKey` listens to a fixed key

The example also has an Open Action Wheel button in its in-game Mods settings. Add a button setting and call the same `open` function from its handler:

```json
[{"key": "open", "label": "Open Action Wheel", "type": "button"}]
```

```lua
api.onAction{name = "OpenWheel", label = {text = "open.label"}, key = "F9",
    category = "UI", onPress = open}
api.onSettings(function(key)
    if key == "open" then open() end
end)
```

Selections dispatch your callback without performing an emote or an inventory action. A mod can use the callback to open a panel, change its own setting, invoke its own gameplay action or request an operation through its network handler

## Fields

| Field | Meaning |
| --- | --- |
| `id` | Stable wheel identifier within the mod |
| `title` | Plain text or a localized text value |
| `items` | Ordered entries with unique `id` values and a `label` |
| `onSelect(id, handle)` | Required callback for an enabled selection. The wheel has already closed |
| `onClose(handle, reason)` | Optional close callback. Standard reasons are `selected`, `closed`, `replaced` and `travel` |

Each item accepts an optional `description`, `icon` and boolean `enabled` value. Labels and descriptions accept plain text or `{text = "key", args = {...}}`, using the mod's language files. Icons are Texture2D paths. Relative paths resolve under `/Game/Mods/<mod id>/`. An omitted icon uses the game's point icon. Disabled entries are dimmed and cannot invoke a selection callback

Only one mod action wheel is active at a time. Opening another closes the previous wheel with reason `replaced`. An underlying panel stays open. World travel closes the wheel and disposes its callbacks. Callback errors are logged with the mod's id

## Keep a handle

```lua
local handle = api.ui.wheel{
    id = "Choices", title = {text = "wheel.title"},
    items = {
        {id = "start", label = {text = "start.label"}, enabled = false}
    },
    onSelect = function(id, closedHandle)
        api.log(id)
    end
}

if handle then
    handle.setEnabled("start", true)
    api.log(tostring(handle.isOpen()))

end
```

Opening returns `nil` without a local player pawn. `setEnabled(id, boolean)` updates an open wheel and returns `false` after it closes. Unknown item ids and invalid declarations raise errors. `onClose` runs once, before `onSelect` for a selection

![The example's message icons](../assets/images/message-icons.png)

The game supplies the window, wedge layout, input handling and page controls. Ordinary wheels with native icons require Lua and text files. Custom icons use the usual texture cooking workflow

## Check

[Build and install](../reference/build.md) the mod. Open Action Wheel from the mod's settings or its configured binding. Select a message to post it to chat

Next: [Character reactions](tutorial-reactions.md)
<!-- {% endraw %} -->
