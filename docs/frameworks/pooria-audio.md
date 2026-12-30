# POORIA Audio

**Repo:** [`xpoorib/pooria-audio`](https://github.com/xpoorib/pooria-audio)

Sound and music for the POORIA language: play, record, mix, shape, generate and
analyse sound with a few lines of code.

```pooria
use Clip.
use Studio.
use Synth.

Clip.play(Clip.drum("kick")).
Synth.chord(Synth.new("pluck"), ["C4", "E4", "G4"], 1.0).
Studio.wait(2.0).
```

## Capabilities

- **Play and record** WAV, FLAC, MP3 and Ogg Vorbis; long files are streamed.
  Recordings and rendered mixes are written as WAV (16-bit, 24-bit or float).
- **Mix** any number of sounds on tracks with volume, pan, mute, solo, sends and
  groups.
- **Effects:** equalizers, filters, reverb, delay, chorus, distortion,
  compressor, limiter.
- **Make music:** synthesizers with ADSR envelopes, generated drums, a beat
  clock that is exact to the sample, MIDI input and output.
- **See sound:** spectrum, waveform, level and pitch, live or from a file.
- **Offline:** the same program can write its sound to a file, faster than it
  plays and without a sound card.
- **Place sounds in space** around the listener, for headphones.

The mixer never allocates memory, waits or reads files while a sound card is
asking for sound. Everything it is built on is free (see `THIRD_PARTY.md`).

## Start

Download the archive for your system from the
[releases](https://github.com/xpoorib/pooria-audio/releases), unpack it and run:

```bash
./pooria-audio run examples/hello.pooria
./pooria-audio play song.mp3
./pooria-audio devices
```

Or build it. This needs a C compiler, make, git and Python 3, and **no audio
packages**:

```bash
git clone https://github.com/xpoorib/pooria-audio && cd pooria-audio
make && ./pooria-audio run examples/hello.pooria
```

## Modules

| Module | Purpose |
| --- | --- |
| `Clip` | Playing and recording clips, generated drums |
| `Studio` | The mixer: tracks, effects, sends, offline render, wait |
| `Synth` | Synthesizers with ADSR envelopes, chords |
| `Track` | Tracks, volume, pan, mute, solo |
| `Effect` | EQ, filter, reverb, delay, chorus, distortion, compressor, limiter |
| `Playback` | Streamed playback of long files |
| `Recorder` | Recording to WAV |
| `Beat` | Beat clock, sample-exact timing |
| `Midi` | MIDI input and output |
| `Keys` | Note/key helpers |
| `Analyzer` | Spectrum, waveform, level, pitch |
| `SoundAI` | Integration with POORIA AI |

## More

- [Repository](https://github.com/xpoorib/pooria-audio) — full module reference and examples
