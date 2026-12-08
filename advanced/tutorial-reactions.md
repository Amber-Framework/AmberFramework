---
permalink: /tutorial-reactions.html
title: Character reactions
parent: Advanced Modding
nav_order: 32
---
<!-- {% raw %} -->

# Character reactions

Finished project: `ModSource/Tutorials/ReactionDemo` in the [Modder Kit](https://amber-framework.github.io/AmberFramework/files.html#AmberFramework-ModderKit.zip)

Character Reactions adds a teen's reaction when looking at a Giant Aphid, plus a conversation when entering a place by the Snackbar. The example's source is `ModSource/Tutorials/ReactionDemo`. Its creature example uses the optional Giant Aphid mod

The framework supplies native trigger registration. The separate mod supplies its conversations, target choices and locations

![Hoops reacts to a Giant Aphid in the game](../assets/images/reactions-creature.jpg)

## Write the reaction

Use the same conversation format as [character conversations](tutorial-lines.md). For example, `dialogs/creature.json`:

```json
{
  "speaker": "Player",
  "start": "notice",
  "nodes": {
    "notice": {"say": "reaction.creature"}
  }
}
```

In `text/enus.json`:

```json
{
  "reaction.creature": "That aphid looks different from the others."
}
```

`Player` resolves to the teen involved in the conversation. Other language files translate the same key. Build the conversation asset with the [authoring tools](../reference/authoring.md)

## React to a creature

In `content/scripts/reactions.lua`:

```lua
return function(api)
    api.onCreature("GiantAphid_Aphid", function(creature)
        api.conversation.react("creature", creature.actor(), {
            range = 2200,
            chance = 100
        })
    end)
end
```

`onCreature` runs for full creatures as they spawn, stream in or load with the world. Pass its raw `creature.actor()` to the reaction helper. The same helper accepts other live actors, including a mod's prop or landmark actor

`api.conversation.react(name, actor, options)` uses the game's look-trigger manager and banter starter. Existing compatible components are reused. Actors without them receive temporary native components. The game supplies sight detection, conversation scheduling and its normal banter rules. Detection does not use a Lua proximity loop

| Option | Meaning |
| --- | --- |
| `range` | Optional maximum sight range in cm. Omit to retain the native component value |
| `angle` | Optional native `AngleRange` value in degrees, greater than zero and at most 180. Omit to retain its value |
| `chance` | Native percentage from 0 to 100. Defaults to 100 |
| `combat` | Optional permission to start during normal combat. Omit to retain the native value |
| `wave` | Optional permission during a wave. Omit to retain the native value |
| `when` | Optional native condition on a world variable of this mod |

For example, `when = {variable = "discovered", equals = 0}` permits the reaction while that variable is zero. A line can set it to one through its conversation node, making later sights ineligible. Define the variable in `variables.json`, as in [world variables](../reference/scripting.md#world-variables)

## Remove or replace a reaction

```lua
local reaction = api.conversation.react("creature", actor, {range = 1800})
api.log(tostring(reaction.isActive()))
reaction.remove()
```

While registered, the mod's conversation replaces that actor's native banter reference. Removal restores the previous reference and changed settings, and destroys components added by the helper. Registering another reaction on the same actor replaces the previous registration. Old handles cannot remove the replacement

`isActive()` reports whether the registration and its components still exist. A false variable condition does not dispose it. `remove()` returns `false` after disposal. Actor end play and world travel dispose registrations. Register through the appropriate actor lifecycle callback so the reaction is applied again when that actor returns

## React when entering a place

Use the existing native conversation trigger box for an area reaction:

```lua
api.onWorld(function()
    api.conversation.trigger("place", {-114200, 121100, -2809}, {
        size = {350, 350, 200},
        when = {variable = "placeReady", equals = 1}
    })
end)
```

`size` contains half extents in cm. Character Reactions defines `placeReady` as one in `variables.json`. The game saves the box's played count, so an area conversation plays once. For sight of a particular landmark actor, use `react` on that actor instead

![The separate area's conversation uses the native subtitle display](../assets/images/reactions-place.jpg)

## Check

[Build and install](../reference/build.md) the mod. Approach an aphid and enter the configured area near the Snackbar. Each trigger plays its character conversation

Next: [Animated models](tutorial-animation.md)
<!-- {% endraw %} -->
