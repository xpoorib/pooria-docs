# HTTP

```pooria
use HTTP.
```

HTTP/1.1 client with GET, POST, PUT, DELETE support.

## Functions

| Function | Signature | Description |
|----------|-----------|-------------|
| `HTTP.http_request` | `(method, url, headers, body, timeout_ms) as Map[Any, Any]` | Full request |
| `HTTP.get` | `(url as Text) as Map[Any, Any]` | GET request |
| `HTTP.post` | `(url as Text, body as Text) as Map[Any, Any]` | POST request |
| `HTTP.put` | `(url as Text, body as Text) as Map[Any, Any]` | PUT request |
| `HTTP.delete` | `(url as Text) as Map[Any, Any]` | DELETE request |

## Response Map[Any, Any]

Every response is a `Map[Any, Any]` with:

| Key | Type | Description |
|-----|------|-------------|
| `"status"` | `Int` | HTTP status code |
| `"body"` | `Text` | Response body |
| `"headers"` | `Map[Text, Text]` | Response headers (names lowercased) |

## Supported Schemes

| Scheme | Behavior |
|--------|----------|
| `http://` | HTTP via system `curl` |
| `https://` | HTTPS via system `curl` |
| `file://` or plain path | Read file directly, status 200 |
| anything else | Raises fault with kind `http` |

## Behavior

- Redirects are followed.
- HTTP 4xx/5xx responses are returned normally (check `status`).
- Transport failures raise kind `http`.
- `timeout_ms` applies to the whole request; `0` selects the default (30 s).
- Response bodies are capped at **64 MiB**.
- `http(s)` requires `curl` in `PATH`; the command is built as an argv vector (never through a shell).

## Examples

### Simple GET

```pooria
use HTTP.
use JSON.
use Conversion.

let resp be HTTP.get("https://api.example.com/data").
let status be Conversion.expect_int(resp["status"]).
let body be Conversion.expect_text(resp["body"]).

print("Status: " + to_text(status)).
if status == 200 then
  let data be JSON.parse(body).
  print(data).
end
```

### POST with JSON Body

```pooria
use HTTP.
use JSON.

let payload be JSON.stringify({"name": "Alice", "age": 30}).
let headers as Map[Any, Any] be {"content-type": "application/json"}.
let resp be HTTP.http_request("POST", "https://api.example.com/users", headers, payload, 10000).

print("Status: " + to_text(resp["status"])).
print(resp["body"]).
```

### Reading Local Files

```pooria
use HTTP.

# file:// scheme
let resp be HTTP.get("file:///path/to/data.json").
print(resp["body"]).

# Or plain path
let resp2 be HTTP.get("./config.json").
print(resp2["body"]).
```
