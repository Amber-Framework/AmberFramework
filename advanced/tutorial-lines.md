---
permalink: /tutorial-lines.html
title: Character conversations
parent: Advanced Modding
nav_order: 56
---
<!-- {% raw %} -->

# Character conversations

Finished project: `ModSource/RadioDialog` in the [Modder Kit](https://amber-framework.github.io/AmberFramework/files.html#AmberFramework-ModderKit.zip)

The teens, Sloane, BURG.L or a speaker of the mod can say lines in the world as subtitles, without a dialog window and without answers. The lines play when a player walks into a place, or when a script plays them

In the example `ModSource/RadioDialog`, a player who walks up to the radio by the Snackbar notices it, and the radio answers:

![The teen's line](../assets/images/lines-teen.jpg)

![The radio's answer](../assets/images/lines-radio.jpg)

You need Unreal Engine with the authoring project and its conversation classes ([Authoring setup](../reference/authoring.md)), because the lines are a conversation asset of the game's own type

## 1. Write the lines

`dialogs/arrival.json` in the mod folder:

```json
{
  "speaker": "Player",
  "start": "notice",
  "nodes": {
    "notice": {"say": "arrival.notice", "next": "answer"},
    "answer": {"say": "arrival.answer", "speaker": {"name": "radio.name"}}
  }
}
```

| Key | Meaning |
| --- | --- |
| `speaker` | Who says the lines: a game speaker by name (`Sloane`, `Player`, `Hoops`, `Max`, `Pete`, `Willow`, `Tully`, `BURG.L`, `Subject V`, `Archives`) or id, or `{"name": "<text key>"}` for a speaker of the mod |
| `start` | The line that plays first, or a list of lines with `when` ([Terminal dialogs](tutorial-dialogs.md#6-answers-by-condition-and-scripts-on-nodes)) |
| `nodes` | The lines. Each has `say`, a text key of the mod's text files |
| `speaker` on a line | Who says this line instead of the file's speaker |
| `next` | The line that follows. A line without `next` is the last one |
| `when` | Optional. `{"variable": "radioVisited", "equals": 1}`: the line plays only while the condition holds. The conditions are listed in [Terminal dialogs](tutorial-dialogs.md#6-answers-by-condition-and-scripts-on-nodes) |
| `set` | Optional. `{"radioVisited": 1}`: sets world variables of the mod when the line plays |

A `Player` line is said by the teen each player plays, with that teen's name. The file name, `arrival`, is the name of the lines in scripts

## 2. Write the text

`text/enus.json`:

```json
{
  "radio.name": "Amber Radio",
  "arrival.notice": "That terminal wasn't here before.",
  "arrival.answer": "This is Amber Radio. Come closer and ask me something."
}
```

Other languages work as in [Text and translations](../examples/tutorial-localization.md)

## 3. Play them at a place

The game's conversation trigger box plays the lines when a player walks in. Place it in `api.onWorld`:

```lua
return function(api)
    api.onWorld(function()
        api.conversation.trigger("arrival", {-114200, 121100, -2809}, {size = {700, 700, 300}})
    end)
end
```

| Option | Meaning |
| --- | --- |
| `size` | Half the box's size in cm, `{x, y, z}`. Default `{300, 300, 200}` |
| `when` | A condition on a [world variable](../reference/scripting.md#world-variables) of the mod: `{variable = "leverPulled", equals = 1}`. Also `notEqual`, `above`, `below`, `atLeast`, `atMost`. The box plays only while it holds |

The game plays the lines the first time a player walks in, and not again after that. For a player who loads a save while inside the box, they play during the loading screen. The game saves the box with the world, with whether it has played. Placing it again in `api.onWorld` finds the saved box instead of adding another

## 4. Play them from a script

`api.conversation.say(name)` plays the lines at once, for example when a lever is pulled:

```lua
api.conversation.say("arrival")
```

| Function | Meaning |
| --- | --- |
| `api.conversation.trigger(name, at, options)` | Places the trigger box at `at = {x, y, z}`. Returns the box |
| `api.conversation.say(name[, actor])` | Plays the lines now. With `actor`, the actor's own conversation component plays them |
| `api.conversation.registerSpeaker(key)` | Registers a mod speaker by its name key and returns the native speaker actor. Call from `api.onWorld` for a speaker used by an [audio log](../examples/tutorial-notes.md#3-the-tapes-lines) |
| `api.conversation.on(name, node, fn)` | Calls `fn(player)` on the host when a line plays. `node` is the line's name in the file |

## 5. The speaker's icon

A speaker of the mod shows "?!" in the subtitles until the mod gives it an icon. `content/main.lua`:

```lua
return {
    id = "RadioDialog",
    speakers = {
        {name = "radio.name", icon = "Textures/T_RadioSpeaker", color = "FFC83D"},
    },
}
```

`name` is the text key of the speaker in the dialogs. The icon is drawn like the game's: mostly 64x64, white shapes with black outlines and details on a transparent background. `color` tints the white parts, black stays black. Without `color` the icon has the game's color for "?!". `SourceArt/assets.json` cooks the texture:

```json
{"type": "texture", "kind": "icon", "source": "SourceArt/T_RadioSpeaker.png", "folder": "Textures", "name": "T_RadioSpeaker"}
```

A game icon works too, for example `/Game/UI/Images/T_UI_SpeakerIcon_Robots.T_UI_SpeakerIcon_Robots`. All keys are in [the manifest reference](../reference/manifest.md#speakers)

## Check

[Build and install](../reference/build.md) the mod. Enter the configured area near the Snackbar. The characters' conversation appears in the native subtitle display

Next: [Quests](tutorial-quests.md)
<!-- {% endraw %} -->
