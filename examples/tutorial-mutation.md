---
permalink: /tutorial-mutation.html
title: Mutations
parent: Mod Examples
nav_order: 38
---
<!-- {% raw %} -->

# Mutations

Finished project: `ModSource/SlotMachine` in the [Modder Kit](https://amber-framework.github.io/AmberFramework/files.html#AmberFramework-ModderKit.zip)

This page adds Lucky Streak to the slot machine of [Scripted buildings](../advanced/tutorial-building.md): a mutation that grows with each jackpot, in three tiers of Luck. The game unlocks the tiers, shows the mutation on its Mutations screen and gives its reward while the player has it on

The finished mod is `ModSource/SlotMachine`

![Lucky Streak on the Mutations screen](../assets/images/mutation-lucky.jpg)

You need Unreal Engine to cook the icon and the world variable ([Authoring setup](../reference/authoring.md))

## 1. The counter

A mutation grows with a counter. The game's own count kills, finds and the like. A mod counts in a [world variable](../reference/scripting.md#world-variables) of its own, declared in `variables.json`:

```json
{
  "jackpots": 0
}
```

The slot machine's script adds one on the host after each jackpot:

```lua
api.variables.set("jackpots", api.variables.get("jackpots") + 1)
```

## 2. The reward

Each tier gives status effects. Lucky Streak gives Luck, as copies of the game's perk Luck with their own values:

```lua
rows = {
    {table = effects, template = "LuckAllPerk", name = "Luck1", fields = {Value = 0.05}},
    {table = effects, template = "LuckAllPerk", name = "Luck2", fields = {Value = 0.1}},
    {table = effects, template = "LuckAllPerk", name = "Luck3", fields = {Value = 0.15}},
},
```

`effects` is `"/Game/Blueprints/Attacks/Table_StatusEffects.Table_StatusEffects"`. A mutation that is on gives the effects of its highest tier. More about effects: [Status effects](tutorial-effects.md)

## 3. The mutation

```lua
mutations = {
    {
        name = "LuckyStreak",
        text = "lucky.name",
        description = "lucky.description",
        icon = "/Game/Mods/SlotMachine/Icons/T_LuckyStreakIcon.T_LuckyStreakIcon",
        tab = "Exploration",
        counter = {variable = "jackpots"},
        tiers = {
            {at = 1, text = "lucky.tier1", description = "lucky.goal1", effects = {"SlotMachine_Luck1"}},
            {at = 3, text = "lucky.tier2", description = "lucky.goal2", effects = {"SlotMachine_Luck2"}},
            {at = 5, text = "lucky.tier3", description = "lucky.goal3", effects = {"SlotMachine_Luck3"}},
        },
    },
},
```

- `tab` is the group on the Mutations screen. With `tab = "Combat"` the mutation is passive, like the game's weapon mutations: it works on the player from its first tier without being turned on. With `Ants`, `Ladybugs`, `Spiders` or `ToeBiter` it is a passive mutation of that kind of buggy, working on the buggy while the player rides it. A buggy's mutation counts by a world variable, like Lucky Streak
- A tier unlocks when the counter reaches `at`. Its `text` is the line in the tier list, such as "Luck slightly increased." Its `description` is the goal shown under a tier not reached yet, such as "Win 3 jackpots."
- The texts are keys of the mod's [text files](tutorial-localization.md)

[All the keys of a mutation](../reference/manifest.md#mutations) are in the manifest reference

For a weapon that tracks its own kills, [clone a stat](../reference/manifest.md#stats) and use its name in `counter.stat`. To place Lucky Streak ahead of another mutation in its tab, set `before` to that mutation's full row name

**In 0.2.9** set `exactName = true` when an existing asset or order file expects the row to be named `LuckyStreak`. With the default namespace, the row is `SlotMachine_LuckyStreak`. Use the final name in a separate `order` list. Each tier can award several effects through one list, such as `effects = {"SlotMachine_Luck3", "LuckAllPerk"}`

For direct changes to `PerksTable`, see [Native mutation fields](../reference/native-mutation-fields.md), including tier conditions, recipe rewards and character filters

## 4. The icon

A white picture on a transparent background, 256x256, like the game's mutation icons. List it in `SourceArt/assets.json` as a `texture` of kind `icon` and in the manifest's `assets`, as for [an enhancement's icon](tutorial-enhancement.md#3-the-icon)

## Check

[Build and install](../reference/build.md) the mod. Win a jackpot at the Slot Machine, then open Mutations > Exploration. Select Lucky Streak to enable its first tier

Next: [Trail marker icons](tutorial-markers.md)
<!-- {% endraw %} -->
