# Net

```pooria
use Net.
```

Blocking TCP socket primitives. Sockets are opaque positive `Int` handles.

## Functions

| Function | Signature | Description |
|----------|-----------|-------------|
| `Net.tcp_listen` | `(host as Text, port as Int, backlog as Int) as Int` | Create a listening socket |
| `Net.tcp_connect` | `(host as Text, port as Int, timeout_ms as Int) as Int` | Connect to a server |
| `Net.tcp_accept` | `(server as Int, timeout_ms as Int) as Int` | Accept a connection |
| `Net.tcp_send` | `(sock as Int, data as Text) as Int` | Send data, returns bytes sent |
| `Net.tcp_recv` | `(sock as Int, max_bytes as Int, timeout_ms as Int) as Text` | Receive data |
| `Net.tcp_close` | `(sock as Int) as Bool` | Close socket |
| `Net.tcp_set_timeout` | `(sock as Int, timeout_ms as Int) as Bool` | Set socket timeout |
| `Net.tcp_local_port` | `(sock as Int) as Int` | Get bound port (for ephemeral ports) |

## Behavior

- **Timeouts** are milliseconds; `timeout_ms <= 0` waits indefinitely.
- `accept` and `recv` report a timeout as a fault (kind `net`).
- **Port 0** on `listen` binds an ephemeral port; read it back with `tcp_local_port`.
- `tcp_send` returns the number of bytes sent (UTF-8 byte length of `data`).
- `tcp_recv` returns up to `max_bytes` bytes (1..16 MiB) as `Text`. Empty string with no fault means the peer closed the connection.
- Every operation validates the handle: a closed or foreign handle raises a fault.
- Failures raise catchable faults with kind `net`.

## Limitations

::: warning Synchronous API
The API is synchronous: a single-threaded program cannot serve and connect concurrently. Concurrency support is a staged, documented foundation (see `docs/ASYNC_RUNTIME.md`). This module makes no async claims.
:::

## Example: Simple Echo Server

```pooria
use Net.

let server be Net.tcp_listen("127.0.0.1", 8080, 5).
let port be Net.tcp_local_port(server).
print("Listening on port " + to_text(port)).

let client be Net.tcp_accept(server, 30000).
let data be Net.tcp_recv(client, 4096, 5000).
print("Received: " + data).
Net.tcp_send(client, "Echo: " + data).
Net.tcp_close(client).
Net.tcp_close(server).
```

## Example: HTTP Client (manual)

```pooria
use Net.

let sock be Net.tcp_connect("example.com", 80, 5000).
Net.tcp_send(sock, "GET / HTTP/1.1\r\nHost: example.com\r\nConnection: close\r\n\r\n").
let response be Net.tcp_recv(sock, 65536, 10000).
print(response).
Net.tcp_close(sock).
```

::: tip
For HTTP, prefer the [HTTP](/stdlib/http) module which handles the protocol for you.
:::
