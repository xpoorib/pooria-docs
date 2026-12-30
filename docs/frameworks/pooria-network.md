# POORIA Network

**Repo:** [`xpoorib/pooria-network`](https://github.com/xpoorib/pooria-network)

The official networking framework for POORIA. It provides a reusable,
zero-paid-infrastructure C11 networking library (`libpoorianet.a` /
`libpoorianet.so`), a standalone CLI (`poorianet`), and stock-POORIA `.pooria`
modules with integrations for POORIA Web, POORIA Game, POORIA Mobile, POORIA AI
and POORIA Robotics.

## What It Adds Over the Standard Library

The stock `pooria-language` (`pooria 0.1.0`) ships blocking IPv4/IPv6 TCP
sockets (`Net`) and a blocking `curl`-backed HTTP client (`HTTP`), with **no**
UDP, no TLS, no WebSockets, no async, no connection pooling. POORIA Network
fills these gaps **without modifying `pooria-language` or faking async
keywords**. Native runtimes (`pooria-game`, `pooria-mobile`, `pooria-robotics`)
link `libpoorianet.a` directly, while stock `por 0.1.0` programs use the
`lib/*.pooria` modules today.

## Capabilities

| Subsystem | Header / Module | Status |
|---|---|---|
| TCP & UDP sockets (IPv4, IPv6, dual-stack, multicast, broadcast) | `pn_socket.h` | Implemented & tested |
| DNS resolution & reverse lookup | `pn_socket.h` | Implemented & tested |
| HTTP/1.1 client & server (routing, params, query, middleware, chunked, keep-alive) | `pn_http.h`, `lib/NetHTTP.pooria` | Implemented & tested |
| HTTPS & TLS 1.2/1.3 (OpenSSL 3.x, cert + hostname verify ON) | `pn_tls.h` | Implemented & tested |
| WebSocket & WSS (RFC 6455 client/server) | `pn_ws.h` | Implemented & tested |
| Asynchronous event loop (`poll()`, timers, wake pipe, cross-thread tasks) | `pn_loop.h` | Implemented & tested |
| Connection pooling (per-origin, idle TTL, health check, eviction) | `pn_pool.h` | Implemented & tested |
| Timeouts, cancellation tokens, exponential backoff with CSPRNG jitter | `pn_time.h`, `lib/NetCore.pooria` | Implemented & tested |
| Backpressured byte streams & Server-Sent Events (SSE) | `pn_stream.h`, `lib/NetHTTP.pooria` | Implemented & tested |
| Chunked file transfer (SHA-256, resume, atomic rename, traversal guard) | `pn_filetransfer.h` | Implemented & tested |
| Strict JSON & big-endian binary codec with PNET/CRC-32 framing | `pn_json.h`, `pn_binary.h`, `lib/NetCore.pooria` | Implemented & tested |
| JSON-RPC 2.0 & PNET-framed RPC | `pn_rpc.h`, `lib/NetRPC.pooria` | Implemented & tested |
| LAN UDP multicast/broadcast service discovery (`pooria-disc-v1`) | `pn_discovery.h`, `lib/NetDiscovery.pooria` | Implemented & tested |
| Client-server framed messaging & broadcast server | `pn_server.h` | Implemented & tested |
| Multiplayer primitives (rooms, seq/ack, RTT/jitter, fixed tick) | `pn_multiplayer.h`, `lib/NetGame.pooria` | Implemented & tested |
| Rate limiting (token bucket, sliding window) & resource guards | `pn_ratelimit.h` | Implemented & tested |
| Network diagnostics (DNS/TCP/TLS probe, latency p50/p95/p99/jitter) | `pn_diag.h` | Implemented & tested |

## POORIA Modules

| Module | Purpose |
| --- | --- |
| `NetCore` | Core types: timeouts, cancellation, JSON/binary codecs |
| `NetHTTP` | HTTP/1.1 client & server, chunked, keep-alive, SSE |
| `NetRPC` | JSON-RPC 2.0 and PNET-framed RPC |
| `NetDiscovery` | LAN service discovery (`pooria-disc-v1`) |
| `NetGame` | Multiplayer primitives |
| `NetWeb` | Integration with POORIA Web |
| `NetMobile` | Integration with POORIA Mobile |
| `NetRobotics` | Integration with POORIA Robotics |
| `NetAI` | Integration with POORIA AI |

## Security Defaults

- **No custom cryptography.** TLS 1.2/1.3, SHA-1 (RFC 6455 handshake only),
  SHA-256 and CSPRNG come exclusively from OpenSSL 3.x. IEEE CRC-32 is used only
  for non-cryptographic framing integrity.
- **Certificate verification ON by default.** SNI, X.509 chain validation, and
  hostname/IP SAN matching are enabled on every TLS client connection.
  `insecure_skip_verify` is explicit opt-in only.
- **TLS 1.2 minimum**, strong AEAD cipher suites, legacy renegotiation disabled.
- **Strict input validation & bounds** — URL scheme allow-list, CR/LF control-char
  rejection, header/body/frame/JSON-depth/file-size limits, strict UTF-8,
  path-traversal rejection, atomic temp-file+rename on file receive.

## More

- [Repository](https://github.com/xpoorib/pooria-network) — full headers, CLI and module reference
