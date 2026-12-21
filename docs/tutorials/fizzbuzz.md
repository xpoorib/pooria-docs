# FizzBuzz Tutorial

The classic FizzBuzz exercise — a great way to learn POORIA's control flow.

## The Problem

Print numbers from 1 to 100, but:
- For multiples of 3, print "Fizz"
- For multiples of 5, print "Buzz"
- For multiples of both 3 and 5, print "FizzBuzz"

## Solution

```pooria
for i from 1 to 100 do
  if i % 15 == 0 then
    print("FizzBuzz").
  else if i % 3 == 0 then
    print("Fizz").
  else if i % 5 == 0 then
    print("Buzz").
  else
    print(to_text(i)).
  end
end
```

Save as `fizzbuzz.por` and run:

```bash
por run fizzbuzz.por
```

## Walkthrough

### The Loop

```pooria
for i from 1 to 100 do
  # ...
end
```

`for...from...to` creates a counted loop. `i` takes values 1, 2, 3, ..., 100 (inclusive).

### The Conditions

```pooria
if i % 15 == 0 then
  print("FizzBuzz").
else if i % 3 == 0 then
  print("Fizz").
else if i % 5 == 0 then
  print("Buzz").
else
  print(to_text(i)).
end
```

- `%` is the modulo operator (remainder after division)
- `==` compares for equality
- The whole `if`/`else if`/`else` chain shares **one** `end`
- Each statement ends with `.`

### Why check `% 15` first?

A number divisible by both 3 and 5 is divisible by 15. Checking `i % 15 == 0` first catches this case before the individual checks.

## Variation: Using a Function

```pooria
function fizzbuzz(n as Int) as Void
  for i from 1 to n do
    if i % 15 == 0 then
      print("FizzBuzz").
    else if i % 3 == 0 then
      print("Fizz").
    else if i % 5 == 0 then
      print("Buzz").
    else
      print(to_text(i)).
    end
  end
end

fizzbuzz(100).
```

## Variation: Building a List

```pooria
use Collections.

function fizzbuzz_list(n as Int) as List[Text]
  let result be [].
  for i from 1 to n do
    if i % 15 == 0 then
      Collections.push(result, "FizzBuzz").
    else if i % 3 == 0 then
      Collections.push(result, "Fizz").
    else if i % 5 == 0 then
      Collections.push(result, "Buzz").
    else
      Collections.push(result, to_text(i)).
    end
  end
  return result.
end

let results be fizzbuzz_list(20).
for item in results do
  print(item).
end
```

## Key Takeaways

| Concept | POORIA Syntax |
|---------|---------------|
| Counted loop | `for i from 1 to N do ... end` |
| Modulo | `i % 3` |
| If/else chain | `if ... then ... else if ... else ... end` |
| Number to text | `to_text(i)` |
| Statement end | Every statement ends with `.` |

## Next Steps

- Try the [Word Count](/tutorials/wordcount) tutorial for string processing
- Learn about [functions](/reference/functions) in the reference
- Explore [control flow](/reference/operators) in detail
