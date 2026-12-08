---
permalink: /trouble-launcher.html
title: Mod manager warnings
parent: Troubleshooting
nav_order: 2
---
<!-- {% raw %} -->
# Mod manager warnings

## Two mods change the same thing

Both mods stay on and the last mod to write the value wins. The UE4SS log and `cfstatus` show which mod overrides which. Move a mod in the **Load order** window to change the winner. Authors can use `multiply` or `add` to combine changes. See [Rules between mods](../reference/manifest.md#rules-between-mods)

## A required mod is missing

Hover over the red icon to read the requirements. Install or enable the required mods. If a version differs, the message shows the requirement and the installed version. A download link may be in the mod's details

![Garden Chest requires Storage Library, shown in the red icon's tooltip](../assets/images/launcher-missing-dependency.png)

## A compatibility caution

A yellow icon can show a different supported game version, a build date over six months old, or both. Each message starts on a separate line in the tooltip. This is a caution, and the mod can still be enabled

![Game-version and age cautions in one tooltip](../assets/images/launcher-compatibility-cautions.png)
<!-- {% endraw %} -->
