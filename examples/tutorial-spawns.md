---
permalink: /tutorial-spawns.html
title: Creature spawn replacements
parent: Mod Examples
nav_order: 21
---
<!-- {% raw %} -->

# Creature spawn replacements

Finished project: `ModSource/Tutorials/SpawnEdits` in the [Modder Kit](https://amber-framework.github.io/AmberFramework/files.html#AmberFramework-ModderKit.zip)

This page makes Spawn Edits, a mod that turns the aphids by the Snackbar into weevils and takes a group of grubs off the map

The game places its creatures with spawners called encounters. A mod changes what they spawn. To add a creature in a new place, see [its habitat](../advanced/tutorial-creatures.md#4-its-habitat)

## 1. Find the spawner

Stand near the creatures and run the console command `cfwhere`. It prints your position. Use that as `near`

A creature's name is its row in `Table_CharacterData`, such as `Aphid`, `Weevil` or `Grub`. [Export game data](../reference/game-data.md) lists them. A mod's own creature is `<namespace>_<name>`, such as `GiantAphid_Aphid`

## 2. The manifest

```lua
return {
    id = "SpawnEdits",
    spawns = {
        {creature = "Aphid", near = {-112444, 121523, -2521}, radius = 500, replace = "Weevil"},
        {creature = "Grub", near = {-115390, 123316, -3273}, radius = 500, remove = true},
    },
}
```

| Key | Meaning |
| --- | --- |
| `creature` | Creature row or full class path to match |
| `replace` | Row or full class path of the replacement creature |
| `count` | Number of creatures per matching entry. Use `count = 0` to keep the entry and spawn zero creatures. With `count` alone the class stays the same |
| `remove` | `true` takes the entry out of the spawner |
| `name` | Only the encounter with this actor name |
| `near`, `radius` | Only spawners whose center is within `radius` (default 1000) of `{x, y, z}`. Leave both `name` and `near` blank to match across the map |

`radius` looks at where the spawner stands, not where its creatures walk. Other spawners of the same creature nearby stay as they are

Set `"multiplayer": "host"` in `mod.json`, since the host's spawners are the ones that spawn

## How it behaves in a save

On the first load with the mod, a regular spawner containing only the selected creature updates its existing group. Mixed groups and quest spawners keep their current creatures and use the edited list the next time they spawn. The game keeps its usual death and respawn rules

Turning the mod off brings the game's spawn lists back. Creatures the mod's replacement already made stay until they are killed

## Check

[Build and install](../reference/build.md) the mod. Check the Snackbar for weevils at the aphid spawn. The grub spawn by the starting area should be empty

Next: [Walls, floors and doors](tutorial-walls.md)
<!-- {% endraw %} -->
