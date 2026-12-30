# POORIA Test

**ساختگاه:** [`xpoorib/pooria-test`](https://github.com/xpoorib/pooria-test)

فریم‌ورک تست برای POORIA. تست‌ها توابع plain هستند، assertionها فراخوانی‌های plain هستند، و کامپایل‌ر `por` stock آن‌ها را اجرا می‌کند.

```pooria
use testing.

function total(prices as List[Int]) as Int
  let sum be 0.
  for p in prices do
    set sum to sum + p.
  end
  return sum.
end

function test_total() as Void
  testing.equal(total([2, 3]), 5).
end

# @raises fault "out of bounds"
function test_reading_past_the_end() as Void
  let xs be [1].
  print(xs[4]).
end

function test_total_does_not_depend_on_order() as Void
  testing.for_all(testing.tuples([testing.ints(0, 99), testing.ints(0, 99)]),
    function(pair as List[Int]) as Bool
      return total(pair) == total([pair[1], pair[0]]).
    end).
end
```

```console
$ pooria-test run
PASS  cart_test.pooria  3/3 passed  9.0ms
```

## آنچه ارائه می‌دهد

POORIA Test روی **کامپایل‌ر `por` stock** اجرا می‌شود — نیازی به ابزار chain سفارشی نیست. در ماژول `testing` این موارد را در اختیار شما قرار می‌دهد:

| دستیار | هدف |
| --- | --- |
| `testing.equal(actual, expected)` | assert دو مقدار برابر باشند |
| `testing.for_all(generators, predicate)` | تست مبتنی بر property بر اساس مقادیر تولیدی |
| `testing.tuples([...])` | تولید tupleهای مقادیر |
| `testing.ints(lo, hi)` | تولید اعداد صحیح در یک بازه |
| `@raises fault "message"` | annotاسیون: assert یک فراخوانی یک fault داده‌شده را raised می‌کند |

## اجرای تست‌ها

```bash
# اول POORIA را کامپایل کنید (به /fa/guide/installation مراجعه کنید)
por test ./tests        # por stock نیز فایل‌های *_test.pooria را اجرا می‌کند

# یا از runner مخصوص برای خروجی غنی‌تر استفاده کنید:
pooria-test run
```

هر دوی آن‌ها هر فایل `*_test.por` را اجرا می‌کنند. `por test` stock آن‌ها را بررسی و اجرا می‌کند و در صورت شکست با کد غیرصفر خروجی می‌کند؛ `pooria-test` به‌علاوه تعداد passing و زمان‌بندی بر اساس فایل گزارش می‌دهد.

## ساختار

تست‌ها در کنار کد شما قرار می‌گیرند. یک فایل تست، توابعی به نام `test_*` تعریف می‌کند؛ بدن هر تابع، assertionها را انجام می‌دهد. پروژه مثال در ساختگاه (`examples/bank/`) تست واحد، تست یکپارچه، تست property و fakes را سازمان‌دهی‌شده در `tests/`، `tests/integration/`، `tests/fakes/` و `tests/properties_test.pooria` نشان می‌دهد.

## بیشتر

- [ساختگاه](https://github.com/xpoorib/pooria-test) — API کامل، ماژول `testing` و مثال bank
