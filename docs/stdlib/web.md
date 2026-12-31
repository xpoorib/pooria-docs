# Web Framework

<span class="badge badge-stable">Stable</span>

```pooria
use Web.
```

An HTTP/1.1 server framework built over `Net` sockets. Build a complete web service with routing, middleware, and static file serving — no external server needed.

## Application Setup

```pooria
use Web.

let app be Web.app().
Web.get(app, "/", function(req as Request) as Map[Any, Any]
  return Web.text("Hello, POORIA!").
end).
Web.serve(app, "127.0.0.1", 8080).
```

## Request Record

Handlers receive a `Request` record with these fields:

| Field | Type | Description |
|-------|------|-------------|
| `method` | `Text` | HTTP method |
| `path` | `Text` | Percent-decoded path (always starts `/`) |
| `query` | `Map[Text, Text]` | Decoded query parameters |
| `params` | `Map[Text, Text]` | Path parameters (`:name` segments) |
| `headers` | `Map[Text, Text]` | Header names lowercased |
| `body` | `Text` | Body trimmed to Content-Length |

## Routing

```pooria
Web.get(app, "/users", handler).
Web.post(app, "/users", handler).
Web.put(app, "/users/:id", handler).
Web.patch(app, "/users/:id", handler).
Web.del(app, "/users/:id", handler).
```

- `:name` segments capture into `req.params`
- Trailing slashes are ignored
- Routes match in registration order
- Wrong method on matching path → **405** with `Allow` header
- No match → falls through to static mounts, then **404**

## Response Helpers

| Function | Description |
|----------|-------------|
| `Web.text(body)` | 200 `text/plain` |
| `Web.html(body)` | 200 `text/html` |
| `Web.json(status, value)` | `application/json` with the given status |
| `Web.redirect(location)` | 302 redirect |
| `Web.not_found()` | 404 |
| `Web.bad_request(msg)` | 400 |
| `Web.internal_error(msg)` | 500 |
| `Web.add_header(resp, name, value)` | Add a header to a response |
| `Web.cors(origin)` | CORS middleware factory |

::: warning `Web.json` takes a status code
`Web.json(status, value)` takes **two** arguments — a status code and the value
to serialize. The common `Web.json(value)` form shown in many examples is
**incorrect**; always pass the status explicitly (e.g. `Web.json(200, value)`).
:::

Handlers **MUST** return a response map: `{"status": Int, "headers": Map[Any, Any], "body": Text}`. Anything else becomes a 500.

## Middleware

```pooria
Web.middleware(app, function(req as Request, next as Func) as Map[Any, Any]
  print(req.method + " " + req.path).
  let resp be next(req).
  return resp.
end).
```

Middleware run in registration order around the matched handler. `next(req)` continues the chain.

### CORS

```pooria
Web.middleware(app, Web.cors("*")).
```

Answers `OPTIONS` preflights (204) and adds CORS headers to other requests.

## Static Files

```pooria
Web.mount_static(app, "/static", "./public").
```

## Application API

| Function | Description |
|----------|-------------|
| `Web.app()` | Create a new application |
| `Web.serve(app, host, port)` | Start server (blocks) |
| `Web.match_route(app, path, method)` | Route matching (for testing) |
| `Web.parse_request(text)` | Parse raw HTTP request |
| `Web.parse_query(text)` | Parse query string |
| `Web.percent_decode(text)` | URL decode |
| `Web.format_response(resp)` | Format response to HTTP text |

## Limits

| Limit | Default | Configurable |
|-------|---------|--------------|
| Header block | 16 KiB | `app["config"]` |
| Body | 1 MiB | `app["config"]` |
| Concurrent requests | 1 | Not configurable |

- `Transfer-Encoding: chunked` is rejected
- No keep-alive (every response sends `Connection: close`)
- No TLS in 0.1 — terminate at a reverse proxy

## Complete Example

```pooria
use Web.
use JSON.

let app be Web.app().

# Logging middleware
Web.middleware(app, function(req as Request, next as Func) as Map[Any, Any]
  print(req.method + " " + req.path).
  return next(req).
end).

# CORS
Web.middleware(app, Web.cors("*")).

# Routes
Web.get(app, "/", function(req as Request) as Map[Any, Any]
  return Web.json(200, {"message": "Welcome to POORIA"}).
end).

Web.get(app, "/users/:id", function(req as Request) as Map[Any, Any]
  let id be req.params["id"].
  return Web.json(200, {"id": id, "name": "User " + id}).
end).

Web.post(app, "/users", function(req as Request) as Map[Any, Any]
  let data be JSON.parse(req.body).
  return Web.json(201, {"created": true, "data": data}).
end).

# Static files
Web.mount_static(app, "/static", "./public").

print("Starting server...").
Web.serve(app, "127.0.0.1", 8080).
```

## Not in 0.1

- WebSockets
- HTTP/2
- Streaming request bodies
- Keep-alive
- Server-side sessions/cookies helpers
- Templating
