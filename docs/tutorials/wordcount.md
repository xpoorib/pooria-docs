# Word Count Tutorial

Count words in text, track frequencies with a map, and display sorted results.

## The Problem

Given a text input, count how many times each word appears and display the results sorted by frequency.

## Solution

```pooria
use Strings.
use Collections.

let text be "the quick brown fox jumps over the lazy dog the fox".

# Split into words and count
let words be Strings.split(Strings.lower(text), " ").
let counts as Map[Text, Int] be {}.

for word in words do
  if Collections.has(counts, word) then
    set counts[word] to counts[word] + 1.
  else
    set counts[word] to 1.
  end
end

# Display sorted results
let keys be Collections.keys(counts).
Collections.sort(keys).

for key in keys do
  print(key + ": " + to_text(counts[key])).
end

print("Total unique words: " + to_text(len(counts))).
```

## Walkthrough

### Step 1: Prepare the Text

```pooria
use Strings.

let text be "the quick brown fox jumps over the lazy dog the fox".
let words be Strings.split(Strings.lower(text), " ").
```

- `Strings.lower()` converts to lowercase for case-insensitive counting
- `Strings.split()` splits on spaces into a `List[Text]`

### Step 2: Count Frequencies

```pooria
let counts as Map[Text, Int] be {}.

for word in words do
  if Collections.has(counts, word) then
    set counts[word] to counts[word] + 1.
  else
    set counts[word] to 1.
  end
end
```

- `Collections.has()` checks if a key exists in the map
- `counts[word]` accesses the current count
- `set ... to ...` updates the map entry

### Step 3: Sort and Display

```pooria
let keys be Collections.keys(counts).
Collections.sort(keys).

for key in keys do
  print(key + ": " + to_text(counts[key])).
end
```

## Reading from a File

```pooria
use Strings.
use Collections.
use Files.

let content be Files.read("input.txt").
let words be Strings.split(Strings.lower(Strings.trim(content)), " ").

let counts as Map[Text, Int] be {}.
for word in words do
  if len(word) > 0 then
    if Collections.has(counts, word) then
      set counts[word] to counts[word] + 1.
    else
      set counts[word] to 1.
    end
  end
end

let keys be Collections.keys(counts).
Collections.sort(keys).
for key in keys do
  print(key + ": " + to_text(counts[key])).
end
```

## Key Takeaways

| Concept | POORIA Syntax |
|---------|---------------|
| String splitting | `Strings.split(text, sep)` |
| Lowercase | `Strings.lower(text)` |
| Map[Any, Any] operations | `Collections.has()`, `Collections.keys()` |
| Map[Any, Any] access | `counts[key]` |
| Sorting | `Collections.sort(list)` |
| File reading | `Files.read(path)` |

## Next Steps

- Try the [Statistics Calculator](/tutorials/stats) tutorial
- Learn about [Map[Any, Any]s](/reference/variables#map-literals) in the reference
- Explore the [Collections](/stdlib/collections) module
