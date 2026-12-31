# Web Server Tutorial

Build an HTTP server with routing, middleware, and static file serving using the `Web` module.

## Basic Server

```pooria
use Web.

let app be Web.app().

Web.get(app, "/", function(req as Request) as Map[Any, Any]
  return Web.html("<h1>Hello from POORIA!</h1>").
end).

print("Starting server on http://127.0.0.1:8080").
Web.serve(app, "127.0.0.1", 8080).
```

Run it:

```bash
por run server.pooria
```

Visit `http://127.0.0.1:8080` in your browser.

## Adding Routes

```pooria
use Web.
use JSON.

let app be Web.app().

# Home page
Web.get(app, "/", function(req as Request) as Map[Any, Any]
  return Web.html("<h1>POORIA Web Server</h1>").
end).

# JSON endpoint
Web.get(app, "/api/status", function(req as Request) as Map[Any, Any]
  return Web.json(200, {"status": "ok", "version": "0.1.0"}).
end).

# Path parameters
Web.get(app, "/users/:id", function(req as Request) as Map[Any, Any]
  let id be req.params["id"].
  return Web.json(200, {"id": id, "name": "User " + id}).
end).

# POST handler
Web.post(app, "/users", function(req as Request) as Map[Any, Any]
  let data be JSON.parse(req.body).
  return Web.json(201, {"created": true, "data": data}).
end).

Web.serve(app, "127.0.0.1", 8080).
```

::: tip `Web.json` takes a status code
The second argument to `Web.json` is the HTTP status code. Always pass it
explicitly — `Web.json(200, value)`, `Web.json(201, value)`, and so on.
:::

## Adding Middleware

```pooria
use Web.
use Time.

let app be Web.app().

# Logging middleware
Web.middleware(app, function(req as Request, next as Func) as Map[Any, Any]
  let start be Time.clock().
  let resp be next(req).
  let elapsed be Time.elapsed(start).
  print(req.method + " " + req.path + " - " + to_text(elapsed) + "s").
  return resp.
end).

# CORS middleware
Web.middleware(app, Web.cors("*")).

Web.get(app, "/", function(req as Request) as Map[Any, Any]
  return Web.text("Hello!").
end).

Web.serve(app, "127.0.0.1", 8080).
```

## Static File Serving

```pooria
use Web.

let app be Web.app().

# Serve files from ./public at /static
Web.mount_static(app, "/static", "./public").

Web.get(app, "/", function(req as Request) as Map[Any, Any]
  return Web.html("<h1>Home</h1><img src='/static/logo.png'>").
end).

Web.serve(app, "127.0.0.1", 8080).
```

## Query Parameters

```pooria
use Web.

let app be Web.app().

Web.get(app, "/search", function(req as Request) as Map[Any, Any]
  let q be req.query["q"].
  if q == nil then
    return Web.bad_request("Missing 'q' parameter").
  end
  return Web.json(200, {"query": q, "results": []}).
end).

Web.serve(app, "127.0.0.1", 8080).
```

Test: `http://127.0.0.1:8080/search?q=pooria`

## Response Helpers Reference

| Helper | Returns |
|--------|---------|
| `Web.text(body)` | 200 `text/plain` |
| `Web.html(body)` | 200 `text/html` |
| `Web.json(status, value)` | `application/json` with the given status |
| `Web.redirect(location)` | 302 redirect |
| `Web.not_found()` | 404 |
| `Web.bad_request(msg)` | 400 |
| `Web.internal_error(msg)` | 500 |

Handlers **MUST** return a response map (`{"status": Int, "headers": Map[Any, Any], "body": Text}`).
Anything else becomes a 500.

## Key Takeaways

| Concept | POORIA Syntax |
|---------|---------------|
| Create app | `Web.app()` |
| Add route | `Web.get(app, path, handler)` |
| Path params | `:name` in path, `req.params["name"]` |
| Query params | `req.query["key"]` |
| Middleware | `Web.middleware(app, fn)` |
| Responses | `Web.text` / `Web.html` / `Web.json(status, value)` / `Web.redirect` |
| Start server | `Web.serve(app, host, port)` |
| Static files | `Web.mount_static(app, prefix, dir)` |

## Next Steps

- Build a full [JSON CRUD API](/tutorials/api-crud)
- Explore the [Web module](/stdlib/web) reference
- Learn about the [API layer](/stdlib/api) for REST envelopes
