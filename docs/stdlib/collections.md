# Collections

```pooria
use Collections.
```

Operations over `List` and `Map[Any, Any]` values, including higher-order functions.

## List Operations

| Function | Signature | Description |
|----------|-----------|-------------|
| `Collections.push` | `(list, value)` | Append value to list |
| `Collections.pop` | `(list) as Any` | Remove and return last element |
| `Collections.insert` | `(list, index as Int, value)` | Insert at index |
| `Collections.remove_at` | `(list, index as Int)` | Remove element at index |
| `Collections.index_of` | `(list, value) as Int` | First index of value, -1 if absent |
| `Collections.contains` | `(list, value) as Bool` | Whether list contains value |
| `Collections.reverse` | `(list)` | Reverse in place |
| `Collections.concat` | `(a, b) as List` | Concatenate two lists |
| `Collections.sort` | `(list) as List` | Stable in-place sort |
| `Collections.sum` | `(list as List[Int]) as Int` | Sum of integer list |

### Type Safety

`push` and `insert` type-check their value argument at **compile time**:

```pooria
let ints as List[Int] be [1, 2, 3].
Collections.push(ints, 4).        # OK
# Collections.push(ints, "x").    # COMPILE ERROR: type mismatch
```

For `List[Num]`, pushing an `Int` widens automatically.

### sort

Stable insertion sort, in-place. Uses `cmp` for total ordering across mixed types:

```pooria
let nums be [3, 1, 4, 1, 5, 9].
Collections.sort(nums).
# nums is now [1, 1, 3, 4, 5, 9]
```

### sum

`List[Int]` → `Int`. Empty list → 0.

```pooria
print(to_text(Collections.sum([1, 2, 3, 4]))).  # 10
print(to_text(Collections.sum([]))).             # 0
```

## Higher-Order Functions

| Function | Description |
|----------|-------------|
| `Collections.map_list(list, fn)` | Transform each element |
| `Collections.filter(list, fn)` | Keep elements matching predicate |
| `Collections.reduce(list, init, fn)` | Fold into a single value |
| `Collections.any(list, fn)` | True if any element matches |
| `Collections.all(list, fn)` | True if all elements match |

All take a **typed** anonymous function:

```pooria
use Collections.

let nums be [1, 2, 3, 4, 5].

let doubled be Collections.map_list(nums, function(x as Int) as Int
  return x * 2.
end).
# [2, 4, 6, 8, 10]

let evens be Collections.filter(nums, function(x as Int) as Bool
  return x % 2 == 0.
end).
# [2, 4]

let total be Collections.reduce(nums, 0, function(acc as Int, x as Int) as Int
  return acc + x.
end).
# 15

let has_neg be Collections.any(nums, function(x as Int) as Bool
  return x < 0.
end).
# false

let all_pos be Collections.all(nums, function(x as Int) as Bool
  return x > 0.
end).
# true
```

## Map[Any, Any] Operations

| Function | Signature | Description |
|----------|-----------|-------------|
| `Collections.keys` | `(map) as List` | All keys |
| `Collections.values` | `(map) as List` | All values |
| `Collections.has` | `(map, key) as Bool` | Whether key exists |
| `Collections.remove` | `(map, key)` | Remove key-value pair |

```pooria
let data be {"a": 1, "b": 2, "c": 3}.

let ks be Collections.keys(data).
for k in ks do
  print(k + " = " + to_text(data[k])).
end

print(to_text(Collections.has(data, "b"))).    # true
Collections.remove(data, "b").
print(to_text(Collections.has(data, "b"))).    # false
```

## Comparison Natives

| Function | Description |
|----------|-------------|
| `Collections.cmp(a, b)` | Total ordering: returns -1, 0, or 1 |
| `Collections.eq(a, b)` | Deep equality |

`cmp` orders mixed element types deterministically for `sort`.
