# Web Server Tutorial

Build an HTTP server with routing, middleware, and static file serving using the `Web` module.

## Basic Server

```pooria
use Web.

let app be Web.app().

Web.get(app, "/", function(req as Map) as Map
  return Web.response_html("<h1>Hello from POORIA!</h1>").
end).

print("Starting server on http://127.0.0.1:8080").
Web.serve(app, "127.0.0.1", 8080).
```

Run it:

```bash
por run server.por
```

Visit `http://127.0.0.1:8080` in your browser.

## Adding Routes

```pooria
use Web.
use JSON.

let app be Web.app().

# Home page
Web.get(app, "/", function(req as Map) as Map
  return Web.response_html("<h1>POORIA Web Server</h1>").
end).

# JSON endpoint
Web.get(app, "/api/status", function(req as Map) as Map
  return Web.response_json({"status": "ok", "version": "0.1.0"}).
end).

# Path parameters
Web.get(app, "/users/:id", function(req as Map) as Map
  let id be req["params"]["id"].
  return Web.response_json({"id": id, "name": "User " + id}).
end).

# POST handler
Web.post(app, "/users", function(req as Map) as Map
  let data be JSON.parse(req["body"]).
  return Web.response_json({"created": true, "data": data}).
end).

Web.serve(app, "127.0.0.1", 8080).
```

## Adding Middleware

```pooria
use Web.
use Time.

let app be Web.app().

# Logging middleware
Web.middleware(app, function(req as Map, next as Func) as Map
  let start be Time.clock().
  let resp be next(req).
  let elapsed be Time.elapsed(start).
  print(req["method"] + " " + req["path"] + " - " + to_text(elapsed) + "s").
  return resp.
end).

# CORS middleware
Web.middleware(app, Web.cors("*")).

Web.get(app, "/", function(req as Map) as Map
  return Web.response_text("Hello!").
end).

Web.serve(app, "127.0.0.1", 8080).
```

## Static File Serving

```pooria
use Web.

let app be Web.app().

# Serve files from ./public at /static
Web.mount_static(app, "/static", "./public").

Web.get(app, "/", function(req as Map) as Map
  return Web.response_html("<h1>Home</h1><img src='/static/logo.png'>").
end).

Web.serve(app, "127.0.0.1", 8080).
```

## Query Parameters

```pooria
use Web.

let app be Web.app().

Web.get(app, "/search", function(req as Map) as Map
  let q be req["query"]["q"].
  if q == nil then
    return Web.response_bad_request("Missing 'q' parameter").
  end
  return Web.response_json({"query": q, "results": []}).
end).

Web.serve(app, "127.0.0.1", 8080).
```

Test: `http://127.0.0.1:8080/search?q=pooria`

## Key Takeaways

| Concept | POORIA Syntax |
|---------|---------------|
| Create app | `Web.app()` |
| Add route | `Web.get(app, path, handler)` |
| Path params | `:name` in path, `req["params"]["name"]` |
| Query params | `req["query"]["key"]` |
| Middleware | `Web.middleware(app, fn)` |
| Responses | `Web.response_text/html/json/redirect/...` |
| Start server | `Web.serve(app, host, port)` |
| Static files | `Web.mount_static(app, prefix, dir)` |

## Next Steps

- Build a full [JSON CRUD API](/tutorials/api-crud)
- Explore the [Web module](/stdlib/web) reference
- Learn about the [API layer](/stdlib/api) for REST envelopes
