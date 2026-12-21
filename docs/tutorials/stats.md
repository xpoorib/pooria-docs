# Statistics Calculator Tutorial

Calculate mean, median, and standard deviation — exercising functions, lists, and numeric widening.

## The Problem

Given a list of integers, calculate:
- **Mean** (average)
- **Median** (middle value)
- **Standard deviation**

## Solution

```pooria
use Math.
use Collections.

function mean(data as List[Int]) as Num
  let total be Collections.sum(data).
  let n be len(data).
  return total / n.
end

function median(data as List[Int]) as Num
  let sorted be Collections.concat(data, []).
  Collections.sort(sorted).
  let n be len(sorted).
  if n % 2 == 1 then
    return sorted[n / 2].
  else
    let mid be n / 2.
    return (sorted[mid - 1] + sorted[mid]) / 2.
  end
end

function stddev(data as List[Int]) as Num
  let m be mean(data).
  let sum_sq as Num be 0.0.
  for x in data do
    let diff be x - m.
    set sum_sq to sum_sq + diff * diff.
  end
  return Math.sqrt(sum_sq / len(data)).
end

# Test data
let scores be [85, 92, 78, 95, 88, 76, 90, 84, 91, 87].

print("Scores: " + to_text(scores)).
print("Count:  " + to_text(len(scores))).
print("Mean:   " + to_text(mean(scores))).
print("Median: " + to_text(median(scores))).
print("StdDev: " + to_text(stddev(scores))).
```

## Walkthrough

### Int → Num Widening

```pooria
function mean(data as List[Int]) as Num
  let total be Collections.sum(data).    # returns Int
  let n be len(data).                    # returns Int
  return total / n.                      # Int / Int → Int, then widens to Num
end
```

The return type is `Num`. The `Int` result of `total / n` is automatically widened to `Num` — this is the only implicit conversion in the language.

### Working with Lists

```pooria
let sorted be Collections.concat(data, []).
Collections.sort(sorted).
```

`concat` with an empty list creates a copy (so we don't mutate the original). `sort` sorts in place.

### Math Functions

```pooria
return Math.sqrt(sum_sq / len(data)).
```

`Math.sqrt` takes a `Num` and returns a `Num`. The division `sum_sq / len(data)` produces a `Num` because `sum_sq` is already `Num`.

## Expected Output

```
Scores: [85, 92, 78, 95, 88, 76, 90, 84, 91, 87]
Count:  10
Mean:   86
Median: 87
StdDev: 5.5...
```

## Key Takeaways

| Concept | POORIA Syntax |
|---------|---------------|
| Functions | `function name(params) as Type ... end` |
| Int → Num widening | Automatic at return, assignment, arguments |
| List operations | `Collections.sum`, `Collections.sort`, `Collections.concat` |
| Math | `Math.sqrt` |
| For-in loop | `for x in list do ... end` |

## Next Steps

- Try the [Web Server](/tutorials/web-server) tutorial
- Learn about [functions](/reference/functions) in the reference
- Explore the [Math](/stdlib/math) module
