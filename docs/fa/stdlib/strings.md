# Strings

```pooria
use Strings.
```

توابع دستکاری متن. همه ایندکس‌ها و طولها بر اساس **کدنویسه**، نه بایت هستند.

## توابع

| تابع | امضا | توضیح |
|-------|-------|--------|
| `Strings.length` | `(t as Text) as Int` | تعداد کدنویسها |
| `Strings.slice` | `(t as Text, from as Int, to as Int) as Text` | زیرمتن [from, to) |
| `Strings.find` | `(t as Text, sub as Text) as Int` | ایندکس اولین یاب، -۱ اگر یافت نشد |
| `Strings.contains` | `(t as Text, sub as Text) as Bool` | آیا `t` `sub` را در خود دارد |
| `Strings.replace` | `(t as Text, old as Text, new as Text) as Text` | جایگزینی همه رویدادها |
| `Strings.split` | `(t as Text, sep as Text) as List[Text]` | تقسیم بر جداکننده |
| `Strings.upper` | `(t as Text) as Text` | حروف بزرگ |
| `Strings.lower` | `(t as Text) as Text` | حروف کوچک |
| `Strings.trim` | `(t as Text) as Text` | حذف فاصله آغاز و پایان |
| `Strings.starts_with` | `(t as Text, prefix as Text) as Bool` | با پیش‌وندِ başlayد؟ |
| `Strings.ends_with` | `(t as Text, suffix as Text) as Bool` | با پس‌وندِ پایاند؟ |
| `Strings.join` | `(parts as List[Text], sep as Text) as Text` | الحاق با جداکننده |
| `Strings.repeat` | `(t as Text, count as Int) as Text` | تکرار N بار |
| `Strings.reverse` | `(t as Text) as Text` | وارون‌سازی کدنویس |
| `Strings.capitalize` | `(t as Text) as Text` | بزرگ‌سازی نویسه اول |
| `Strings.count` | `(t as Text, sub as Text) as Int` | شمارش رویدادهای غیرعبوری |

## معنای حاشیه

### slice

`Strings.slice(t, from, to)` مقادیر خارج از محدوده را محدود می‌کند:

```pooria
Strings.slice("hello", 1, 4).   # "ell"
Strings.slice("hello", -5, 99).  # "hello"
```

### find

`find` ایندکس کدنویس را برمی‌گرداند، -۱ وقتی که نیافت شد؛ الگوی خالی → ۰.

### replace

`replace` با الگوی خالی، متن را تغییر‌ناپذیر برمی‌گرداند.

### split

`split(t, "")` به کدنویس‌های تک‌تک تقسیم می‌شود؛ دیگر تقسیم‌ها فیلدهای خالی را نگه می‌دارند.

### count

`count(t, sub)` رویدادهای **غیرعبوری** را شمارش می‌کند و برای `sub` خالی ۰ برمی‌گرداند.

### repeat

`repeat` محافظت می‌کند: شمارش منفی، شمارش > ۱۰⁷، یا نتیجه > ۱۰۰ میلیون بایت، `fault` raised می‌کند.

## مثال

```pooria
use Strings.

let msg be "Hello, World!".
print(Strings.upper(msg)).          # HELLO, WORLD!
print(Strings.lower(msg)).          # hello, world!
print(Strings.contains(msg, "World")).  # true
print(Strings.replace(msg, "World", "POORIA")).  # Hello, POORIA!
```
