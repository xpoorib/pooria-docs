# POORIA Game

**ساختگاه:** [`xpoorib/pooria-game`](https://github.com/xpoorib/pooria-game)

یک فریم‌ورک بازی ۲D کوچک برای POORIA. runtime زبان POORIA را با یک لایه بازی بوم‌مل مبتنی بر **raylib** برای پنجره‌سازی/render/صدا و **Box2D** برای فیزیک ۲D ترکیب می‌کند.

بازی‌ها مستقیم از فایل‌های `.pooria` نوشته (و اجرا) می‌شوند — برای بازی‌های کوچک نیازی به scaffold پروژه نیست، و ماژول‌های فریم‌ورک در executable `pooria-game` گنجانده شده‌اند به‌طوری که `use Game.`, `use Physics.`, `use UI.` و غیره هرجا کار می‌کند.

## قابلیت‌ها

- **چرخه بازی و پنجره‌سازی** — وضوح منطقی با اندازه ثابت با scaling `fit`، `pixel`، `stretch`، `expand` و `none`، callbackهای مرحله‌ای ثابت، دستیارهای زمان/FPS.
- **نقاشی** — رنگ تمیز، مستطیل/دایره/خط/اجزا وارونه، textureها، spriteها، canvasهای خارج از صفحه، gradien‌ها و read-back پیکسل.
- **متن** — زیرمجموعه فونت داخی که Latin به‌علاوه **فارسی/عرب** را پوشش می‌دهد، با join/شکل‌دهی عرب، ترتیب bidi (RTL)، wrapping و اندازه‌گیری. فونت‌های TrueType (`.ttf`) و bitmap (`.fnt`) سفارشی پشتیبانی می‌شوند.
- **ورودی** — کیبورد، ماوس، لمس و gamepad پشت عمل‌ها و axisهای نام‌گذاری‌شده (`Input.bind("jump", "space")`).
- **صدا** — efektصدای کوتاه (WAV/OGG/MP3/FLAC/QOA)، تونه‌های تولیدی، موسیقی stream (OGG/MP3/WAV/FLAC/QOA/XM/MOD)، volumeها بر اساس bus و یک شنونده صداچین‌شده. بازی‌ها در صورت فقدان دستگاه صوتی با خاموش ادامه می‌دهند.
- **فیزی** — اشیاء صلب Box2D بر اساس متر (x راست، y بالا، درجه در مرز POORIA): مستطیل، دایره، کپسول، بخش‌ها و چندضلعی‌ها؛ حسگرها؛ jointهای distance/rope، hinge، spring و rigid؛ ray cast، queryهای overlap، رویدادهای تماس و حسگر.
- **دستیارهای gameplay** — دوربین (دنبال/zoom/وارونه، تبدیل صفحه↔جهان)، انیمه sprite-sheet، tilemapها، ذرات، وکی/مستطیل، Random پین‌شده، widgetهای رابط (دکمه‌ها، sliderها، checkboxها، نوار progress، ورودی متن، dialogها، joystick فرضی) و بارگذاری دارایی.
- **پشتیبانی headless/خودکارسازی** — દિવ switchهای محیطی برای اجرای تعداد ثابت frame، fix delta time، اسکریپت ورودی و ذخیره خروجی، به‌علاوه یک کامپایل EGL null-window برای CI.

## نیازمندی‌ها

- CMake 3.16 یا جدیدتر
- یک کامپایل‌ر C17: GCC یا Clang. (MSVC پشتیبانی نمی‌شود — روی ویندوز از MinGW-w64 از طریق MSYS2 UCRT64 استفاده کنید.)
- Ninja (توصیه شده) و Python 3 (استفاده می‌شود در زمان کامپایل برای گنجاندن ماژول‌های POORIA)

روی Debian/Ubuntu، پک‌اج‌های استفاده‌شده توسط CI این هستند:

```bash
sudo apt-get install -y ninja-build xorg-dev libgl1-mesa-dev libegl1-mesa-dev libgles2-mesa-dev
```

روی macOS: Command Line Tools Xcode را نصب کنید، سپس `brew install cmake ninja`.

روی ویندوز: از یک shell MSYS2 **UCRT64** با `mingw-w64-ucrt-x86_64-gcc`،
`mingw-w64-ucrt-x86_64-cmake`، `mingw-w64-ucrt-x86_64-ninja`،
`mingw-w64-ucrt-x86_64-python` و `mingw-w64-ucrt-x86_64-mesa` استفاده کنید.

## کامپایل

```bash
git clone https://github.com/xpoorib/pooria-game && cd pooria-game
cmake -S . -B build -G Ninja -DCMAKE_BUILD_TYPE=Release
cmake --build build
```

این `build/pooria-game` (`build/pooria-game.exe` روی ویندوز) را تولید می‌کند.

## ماژول‌ها

| ماژول | هدف |
| --- | --- |
| `Game` | چرخه بازی سطح بالا، پنجره، زمان |
| `Window` | پنجره‌سازی و scaling |
| `Draw` | اجزا نقاشی ۲D |
| `Canvas` | canvasهای خارج از صفحه، read-back پیکسل |
| `Texture` / `Sprite` | textureها و انیمه sprite-sheet |
| `Font` | render متن (Latin + فارسی/عرب) |
| `Input` | کیبورد، ماوس، لمس، gamepad، عمل‌ها/axisهای نام‌گذاری‌شده |
| `Audio` / `Sound` / `Music` | efektصدا، تونه‌ها، موسیقی stream |
| `Physics` | فیزیک Box2D ۲D |
| `Camera` | دنبال/zoom/وارونه دوربین |
| `Tilemap` | tilemapها |
| `Particles` | سیستم‌های ذره |
| `Random` | Random پین‌شده |
| `Vec2` / `Rect` / `Color` | دستیارهای هندسه و رنگ |
| `UI` | widgetهای رابط درون‌بازی |
| `Assets` | بارگذاری دارایی |
| `Log` | لاگ |
| `Animation` | دستیارهای انیمه |

## بیشتر

- [ساختگاه](https://github.com/xpoorib/pooria-game) — مرجع API کامل و مثالها
