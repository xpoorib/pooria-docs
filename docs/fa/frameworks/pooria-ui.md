# POORIA UI

**ساختگاه:** [`xpoorib/pooria-ui`](https://github.com/xpoorib/pooria-ui)

**فریم‌ورک رابط کاربری رسمی برای POORIA** — پنجره‌های برنامه بوم‌مل، یک مجموعه widget کامل، layoutهای deklarative، وضعیت واکنشی، تم‌سازی، نقاشی canvas، Unicode + فارسی RTL، dialog، clipboard، قابلیت دستیابی و high-DPI، از طریق یک API POORIA تمیز.

## قابلیت‌ها

- **پنجره‌های بوم‌مل** — پنجره‌های واقعی OS (renderer SDL2)، قابل تغییر اندازه، آگاه از high-DPI، pump رویداد driven از POORIA.
- **widgetها** — label، button، input، checkbox، radio، slider، progress، separator، image، canvas، list، dropdown، table، tree، tabs، menubar، menu، menuitem، scroll، spacer — به‌علاوه containers root/box (`vbox`/`hbox`).
- **layoutها** — ساخت درختی deklarative `ui.view(parent, {…})` با grow/shrink، padding/gap، align/justify، مکان‌گذاری مطلق، محدوده min/max؛ موتور measure/arrange دو‌مرحله‌ای.
- **رویدادها + وضعیت واکنشی** — مپ‌های رویداد تایپ‌شده (`click`، `input`، `change`، `select`، `key`، `menu`، `sort`، `wheel`، …)، یک `Store` با subscription و binding دو‌طرفه‌مانند `ui.bind(widget, store, key, prop)`.
- **تم‌ها** — light/dark داخی، override رنگ بر اساس widget، تغییر `app.theme` در زمان اجرا.
- **نقاشی canvas** — مستطیل، خط، دایره، polyline، متن، تصویر، clipping؛ خروجی PNG/BMP.
- **Unicode & RTL** — شکل‌دهی HarfBuzz + bidi FriBidi، متن فارسی به‌درستی render می‌شود، fallback فونت بر اساس کدنویس ( شامل درختی‌های CJK).
- **dialog و clipboard** — dialog پیام modal، dialogهای باز/ذخیره فایل سبک بوم‌مل، get/set clipboard.
- **قابلیت دستیابی و کیبورد** — پنجولش تمرکز (Tab/Shift+Tab)، محدوده تمرکز modal، شتاب‌دهنده menu (`Ctrl+S`…)، خروجی درخت دسترسی.
- **انیمه‌ها** — هر خاصیت عددی widget را با easings تنظیم می‌کند.

## پشتیبانی پلتفرم

ترتیب اولویت: **ویندوز → لینوکس → macOS**.

| پلتفرم | وضعیت |
| --- | --- |
| لینوکس | پشتیبانی‌شده، تست CI در هر push (کامپایل استاتیک SDL2/FreeType/HarfBuzz/FriBidi) |
| ویندوز | پشتیبانی‌شده، تست CI (MSYS2 UCRT64: کامپایل + مجموعه تست سبز) |
| macOS | انتظار کاركردن (مسیرهای POSIX)؛ از طریق workflow دستی «Portable CI» تمرین می‌شود |

هیچ کتابخانه سیستمی لازم نیست: `tools/deps.sh` وابستگی‌های استاتیک پین‌شده را از منبع کامپایل می‌کند (SDL2، FreeType، HarfBuzz، FriBidi).

## کامپایل از منبع

نیازمندی‌ها: `git`، `python3`، و `cmake` + `ninja` + `meson`
(`pip3 install --user cmake ninja meson` کافی است)، یک ابزار chain C.

```bash
git clone https://github.com/xpoorib/pooria-ui
cd pooria-ui
bash tools/build.sh          # وابستگی‌ها → runtime زبان patch‌شده → bin/por-pui
```

`bin/por-pui` ابزار chain POORIA است که لایه بوم‌مل UI در آن linked شده — یک `por` drop-in است (check / test / run / fmt / lint / doc / init / install / publish / …) به‌علاوه همه nativeهای `ui_*`.

## اجرای دموها

```bash
./bin/por-pui run demos/calculator.pooria   # محاسبه‌گر
./bin/por-pui run demos/gallery.pooria      # همه widget، تم‌ها، RTL، canvas
./bin/por-pui run demos/editor.pooria       # ویرایشگر متن (باز/ذخیره،منوها)
./bin/por-pui run demos/filemgr.pooria      # مدیریت فایل
./bin/por-pui run demos/dashboard.pooria    # فروشگاه KPI، جدول مرتب‌سازی‌پذیر، tabs
```

smoke بدون نمایش (استفاده شده توسط CI):

```bash
SDL_VIDEODRIVER=dummy POORIA_UI_SMOKE_FRAMES=8 ./bin/por-pui run demos/gallery.pooria
```

## استفاده در برنامه خود

پادکست `ui` را با پادکست‌منجر POORIA نصب کنید (رجیستری درختی `registry/` این ساختگاه است، ارائه‌شده از raw.githubusercontent):

```bash
por init my-app && cd my-app
por install ui --registry https://raw.githubusercontent.com/xpoorib/pooria-ui/main/registry
```

```pooria
use ui.

let app be ui.app("Hello", 480, 320).
let body as Int be ui.view(app, {"kind": "vbox", "props": {"padding": 16.0, "gap": 8.0}}).
let lbl as Int be ui.view(body, {"kind": "label", "props": {"text": "Hello, POORIA UI!"}}).
let btn as Int be ui.view(body, {"kind": "button", "props": {"text": "Click me"}}).
ui.on(btn, "click", function(ev as Map[Any, Any]) as Void
  ui.set_prop(lbl, "text", "Clicked!").
end).
ui.run(app).
```

با runtime مجهز به UI اجرا کنید (`bin/por-pui run app.pooria`، یا `por` وقتی لایه بوم‌مل به upstream اضافه شد).

## API کامل

مرجع API کامل — هر تابع، نوع widget، خاصیت، رویداد، فروشگاه، عملیات canvas و dialog — در
[`docs/api.md`](https://github.com/xpoorib/pooria-ui/blob/main/docs/api.md) در ساختگاه است.

## تست‌ها و CI

```bash
./bin/por-pui test          # مجموعه تست POORIA (tests/*_test.pooria)
```
