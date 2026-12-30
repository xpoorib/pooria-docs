# POORIA Robotics

**Repo:** [`xpoorib/pooria-robotics`](https://github.com/xpoorib/pooria-robotics)

The official robotics, embedded systems, and IoT development framework for
POORIA. Pre-1.0 (`0.1.0`) — open-source (MIT), zero paid infrastructure, zero
external dependencies beyond a C11 compiler, libc/POSIX headers, and Python 3
for end-to-end integration tests.

## Honest Capabilities

POORIA Robotics was built after inspecting `pooria-language` (`pooria 0.1.0`)
directly. Stock `por` includes `Math`, `Strings`, `Collections`, `Files`,
`Time`, `JSON`, `Binary`, `Net` (blocking TCP), and `HTTP`/`Web`/`API`/`DB`.
Stock `por` does **not** include native `termios` serial, `/dev/gpiochip*`,
`/dev/i2c-*`, `/dev/spidev*`, sysfs PWM, Bluetooth/BLE, Wi-Fi, raw binary
non-UTF-8 TCP buffers, C FFI (`dlopen`), or a microcontroller compiler backend
(no AVR, Xtensa, RISC-V bare-metal, or Cortex-M target).

## Architecture

To keep the SDK honest, immediately usable on stock `por`, and capable of real
host hardware I/O, POORIA Robotics has three cleanly separated layers:

1. **POORIA Robotics SDK (`src/*.pooria`)** — runs on **stock `por` 0.1.0**:
   HAL (`sim` and `bridge` backends), GPIO, digital/analog I/O, PWM,
   Servo/DC motor/Stepper, Serial/UART framing (CRC-32), I2C, SPI,
   Temperature/Distance/IMU/Motion sensors, Wi-Fi/BLE abstractions, MQTT 3.1.1
   wire codec & client, IoT device registry/shadow, PID & filters, diff-drive &
   2-DOF/3-DOF arm kinematics, movement abstractions, world simulator, safety
   guard & E-stop, device discovery, and diagnostics.
2. **Host Hardware Bridge (`native/pooria_hw_bridge.c`)** — a dependency-free
   C11 daemon speaking **JSON-lines RPC v1** over localhost TCP
   (`127.0.0.1` default) with token auth, watchdog auto E-stop, hard PWM duty
   clamp, and real hardware access.
3. **Simulator** — a POORIA-side world simulator so you can develop and test
   without hardware.

## Build

```bash
git clone https://github.com/xpoorib/pooria-robotics && cd pooria-robotics
make            # build the bridge and run the test suite
make test       # end-to-end tests against the simulator
```

## Modules

| Module | Purpose |
| --- | --- |
| `Hal` | Hardware abstraction layer (`sim` and `bridge` backends) |
| `Gpio` | Digital and analog GPIO |
| `Pwm` | Pulse-width modulation |
| `Actuators` | Servo, DC motor, Stepper |
| `Sensors` | Temperature, distance, IMU, motion |
| `Serial` (in `Comms`) | Serial/UART with CRC-32 framing |
| `Bus` | I2C, SPI buses |
| `Mqtt` | MQTT 3.1.1 wire codec and client |
| `Iot` | IoT device registry and shadow |
| `Comms` | Communication helpers |
| `Control` | PID controllers and filters |
| `Kinematics` | Diff-drive and 2-DOF/3-DOF arm kinematics |
| `Motion` | Movement abstractions |
| `Sim` | World simulator |
| `Safety` | Safety guard and E-stop |
| `Diagnostics` | Device diagnostics |
| `Robotics` | Top-level SDK access |

## More

- [Repository](https://github.com/xpoorib/pooria-robotics) — full SDK reference, bridge protocol, and examples
