---
permalink: /tutorial-places.html
title: Map locations
parent: Mod Examples
nav_order: 36
---
<!-- {% raw %} -->

# Map locations

Finished project: `ModSource/Tutorials/FieldPlaces` in the [Modder Kit](https://amber-framework.github.io/AmberFramework/files.html#AmberFramework-ModderKit.zip)

This page makes Field Places, a mod with three places in the field east of the Snackbar. Walking up to one shows the game's "You discovered" banner, puts its icon on the map and adds its page to the Data menu

The finished mod is in `ModSource/Tutorials/FieldPlaces`

![The banner of a place found in the field](../assets/images/places-found.jpg)

You need Unreal Engine only to cook a picture ([Authoring setup](../reference/authoring.md))

## 1. The manifest

Stand on the spot and run the console command `cfwhere`. It prints your position. Use that as `at`

Without going there, the map's coordinates work too: the map shows them under CURSOR POSITION, for example 13° N / -55° E, and `cfmapat 13 -55` prints the position for them. The height comes with it when that spot is loaded, as the first surface from above. The map shows whole degrees, about 17 m apart, so the exact spot needs `cfwhere`. `cfwhere` also prints the map's coordinates of your spot

```lua
return {
    id = "FieldPlaces",
    places = {
        {name = "Clearing", title = "clearing.name", at = {-116300, 96000, -4087}, radius = 600,
         description = "clearing.text", picture = "/Game/Mods/FieldPlaces/Images/T_Clearing.T_Clearing"},
        {name = "Hut", title = "hut.name", at = {-108000, 96000, -3854}, kind = "lab", known = true},
        {name = "Post", title = "post.name", at = {-124000, 96000, -5106}, kind = "outpost", known = true,
         description = "post.text", section = "Places.Pond"},
    },
}
```

`title` and `description` are keys of `text/enus.json`:

```json
{
  "clearing.name": "Quiet Clearing",
  "clearing.text": "A bare patch of dirt in the field east of the Snackbar.",
  "hut.name": "Field Hut",
  "post.name": "Field Post",
  "post.text": "A spot in the low ground of the field."
}
```

[All the keys of a place](../reference/manifest.md#places) are in the manifest reference

## 2. How a place is found

A player finds a place by coming within `radius` of `at`, in any direction, so keep `at` close to the ground. The default radius is 400 cm

With `known = true`, the place is found when the world loads. The player sees the banner once

## 3. The icon

`kind` picks the icon and the list on the map's legend:

| `kind` | Legend |
| --- | --- |
| `wonder` | Wonders. The default |
| `lab` | Ominent Facilities |
| `outpost` | Outposts. It has no travel. For a station, see [teleports](../reference/manifest.md#teleports) |

![The three places on the map](../assets/images/places-map.jpg)

The map has only the game's icons here. For an icon of your own, use [a marker](tutorial-markers.md)

## 4. The Data menu page

`description` adds a page under Sites & Wonders. `section` picks the group. Field Post uses `Places.Pond`, which shows under **Skunk Pond**. The default is `Places.Snackbar`

`picture` is the image on the page. Without it, the page has no image. To add one, take a square screenshot of 512x512, list it in `SourceArt/assets.json` and cook it:

```json
{
  "destination": "/Game/Mods/FieldPlaces",
  "assets": [
    {"type": "texture", "kind": "icon", "source": "SourceArt/T_Clearing.png", "folder": "Images", "name": "T_Clearing"}
  ]
}
```

![The page of the Quiet Clearing in the Data menu](../assets/images/places-page.jpg)

## 5. A script

`content/scripts/found.lua` gives Raw Science when the clearing is found:

```lua
return function(api)
    api.places.onFound("Clearing", function() api.science.add(50) end)
end
```

`api.places.discover(name)` finds a place from a script, such as when a player finishes a quest. [The script reference](../reference/scripting.md#api-reference) lists the calls

## Check

[Build and install](../reference/build.md) the mod. Walk to `-116300, 96000`. Quiet Clearing appears on the discovery banner and in Data > Sites & Wonders > Snackbar Front

Next: [Enhancements](tutorial-enhancement.md)
<!-- {% endraw %} -->
