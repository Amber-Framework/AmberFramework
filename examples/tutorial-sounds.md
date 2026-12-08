---
permalink: /tutorial-sounds.html
title: Sound and music
parent: Mod Examples
nav_order: 43
---
<!-- {% raw %} -->

# Sound and music

Finished project: `ModSource/Tutorials/Soundscape` in the [Modder Kit](https://amber-framework.github.io/AmberFramework/files.html#AmberFramework-ModderKit.zip)

Sound and Music demonstrates positional sounds, area music, ambience and replacement game sounds. The sample uses wind chimes and a music box near the Snackbar, birdsong in the grassland and replacement aphid and weevil sounds. The source is `ModSource/Tutorials/Soundscape`

Unreal Engine is needed to cook your own sounds ([Authoring setup](../reference/authoring.md)). The game's own sounds work without it

## 1. Your own sounds

Sounds are WAV files in `SourceArt/Sounds`, listed in `SourceArt/assets.json`:

```json
{
  "destination": "/Game/Mods/Soundscape",
  "assets": [
    {"type": "sound", "source": "SourceArt/Sounds/MUS_MusicBox.wav", "folder": "Audio", "name": "MUS_MusicBox", "flat": true, "loop": true, "volume": 0.8},
    {"type": "sound", "source": "SourceArt/Sounds/SFX_Chimes.wav", "folder": "Audio", "name": "SFX_Chimes", "loop": true, "falloffDistance": 1500},
    {"type": "generated", "folder": "Audio", "name": "ATT_SFX_Chimes"},
    {"type": "sound", "source": "SourceArt/Sounds/SFX_Chirp.wav", "folder": "Audio", "name": "SFX_Chirp", "falloffDistance": 4000},
    {"type": "generated", "folder": "Audio", "name": "ATT_SFX_Chirp"},
    {"type": "sound", "source": "SourceArt/Sounds/SFX_Pop.wav", "folder": "Audio", "name": "SFX_Pop", "falloffDistance": 3000},
    {"type": "generated", "folder": "Audio", "name": "ATT_SFX_Pop"}
  ]
}
```

- `falloffDistance` is how far in cm a sound in the world is heard. Each such sound gets a hearing setting `ATT_<name>`, listed as `generated`
- `flat` sounds are heard the same everywhere, without a hearing distance. Music is flat
- `loop` makes the sound start over when it ends
- `volume` defaults to 1

Import the WAV files and use **Amber Framework > Cook & Pack Mod** ([Build and install](../reference/build.md)). In the mod's files a sound's path is short: `Audio/SFX_Chirp` stands for `/Game/Mods/Soundscape/Audio/SFX_Chirp.SFX_Chirp`.

A sound of the game is named by its full path, such as `/Game/Audio/Sfx/Creature/Aphid/sfx_cre_aphid_vo_death`. They are under `/Game/Audio` in FModel ([Game files](tutorial-game-files.md))

## 2. Sounds at a place

`content/soundscape.lua`:

```lua
local STONE = {-116300, 97450, -4109}

return {
    id = "Soundscape",
    sounds = {
        {sound = "Audio/SFX_Chimes", at = STONE, distance = 1500},
    },
```

- `at` is the position `{x, y, z}`. Stand there and type `cfwhere` in the console
- `distance` is how far it is heard, in cm. Default 2000
- The chimes loop, so they ring all the time. A sound that does not loop plays once after the world loads, or again and again with `every = {8, 20}`: a wait of 8 to 20 seconds between plays
- `area = {radius = 300, count = 4}` places copies around `at`, each on the ground

The other keys are in the manifest's [sounds](../reference/manifest.md#sounds)

## 3. Music

```lua
    music = {
        {sound = "Audio/MUS_MusicBox", at = STONE, radius = 2000},
        {sound = "Audio/MUS_MusicBox", group = "GrasslandsMusic", when = "day"},
    },
```

- With `at` and `radius` the tune is the music of a place of the mod: it plays while the player is within 20 m of the stone, and the area's music comes back when they leave. Several `sounds = {...}` are picked at random each time
- With `group` the tune joins one of the game's music groups, the rows of `Table_MusicPlayer` in the [game data export](../reference/game-data.md): `GrasslandsMusic`, `HedgeMusic`, `PondUpperMusic`, `AntsMusic` and others. The game picks at random among the group's tracks and the mod's whenever the music changes, such as when the player comes into an area of the group
- `when` is `day`, `night` or `combat`
- `replace = true` makes the mod's tracks the group's only ones for that time

## 4. Sounds of an area

The game plays short sounds now and then around the player, such as birds, crickets and dogs, different in each area. A mod's sound joins them:

```lua
    ambience = {
        {zone = "Grasslands", sound = "Audio/SFX_Chirp", hours = {7, 19}, chance = 0.5, every = {8, 20}},
    },
```

- `zone` is a row of `Table_Zone_Audio`, such as `Grasslands`, `SnackBar_Front` or `Pond_Upper`
- `hours` is when the sound may play, from 0 to 24. `{22, 4}` goes over midnight
- After every wait of `every` seconds the sound plays with the chance `chance`, from `distance` cm, default `{100, 4000}`, away from the player
- `holiday` limits it to one of the game's holidays: `NewYear`, `Valentines`, `StPatrick`, `Easter`, `Halloween` or `Winter`

## 5. Creature sounds

```lua
    creatures = {
        {creature = "Aphid", sounds = {Death = "Audio/SFX_Pop"}},
    },
```

- `creature` is a row of `Table_CharacterData`. The change is for every creature of that kind
- The keys are the game's sound kinds after `Audio.Creatures.`: `Idle`, `Death`, `HitFlinch`, `HitCrit`, `Run`, `Fidget2.Fidget2Part1` and others. A creature has only some of them. A full tag starting with `Audio.`, such as `Audio.Creatures.Death`, is used as written
- A new creature of a mod ([Custom creatures](../advanced/tutorial-creatures.md)) takes `sounds` too. It gets its own sounds, and its template keeps the game's
- A random choice among several sounds is a Sound Cue with a Random node, made in Unreal

## 6. Replace a game sound

```lua
    replaceSounds = {
        {sound = "/Game/Audio/Sfx/Creature/Weevil/sfx_cre_weevil_vo_sniff", with = "Audio/SFX_Chirp"},
    },
}
```

Wherever the game plays `sound`, it plays `with` instead. `sound` must be one of the game's Sound Cues, class `SoundCue` in FModel. `with` is a sound of the mod or of the game

## 7. From a script

`content/scripts/soundscape.lua`:

```lua
local CHIRP = "Audio/SFX_Chirp"
local TUNE = "Audio/MUS_MusicBox"

return function(api)
    api.onAction{
        name = "Chirp",
        label = {text = "action.chirp"},
        key = "J",
        onPress = function()
            api.sound.play(CHIRP, api.player(), {distance = 3000, everyone = true})
        end,
    }

    local playing = false
    api.onAction{
        name = "Tune",
        label = {text = "action.tune"},
        key = "K",
        onPress = function()
            if playing then api.music.stop() else api.music.play(TUNE, {fadeIn = 2, fadeOut = 2}) end
            playing = not playing
        end,
    }
end
```

- `api.sound.play(sound, at, options)` plays a sound at `at`, or flat for this player with `at` left out. `options` can hold `volume`, `pitch`, `distance` and `everyone`
- `api.sound.attach(sound, target, options)` plays a sound that moves with `target`: `nil` for this player, a creature, a building or an actor, at a `socket` of its mesh
- Both return a handle with `stop(fade)`, `active()` and `volume(v)`
- `api.music.play(sound, {fadeIn, fadeOut})` plays a sound as the player's music instead of the area's, and `api.music.stop()` brings the area's back
- `api.onAction` adds a key the player can change in the game's Options ([Rebindable controls](tutorial-key.md))

## Multiplayer

- Every player's game places the manifest's sounds and changes its music, area sounds and creature sounds itself
- An own place's music plays for the players who are inside it
- A sound or music from a script plays in the game of the player whose script called it. With `everyone = true` on the host it plays in every player's game. On a guest, `everyone` is ignored

## Check

[Build and install](../reference/build.md) the mod. Visit the stone in the field to the right of the Snackbar. Use the example's Chirp and Music controls to play its sounds

Next: [Creature appearance variants](tutorial-looks.md)
<!-- {% endraw %} -->
