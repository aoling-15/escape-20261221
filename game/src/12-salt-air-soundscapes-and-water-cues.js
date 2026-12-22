window.TIDELOCK_MODULES = window.TIDELOCK_MODULES || [];
window.TIDELOCK_MODULES.push({
  id: "salt-air-soundscapes",
  title: "Salt-Air Soundscapes and Water Cues",
  data: {
    summary: "Sound is information: every tide phase, lock family, and success has a voice, and every voice has a visual twin for muted play.",
    layers: [
      { layer: "harbour bed", sound: "gulls, distant rigging, water against piles", visualTwin: "gull silhouettes cross the window light" },
      { layer: "room tone", sound: "each house hums differently — organ breath, clock ticks, kettle steam", visualTwin: "a small house icon pulses with the room's rhythm" },
      { layer: "the seep", sound: "a thin trickle under the door, stereo-placed at the door", visualTwin: "water threads visibly under the door frame" },
      { layer: "the rise", sound: "furniture creaks, bottles clink as they float", visualTwin: "objects bob and drift on screen" },
      { layer: "high tide bell", sound: "one deep toll, felt more than heard", visualTwin: "the tide gauge flashes once" },
      { layer: "the rewind", sound: "a reversed rush — water sounds played backward", visualTwin: "the room visibly snaps back with a ripple" }
    ],
    lockVoices: [
      { family: "dial-code", sound: "brass clicks, a heavier thunk on the correct digit" },
      { family: "tone-pipe", sound: "the note itself, plus a soft harmonic when the sequence is right so far" },
      { family: "weight-balance", sound: "creaking beam that settles into silence at the target weight" },
      { family: "light-beam", sound: "a faint glass hum that rises as the beam nears its sensor" }
    ],
    rule: "No information is audio-only. Mute the game and every cue still reads on screen."
  }
});
