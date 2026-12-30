# IO

```pooria
use IO.
```

توابع ورودی/خروجی کنسول.

## توابع

| تابع | امضا | توضیح |
|-------|-------|--------|
| `IO.line` | `() as Text` | خواندن یک خط از stdin |
| `IO.die` | `(msg as Text) as Void` | چاپ `error: msg` و خروج با کد ۱ |

## مثالها

```pooria
use IO.

let line be IO.line().
print("You typed: " + line).
```

```pooria
use IO.
use Files.

# خروج hard در صورت فقدان فایل موردنیاز
if not Files.exists("config.txt") then
  IO.die("config.txt is required").
end
```

::: tip
برای خروجی عمومی، از تابع پرلود `print()` استفاده کنید. `IO` برای خواندن stdin و خروج hard است.
:::
