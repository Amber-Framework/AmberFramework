---
permalink: /tutorial-quests.html
title: Quests
parent: Advanced Modding
nav_order: 57
---
<!-- {% raw %} -->

# Quests

Finished project: `ModSource/RadioDialog` in the [Modder Kit](https://amber-framework.github.io/AmberFramework/files.html#AmberFramework-ModderKit.zip)

A mod can have its own quests in the game's quest list, each with a title, a description and objectives with a marker in the world. They run on the game's own quest system, which starts and completes quests by world variables. The mod sets those variables from its scripts or from its dialogs

The example is part of `ModSource/RadioDialog`: Sloane's answer to "Who put it there?" starts the quest "The radio by the Snackbar". Its three steps are to talk to the radio, then ask it what it is and how to make one

![The quest in the game's quest list: two steps done, the third open](../assets/images/quest-list.jpg)

Read [Terminal dialogs](tutorial-dialogs.md) first. Unreal Engine is needed to cook the world variables and the dialogs ([Authoring setup](../reference/authoring.md))

## 1. World variables

The quest's state lives in world variables of the mod, saved with the world. `variables.json` in the mod folder:

```json
{
  "radioQuest": 0,
  "radioVisited": 0,
  "radioAskedWhat": 0,
  "radioAskedHow": 0
}
```

More about variables: [World variables](../reference/scripting.md#world-variables)

## 2. The quest

`content/main.lua`:

```lua
quests = {
    {
        name = "Radio",
        title = "quest.title",
        description = "quest.description",
        start = {variable = "radioQuest", equals = 1},
        objectives = {
            {text = "quest.visit", done = {variable = "radioVisited", equals = 1}, marker = "AmberRadio"},
            {text = "quest.what", done = {variable = "radioAskedWhat", equals = 1}, marker = "AmberRadio"},
            {text = "quest.how", done = {variable = "radioAskedHow", equals = 1}, marker = "AmberRadio"},
        },
    },
},
```

| Key | Meaning |
| --- | --- |
| `name` | Short name. The quest's row becomes `<namespace>_<name>` in the game's side quest table |
| `title`, `description` | Text keys of the mod's language files |
| `start` | When the quest starts: a condition on a world variable of the mod |
| `objectives` | The steps, in order. Each one starts when the one before it is done and stays hidden until then, like the game's own quests. The quest is done with its last one |
| `sticky` | `false` keeps the quest out of the list on the screen until the player pins it. Default `true` |
| `reward` | What the player gets when the quest is done, see [Reward](#reward) |

Each objective:

| Key | Meaning |
| --- | --- |
| `text` | Text key of the line in the quest list |
| `done` | When the objective is done: a condition on a world variable |
| `count` | Instead of `done`: `{variable = "parts", max = 3}` shows "0/3" and is done when the variable reaches `max` |
| `marker` | An actor tag. The game shows a marker with the distance over actors with this tag while the objective is open |

A condition is `{variable = "name", equals = 1}`, or the same with `notEqual`, `above`, `below`, `atLeast` or `atMost`. The value is a whole number, `true` or `false`

### Reward

The game's own quests give nothing when they end, so the framework gives the reward. The radio quest pays 100 Raw Science and five Plant Fiber:

```lua
reward = {science = 100, items = {{item = "FiberRaw", count = 5}}},
```

| Key | Meaning |
| --- | --- |
| `science` | Raw Science for the party |
| `items` | Items for each player: `{item = row, count = n}`, rows of `Table_AllItems.json`. `count` is 1 when left out. What does not fit in the inventory lands at the player's feet |
| `recipes` | Short names of this mod's crafting recipes, unlocked for the party |

The reward comes once, when the game completes the quest. Loading a save with the quest done gives nothing again

## 3. Set the variables

From a dialog: a line or an answer with `set` changes variables when it plays. In `dialogs/sloane.json`, Sloane's last line starts the quest:

```json
"mod": {"say": "sloane.mod", "answers": ["thanks"], "set": {"radioQuest": 1}}
```

and in `dialogs/radio.json` the radio's lines complete the steps:

```json
"helloPete": {"say": "radio.helloPete", "when": {"teen": "Pete"}, "answers": ["what", "how", "bye"], "set": {"radioVisited": 1}},
"whatInfo": {"say": "radio.whatInfo", "answers": ["how", "bye"], "set": {"radioAskedWhat": 1}},
"howInfo":  {"say": "radio.howInfo", "answers": ["what", "bye"], "set": {"radioAskedHow": 1}}
```

Each of the four greetings sets `radioVisited`, whichever teen the player plays


From a script: `api.variables.set("radioQuest", 1)`, for example when a building is placed or a lever is pulled

## 4. The marker

The objective's marker points at actors with the tag `AmberRadio`. The script tags the terminal in `ready`, which runs on every player's game once the terminal exists:

```lua
api.conversation.terminal("radio", {-114200, 121100, -2809}, {0, 180, 0}, "radio.name", {

    ready = function(terminal) api.tag(terminal, "AmberRadio") end,
})
```

`api.tag(actor, name)` works on any actor the script has. A building of the mod in `api.onBuilding` has `building.tag(name)`

![The quest's marker over the radio](../assets/images/quest-marker.jpg)

![The quest on the screen while playing](../assets/images/quest-hud.jpg)

## Check

[Build and install](../reference/build.md) the mod. Ask Sloane about the radio terminal, then visit it and complete its conversation. The quest advances through its objectives

Next: [Multiplayer](multiplayer.md)
<!-- {% endraw %} -->
