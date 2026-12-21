# Database

<span class="badge badge-stable">Stable</span>

```pooria
use DB.
```

A persistent key-value database with pages, B-tree index, write-ahead log (WAL), transactions, and file locking — all implemented in POORIA.

## Opening a Database

```pooria
use DB.

let db be DB.open("mydata").
# Creates mydata.pdb, mydata.idx, mydata.wal if they don't exist
```

## Core Operations

| Function | Signature | Description |
|----------|-----------|-------------|
| `DB.open` | `(path as Text) as Map` | Open/create a database |
| `DB.get` | `(db, key as Text) as Any` | Get value by key (`nil` if missing) |
| `DB.put` | `(db, key as Text, value as Text) as Void` | Store a key-value pair |
| `DB.delete` | `(db, key as Text) as Bool` | Delete a key; returns whether it existed |
| `DB.has` | `(db, key as Text) as Bool` | Check if key exists |
| `DB.close` | `(db) as Void` | Close the database |

## Transactions

```pooria
DB.begin(db).
# ... operations ...
DB.commit(db).
```

Or rollback:

```pooria
DB.begin(db).
# ... operations ...
DB.rollback(db).
```

## Batch Operations

| Function | Description |
|----------|-------------|
| `DB.keys(db)` | List all keys |
| `DB.count(db)` | Number of entries |
| `DB.clear(db)` | Remove all entries |

## Architecture

The database uses a **page-based** storage model:

- **Pages**: Fixed-size blocks for data storage
- **B-tree Index**: Keys are indexed for O(log n) lookup
- **WAL (Write-Ahead Log)**: Crash recovery — operations are logged before being applied
- **Transactions**: Atomic multi-operation batches
- **File Locking**: Exclusive access via OS-level locks

## Example

```pooria
use DB.

# Open database
let db be DB.open("users").

# Simple operations
DB.put(db, "user:1", "{\"name\": \"Alice\", \"age\": 30}").
DB.put(db, "user:2", "{\"name\": \"Bob\", \"age\": 25}").

let alice be DB.get(db, "user:1").
print(alice).

# Transaction
DB.begin(db).
DB.put(db, "user:3", "{\"name\": \"Carol\"}").
DB.delete(db, "user:2").
DB.commit(db).

# Check state
print(to_text(DB.has(db, "user:2"))).    # false
print(to_text(DB.has(db, "user:3"))).    # true
print(to_text(DB.count(db))).            # 2

# List keys
for key in DB.keys(db) do
  print(key + " = " + DB.get(db, key)).
end

DB.close(db).
```

## Combining with Web + API

```pooria
use Web.
use API.
use DB.
use JSON.

let app be Web.app().
let db be DB.open("api-data").

Web.middleware(app, API.errors()).

Web.get(app, "/data/:key", function(req as Map) as Map
  let key be API.path_param(req, "key").
  let val be DB.get(db, key).
  if val == nil then
    return API.not_found("Key not found").
  end
  return API.ok({"key": key, "value": val}).
end).

Web.put(app, "/data/:key", function(req as Map) as Map
  let key be API.path_param(req, "key").
  let body be API.body_json(req).
  DB.put(db, key, JSON.stringify(body)).
  return API.ok({"stored": key}).
end).

Web.serve(app, "127.0.0.1", 8080).
```

## Not in 0.1

- Query language / SQL
- Secondary indexes
- Range queries
- Compaction / vacuum
- Replication
