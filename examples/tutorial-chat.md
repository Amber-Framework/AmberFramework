---
permalink: /tutorial-chat.html
title: Chat messages
parent: Mod Examples
nav_order: 29
---
<!-- {% raw %} -->

# Chat messages

Finished project: `ModSource/Tutorials/ChatDemo` in the [Modder Kit](https://amber-framework.github.io/AmberFramework/files.html#AmberFramework-ModderKit.zip)

Chat Messages demonstrates posting arbitrary text to the game's existing chat from a script, with author labels, colors and translations. The sample uses a greeting and F7 as one trigger. The source is `ModSource/Tutorials/ChatDemo`

![A greeting in the native chat](../assets/images/chat-colors.jpg)

In `content/scripts/chat.lua`:

```lua
return function(api)
    api.onKey("F7", function()
        api.chat.post({text = "message"}, {
            author = {text = "author"},
            color = "64DCFF"
        })
    end)
end
```

In `text/enus.json`:

```json
{
  "author": "Guide",
  "message": "Hello, everyone"
}
```

`api.chat.post(message, options)` adds a message to the local player's native chat log. It uses the game's queue, visibility and history. It returns `true` when accepted, or `false` when the player's HUD is unavailable or the framework's pending queue is full. Call it after the world loads or from a player action

Both `message` and `author` accept plain strings or localized `{text = "key", args = {...}}` values. The author defaults to your mod id. `author = ""` omits the prefix. The displayed form is `[author] message`. Empty messages, embedded NUL characters and multiline author labels are rejected

`color` accepts `RRGGBB` or `AARRGGBB`, with an optional leading `#`. Its default is opaque white. The correction for the game's ignored color argument applies only to messages posted through this API

Messages are local. To announce an event to other players, send the event through your mod's [network API](../advanced/multiplayer.md) and call `api.chat.post` in each recipient's handler. Resolve text keys there so each player gets their own language

![The example message in German](../assets/images/chat-german.jpg)

## Check

[Build and install](../reference/build.md) the mod. Press the example's F7 key. The greeting appears in chat with its author label and color

Next: [Decorations](tutorial-decor.md)
<!-- {% endraw %} -->
