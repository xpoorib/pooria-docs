# JSON CRUD API Tutorial

Build a complete REST API using the Web, API, and DB modules — a full web service running in POORIA alone.

## The Project

A simple task management API with:
- Create tasks (POST)
- List tasks (GET)
- Get a task by ID (GET)
- Update a task (PUT)
- Delete a task (DELETE)

## Complete Code

```pooria
use Web.
use API.
use DB.
use JSON.
use Collections.

# Open database
let db be DB.open("tasks").

# Create app
let app be Web.app().

# Error handling middleware (register first!)
Web.middleware(app, API.errors()).

# CORS
Web.middleware(app, Web.cors("*")).

# List all tasks
Web.get(app, "/tasks", function(req as Map) as Map
  let keys be DB.keys(db).
  let tasks be [].
  for key in keys do
    let val be DB.get(db, key).
    let task be JSON.parse(val).
    Collections.push(tasks, {"id": key, "data": task}).
  end
  return API.ok(tasks).
end).

# Get task by ID
Web.get(app, "/tasks/:id", function(req as Map) as Map
  let id be API.path_param(req, "id").
  let val be DB.get(db, id).
  if val == nil then
    return API.not_found("Task not found").
  end
  return API.ok({"id": id, "data": JSON.parse(val)}).
end).

# Create task
Web.post(app, "/tasks", function(req as Map) as Map
  let body be API.body_object(req).
  let missing be API.missing_fields(body, ["title"]).
  if len(missing) > 0 then
    return API.bad_request("Missing fields: " + JSON.stringify(missing)).
  end
  let id be to_text(Time.now()).
  DB.put(db, id, JSON.stringify(body)).
  return API.created({"id": id, "data": body}).
end).

# Update task
Web.put(app, "/tasks/:id", function(req as Map) as Map
  let id be API.path_param(req, "id").
  if not DB.has(db, id) then
    return API.not_found("Task not found").
  end
  let body be API.body_object(req).
  DB.put(db, id, JSON.stringify(body)).
  return API.ok({"id": id, "data": body}).
end).

# Delete task
Web.del(app, "/tasks/:id", function(req as Map) as Map
  let id be API.path_param(req, "id").
  if DB.delete(db, id) then
    return API.no_content().
  else
    return API.not_found("Task not found").
  end
end).

print("Task API running on http://127.0.0.1:8080").
Web.serve(app, "127.0.0.1", 8080).
```

## Walkthrough

### Database Setup

```pooria
let db be DB.open("tasks").
```

Creates `tasks.pdb`, `tasks.idx`, and `tasks.wal` files for persistent storage.

### Error Middleware

```pooria
Web.middleware(app, API.errors()).
```

Catches JSON parse errors and validation faults, converting them to 400 envelopes.

### Validation

```pooria
let body be API.body_object(req).
let missing be API.missing_fields(body, ["title"]).
if len(missing) > 0 then
  return API.bad_request("Missing fields: " + JSON.stringify(missing)).
end
```

`API.body_object` parses the body and ensures it's a Map. `API.missing_fields` checks for required fields.

### Response Envelopes

All responses use the API envelope format:

**Success:**
```json
{ "ok": true, "data": { ... } }
```

**Error:**
```json
{ "ok": false, "error": { "code": "not_found", "message": "Task not found" } }
```

## Testing with curl

```bash
# Create a task
curl -X POST http://127.0.0.1:8080/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Learn POORIA", "done": false}'

# List all tasks
curl http://127.0.0.1:8080/tasks

# Get a specific task
curl http://127.0.0.1:8080/tasks/1234567890

# Update a task
curl -X PUT http://127.0.0.1:8080/tasks/1234567890 \
  -H "Content-Type: application/json" \
  -d '{"title": "Learn POORIA", "done": true}'

# Delete a task
curl -X DELETE http://127.0.0.1:8080/tasks/1234567890
```

## Key Takeaways

| Concept | Module |
|---------|--------|
| HTTP routing | `Web` |
| JSON envelopes | `API` |
| Persistent storage | `DB` |
| JSON parse/stringify | `JSON` |
| Validation | `API.missing_fields`, `API.require` |
| Error handling | `API.errors()` middleware |
| Path parameters | `API.path_param(req, name)` |
| Body parsing | `API.body_object(req)` |

## Architecture

```
┌──────────┐    ┌──────────┐    ┌──────────┐
│  Client   │───►│   Web    │───►│   API    │
│ (curl)    │    │ (routes) │    │(envelopes)│
└──────────┘    └──────────┘    └──────────┘
                     │                │
                     ▼                ▼
                ┌──────────┐    ┌──────────┐
                │   JSON   │    │    DB    │
                │(parse/   │    │(persist) │
                │ stringify)│    └──────────┘
                └──────────┘
```

## Next Steps

- Explore the [Web](/stdlib/web), [API](/stdlib/api), and [DB](/stdlib/db) references
- Learn about [error handling](/reference/errors) in depth
- Read the [Package Manager](/tools/package-manager) docs to share your API
