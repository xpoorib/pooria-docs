# POORIA Test

**Repo:** [`xpoorib/pooria-test`](https://github.com/xpoorib/pooria-test)

The testing framework for POORIA. Tests are plain functions, assertions are
plain calls, and the stock `por` compiler runs them.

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

## What It Provides

POORIA Test runs on the **stock `por` compiler** — no custom toolchain needed.
It gives you, in the `testing` module:

| Helper | Purpose |
| --- | --- |
| `testing.equal(actual, expected)` | Assert two values are equal |
| `testing.for_all(generators, predicate)` | Property-based testing over generated values |
| `testing.tuples([...])` | Generate tuples of values |
| `testing.ints(lo, hi)` | Generate integers in a range |
| `@raises fault "message"` | Annotation: assert a call raises a given fault |

## Running Tests

```bash
# Build POORIA first (see /guide/installation)
por test ./tests        # the stock por also runs *_test.pooria files

# Or use the dedicated runner for richer output:
pooria-test run
```

Both run every `*_test.pooria` file. The stock `por test` checks and runs them
and exits non-zero on failure; `pooria-test` additionally reports pass counts
and timing per file.

## Structure

Tests live alongside your code. A test file declares functions named
`test_*`; each function body makes assertions. The example project in the repo
(`examples/bank/`) shows unit tests, integration tests, property tests and fakes
organized into `tests/`, `tests/integration/`, `tests/fakes/`, and `tests/properties_test.pooria`.

## More

- [Repository](https://github.com/xpoorib/pooria-test) — full API, the `testing` module, and the bank example
