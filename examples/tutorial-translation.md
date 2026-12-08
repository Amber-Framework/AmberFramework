---
permalink: /tutorial-translation.html

title: Game translation

parent: Mod Examples

nav_order: 9

---

<!-- {% raw %} -->



# Game translation



Finished project: `ModSource/Tutorials/RussianSample` in the [Modder Kit](https://amber-framework.github.io/AmberFramework/files.html#AmberFramework-ModderKit.zip)



This page makes Russian Sample, a mod that adds Russian to the game's language menu and translates a few lines of the game



The finished mod is in `ModSource/Tutorials/RussianSample`



![The inventory with the sample's lines in Russian](../assets/images/translation.jpg)



No Unreal Engine is needed. For a mod's own text, see [Text and translations](tutorial-localization.md)



## 1. The game's lines



[Export game data](../reference/game-data.md) writes `gametext-enus.json` with every line of the game, by table and string ID:



```json

{

  "game/gui": {

    "65": "Backpack",

    "72": "Head"

  },

  "game/items": {

    "50": "Sprig Bow"

  }

}

```



The export always has the game's English lines, whatever language the game runs in



## 2. The translation



Copy the lines you translate into `gametext/<language>.json`, with the same tables and IDs:



```json

{

  "game/gui": {

    "65": "Рюкзак",

    "72": "Голова"

  },

  "game/items": {

    "50": "Лук из веточки"

  }

}

```



A line the file does not have stays as the game has it. A file can also change lines of a language the game has, such as `gametext/enus.json` for English



Language codes are those of [the mod's own text](tutorial-localization.md#1-language-files), plus the languages below



## 3. A new language



The game knows five languages it has no text for. A mod adds one to the menu in `mod.json`:



```json

{

  "id": "RussianSample",

  "name": "Russian Sample",

  "version": "1.0.0",

  "apiVersion": 2,

  "author": "Sidiusz",

  "categories": ["translation"],

  "languages": [{"code": "ruru", "name": "Русский"}]

}

```



| `code` | Language |

| --- | --- |

| `ruru` | Russian |

| `plpl` | Polish |

| `trtr` | Turkish |

| `thth` | Thai |

| `arsa` | Arabic |



`name` is what the menu shows, next to the game's own name of the language. In the new language, every line no translation has is in English. That covers the game, this mod and other mods. A mod with its own `text/ruru.json` shows its own text in Russian there



When Windows runs in that language, the game starts in it



The game's fonts have Cyrillic, so Russian looks like the rest of the game. Thai shows in a plain font of the system. In Arabic the game turns its whole interface right to left and writes numbers in Arabic digits. Polish and Turkish were checked only for the switch of language, not on screen



![Russian in the game's Options](../assets/images/translation-menu.jpg)



## Check



[Build and install](../reference/build.md) the mod. Select Русский / Russian under Interface Language in Options, then open the inventory to see the translated sample lines



Next: [Text and translations](tutorial-localization.md)

<!-- {% endraw %} -->
