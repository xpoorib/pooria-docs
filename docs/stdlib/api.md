# API Layer

<span class="badge badge-stable">Stable</span>

```pooria
use API.
```

JSON REST envelope and validation helpers built on top of the [Web](/stdlib/web) framework.

## Envelopes

### Success

```json
{ "ok": true, "data": ... }
```

### Error

```json
{ "ok": false, "error": { "code": "...", "message": "..." } }
```

## Response Helpers

| Function | Status | Description |
|----------|--------|-------------|
| `API.ok(data)` | 200 | Success envelope |
| `API.created(data)` | 201 | Created envelope |
| `API.no_content()` | 204 | No content |

## Error Helpers

| Function | Status | Code |
|----------|--------|------|
| `API.bad_request(msg)` | 400 | `"bad_request"` |
| `API.unauthorized(msg)` | 401 | `"unauthorized"` |
| `API.forbidden(msg)` | 403 | `"forbidden"` |
| `API.not_found(msg)` | 404 | `"not_found"` |
| `API.conflict(msg)` | 409 | `"conflict"` |
| `API.server_error(msg)` | 500 | `"server_error"` |
| `API.fail(status, code, msg)` | custom | Custom error |

## Request Parsing

| Function | Description |
|----------|-------------|
| `API.body_json(req)` | Parse body as JSON (`""` → `{}`; bad JSON faults with kind `"json"`) |
| `API.body_object(req)` | Body as Map[Any, Any] (non-object raises `"API: ..."`) |
| `API.body_array(req)` | Body as List (non-array raises `"API: ..."`) |
| `API.path_param(req, name)` | Get path parameter (missing raises `"API: ..."`) |
| `API.query_int(req, name, fallback)` | Parse query int (missing/invalid → fallback) |

## Validation

| Function | Description |
|----------|-------------|
| `API.missing_fields(obj, fields)` | List of absent-or-null field names; never raises |
| `API.require(cond, message)` | Raise `"API: ..."` unless cond is true |

## Error Middleware

```pooria
Web.middleware(app, API.errors()).
```

Register **first** among middleware. Converts:
- JSON parse faults (kind `"json"`) → 400 envelopes
- `"API: "`-prefixed validation faults → 400 envelopes
- All other faults → re-raised, become 500s via Web

## Example: CRUD API

```pooria
use Web.
use API.
use JSON.
use Collections.

let app be Web.app().

# Error handling middleware (register first!)
Web.middleware(app, API.errors()).

let store as Map[Text, Any] be {}.

# List all items
Web.get(app, "/items", function(req as Request) as Map[Any, Any]
  return API.ok(store).
end).

# Create item
Web.post(app, "/items", function(req as Request) as Map[Any, Any]
  let body be API.body_object(req).
  let missing be API.missing_fields(body, ["name"]).
  if len(missing) > 0 then
    return API.bad_request("Missing fields: " + JSON.stringify(missing)).
  end
  let id be to_text(len(store) + 1).
  set store[id] to body.
  return API.created({"id": id, "data": body}).
end).

# Get item by ID
Web.get(app, "/items/:id", function(req as Request) as Map[Any, Any]
  let id be API.path_param(req, "id").
  if not Collections.has(store, id) then
    return API.not_found("Item not found").
  end
  return API.ok(store[id]).
end).

Web.serve(app, "127.0.0.1", 8080).
```

## Not in 0.1

- Authentication/authorization primitives
- Pagination helpers
- Content negotiation
- OpenAPI generation
