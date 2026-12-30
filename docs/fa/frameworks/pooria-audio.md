# POORIA Audio

**ساختگاه:** [`xpoorib/pooria-audio`](https://github.com/xpoorib/pooria-audio)

صدا و موسیقی برای زبان POORIA: پخش، ضبط، ترکیب، شکل‌دهی، تولید و تحلیل صدا با چند خط کد.

```pooria
use Clip.
use Studio.
use Synth.

Clip.play(Clip.drum("kick")).
Synth.chord(Synth.new("pluck"), ["C4", "E4", "G4"], 1.0).
Studio.wait(2.0).
```

## قابلیت‌ها

- **پخش و ضبط** WAV، FLAC، MP3 و Ogg Vorbis؛ فایل‌های بلند stream می‌شوند. ضبط‌ها و ترکیب‌های render‌شده به‌صورت WAV (۱۶ بیتی، ۲۴ بیتی یا float) نوشته می‌شوند.
- **ترکیب** هر تعداد صدا روی tracks با volume، pan، mute، solo، sends و groups.
- **effects:** equalizer، فیلتر، reverb، delay، chorus، distortion، compressor، limiter.
- **تولید موسیقی:** سنتزها با ADSR envelope، درام تولیدی، clock ریتم دقیق تا sample، ورودی و خروجی MIDI.
- **دیدن صدا:** spectrum، waveform، level و pitch، زنده یا از فایل.
- **خارج از صفحه:** همان برنامه می‌تواند صدا را به فایل بنویسد، سریع‌تر از پخش و بدون کارت صدا.
- **قرارداد صدا در فضا** اطراف شنونده، برای هدفون.

ترکیب‌کننده هرگز حافظه تخصیص نمی‌دهد، انتظار نمی‌کشد یا فایل نمی‌خواند در حالی که کارت صدا صدا می‌خواهد. همه چیزهایی که روی آن ساخته شده، رایگان است (به `THIRD_PARTY.md` مراجعه کنید).

## شروع

archive سیستم خود را از [آثار](https://github.com/xpoorib/pooria-audio/releases) دانلود کنید، استخراج کنید و اجرا کنید:

```bash
./pooria-audio run examples/hello.pooria
./pooria-audio play song.mp3
./pooria-audio devices
```

یا آن را کامپایل کنید. این نیاز به یک کامپایل‌ر C، make، git و Python 3 دارد، و **بدون پک‌اج‌های صوتی**:

```bash
git clone https://github.com/xpoorib/pooria-audio && cd pooria-audio
make && ./pooria-audio run examples/hello.pooria
```

## ماژول‌ها

| ماژول | هدف |
| --- | --- |
| `Clip` | پخش و ضبط clipها، درام تولیدی |
| `Studio` | ترکیب‌کننده: tracks، effects، sends، render خارج از صفحه، wait |
| `Synth` | سنتزها با ADSR envelope، chordها |
| `Track` | tracks، volume، pan، mute، solo |
| `Effect` | EQ، فیلتر، reverb، delay، chorus، distortion، compressor، limiter |
| `Playback` | پخش stream برای فایل‌های بلند |
| `Recorder` | ضبط به WAV |
| `Beat` | clock ریتم، زمان‌بندی دقیق تا sample |
| `Midi` | ورودی و خروجی MIDI |
| `Keys` | دستیارهای note/کلید |
| `Analyzer` | spectrum، waveform، level، pitch |
| `SoundAI` | ادغام با POORIA AI |

## بیشتر

- [ساختگاه](https://github.com/xpoorib/pooria-audio) — مرجع کامل ماژول و مثالها
