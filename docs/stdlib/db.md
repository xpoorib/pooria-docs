# Database

<span class="badge badge-stable">Stable</span>

```pooria
use DB.
```

A persistent key-value database with pages, a hash index, a write-ahead log
(WAL), transactions, and file locking — all implemented in POORIA. It is a
**storage-readiness** engine, not a full DBMS.

## Opening a Database

```pooria
use DB.

let db be DB.open("mydata").
# Creates mydata.pdb, mydata.idx, mydata.wal if they don't exist
```

`DB.open(path)` returns a `Db` record. It takes an exclusive `Files.lock` on
`path + ".lock"` with a 2-second timeout. A second `open` of the same path in
one process raises `"DB: already open in this process: ..."`; a locked database
raises `"DB: database is locked by another process: ..."`. `DB.close(db)` flushes,
releases the lock, and closes the database.

## Core Operations

| Function | Signature | Description |
|----------|-----------|-------------|
| `DB.open` | `(path as Text) as Db` | Open/create a database (create-or-recover) |
| `DB.close` | `(db as Db) as Void` | Flush and release the lock |
| `DB.put` | `(db as Db, key as Text, val as List[Any]) as Bool` | Store a record; `val` is a **byte list** |
| `DB.get` | `(db as Db, key as Text) as List[Any]` | Read a record — see the return format below |
| `DB.delete` | `(db as Db, key as Text) as Bool` | Delete a key; returns whether it existed |
| `DB.keys` | `(db as Db) as List[Any]` | Every key, sorted (committed index only) |
| `DB.begin` | `(db as Db) as Void` | Start a transaction |
| `DB.commit` | `(db as Db) as Void` | Make the transaction durable |
| `DB.rollback` | `(db as Db) as Void` | Discard the transaction |
| `DB.integrity` | `(db as Db) as List[Any]` | `[ok_pages, bad_pages]` |
| `DB.last_recovery` | `Int` | Page images replayed by the last `open()` |

### `DB.get` return format

`DB.get` does **not** return a bare value or `nil`. It returns a **two-element
`List[Any]`**:

| Result | Meaning |
|--------|---------|
| `[1, value]` | The key exists; `value` is the stored **byte list** |
| `[0, []]` | The key is absent |
| `[-1, []]` | The stored record is corrupt |

Always check the status element before using the value:

```pooria
use Conversion.

let result be DB.get(db, "user:1").
if result[0] == 1 then
  # result[1] is the stored byte list (List[Int]); narrow it first
  let bytes be Conversion.expect_list(result[1]).
  let text be Binary.bytes_str(bytes).
  print(text).
else
  print("key not found").
end
```

### `DB.put` takes bytes

`DB.put(db, key, val)` stores `val` as a **`List[Int]` byte list**, not a
`Text`. To store JSON text, encode it to bytes first:

```pooria
use JSON.
use Binary.

let record be JSON.stringify({"name": "Alice", "age": 30}).
DB.put(db, "user:1", Binary.str_bytes(record)).
```

To read it back, decode the bytes:

```pooria
let result be DB.get(db, "user:1").
if result[0] == 1 then
  let bytes be Conversion.expect_list(result[1]).
  let text be Binary.bytes_str(bytes).
  let data be JSON.parse(text).
  print(data["name"]).
end
```

## Transactions

```pooria
DB.begin(db).
DB.put(db, "user:3", Binary.str_bytes("{\"name\": \"Carol\"}")).
DB.delete(db, "user:2").
DB.commit(db).
```

Or roll back:

```pooria
DB.begin(db).
DB.put(db, "user:3", Binary.str_bytes("{\"name\": \"Carol\"}")).
DB.rollback(db).
# The put above is discarded
```

`begin`/`commit`/`rollback` must be called inside a transaction; calls outside
one raise. `commit` writes the WAL durably first, then applies the index, then
writes pages durably (redo order). `rollback` discards the in-memory page
images. Non-transactional `put` writes pages directly (no WAL redo path).

## Records (Format v1)

Records are stored as: `[version u8=1][klen u16][vlen u16][key][value][crc32]`.
Helper functions are exported for working with the record format directly:

| Function | Description |
|----------|-------------|
| `DB.make_record(key, val)` | Build a record byte list from a key and a value byte list |
| `DB.record_ok(r)` | `true` when the record is well-formed (version, lengths, CRC) |
| `DB.record_value(r)` | The value bytes of a record |

`DB.get` on a corrupt record returns `[-1, []]` — never a partial value.

## Architecture

The database uses a **page-based** storage model:

- **Pages:** Fixed-size 4096-byte blocks for data storage
- **Hash index:** 64-bucket hash index over keys
- **WAL (Write-Ahead Log):** Crash recovery — operations are logged before being applied
- **Transactions:** Atomic multi-operation batches
- **File Locking:** Exclusive access via OS-level advisory locks

On `open`, the database replays committed WAL images (idempotent redo),
truncates a torn tail, and checkpoints the log to empty. The replayed count is
exposed as `DB.last_recovery`.

## Example

```pooria
use DB.
use JSON.
use Binary.
use Conversion.

# Open database
let db be DB.open("users").

# Store records (DB.put takes a byte list)
DB.put(db, "user:1", Binary.str_bytes("{\"name\": \"Alice\", \"age\": 30}")).
DB.put(db, "user:2", Binary.str_bytes("{\"name\": \"Bob\", \"age\": 25}")).

# Read back
let result be DB.get(db, "user:1").
if result[0] == 1 then
  let bytes be Conversion.expect_list(result[1]).
  let text be Binary.bytes_str(bytes).
  print(JSON.parse(text)["name"]).    # Alice
end

# Transaction
DB.begin(db).
DB.put(db, "user:3", Binary.str_bytes("{\"name\": \"Carol\"}")).
DB.delete(db, "user:2").
DB.commit(db).

# Check state via DB.get
let r2 be DB.get(db, "user:2").
print(to_text(r2[0])).    # 0 (absent)
let r3 be DB.get(db, "user:3").
print(to_text(r3[0])).    # 1 (present)

# List keys
for key in DB.keys(db) do
  print(key).
end

DB.close(db).
```

## Combining with Web + API

```pooria
use Web.
use API.
use DB.
use JSON.
use Binary.
use Conversion.

let app be Web.app().
let db be DB.open("api-data").

Web.middleware(app, API.errors()).

Web.get(app, "/data/:key", function(req as Request) as Map[Any, Any]
  let key be API.path_param(req, "key").
  let result be DB.get(db, key).
  if result[0] == 0 then
    return API.not_found("Key not found").
  end
  let bytes be Conversion.expect_list(result[1]).
  let text be Binary.bytes_str(bytes).
  return API.ok({"key": key, "value": JSON.parse(text)}).
end).

Web.put(app, "/data/:key", function(req as Request) as Map[Any, Any]
  let key be API.path_param(req, "key").
  let body be API.body_json(req).
  DB.put(db, key, Binary.str_bytes(JSON.stringify(body))).
  return API.ok({"stored": key}).
end).

Web.serve(app, "127.0.0.1", 8080).
```

## Limits

- Page size 4096 B; keys/values sized to fit a page
- 64-bucket hash index
- Single writer (concurrent writers are rejected, never queued)
- No queries, secondary indexes, compaction, replication, or fairness
  guarantees on lock waits

## Not in 0.1

- SQL / query language
- Cursors / scan API
- Secondary indexes
- Range queries
- TTL
- Backups
- Multi-writer concurrency
- Compaction / vacuum
- Replication
