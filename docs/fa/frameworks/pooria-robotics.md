# POORIA Robotics

**ساختگاه:** [`xpoorib/pooria-robotics`](https://github.com/xpoorib/pooria-robotics)

فریم‌ورک رسمی توسعه ربات‌یک، سیستم‌های embedded و IoT برای POORIA. پیش از ۱٫۰ (`0.1.0`) — در معرضِ منبع (MIT)، بدون infrastructure پولی، بدون وابستگی خارجی به‌جز یک کامپایل‌ر C11، headerهای libc/POSIX و Python 3 برای تست‌های یکپارچه end-to-end.

## قابلیت‌های صریح

POORIA Robotics پس از بررسی مستقیم `pooria-language` (`pooria 0.1.0`) ساخته شده. `por` stock شامل `Math`، `Strings`، `Collections`، `Files`، `Time`، `JSON`، `Binary`، `Net` (TCP مسدودکننده) و `HTTP`/`Web`/`API`/`DB` است.
`por` stock **به‌صورت داخی** serial `termios`، `/dev/gpiochip*`، `/dev/i2c-*`، `/dev/spidev*`، sysfs PWM، Bluetooth/BLE، Wi-Fi، بافرهای TCP باینری raw غیر-UTF-8، C FFI (`dlopen`) یا backend کامپایل‌ر میکروکنترولر (بدون هدف AVR، Xtensa، RISC-V برهاق یا Cortex-M) ندارد.

## معماری

برای نگه‌داشتن SDK صریح، همان‌الان قابل استفاده روی `por` stock، و mampu به I/O سخت‌افزاری واقعی میزبان، POORIA Robotics سه لایه از هم جداشده دارد:

1. **SDK POORIA Robotics (`src/*.pooria`)** — روی **`por` stock 0.1.0** اجرا می‌شود: HAL (backendهای `sim` و `bridge`)، GPIO، I/O دیجیتال/analog، PWM، موتور Servo/DC/Stepper، framing Serial/UART (CRC-32)، I2C، SPI، حسگرهای دما/فاصله/IMU/حرکت، انتزاع Wi-Fi/BLE، codec سیم MQTT 3.1.1 و کلاینت، رجیستری/سایه دستگاه IoT، PID و فیلترها، کینماتیک diff-drive و بارم 2-DOF/3-DOF، انتزاع حرکت، شبیه‌ساز جهان، محافظت ایمنی و E-stop، کشف دستگاه و دیگ‌نوشت.
2. **bridge سخت‌افزار میزبان (`native/pooria_hw_bridge.c`)** — یک daemon C11 بی‌وابستگی که **RPC v1 خط‌های JSON** را روی TCP localhost (پیش‌فرض `127.0.0.1`) صحبت می‌کند با احراز هویت token، E-stop اتمی watchdog، محدوده hard duty PWM و دسترسی سخت‌افزار واقعی.
3. **شبیه‌ساز** — یک شبیه‌ساز جهان سمت POORIA به‌طوری که شما می‌توانید بدون سخت‌افزار توسعه و تست کنید.

## کامپایل

```bash
git clone https://github.com/xpoorib/pooria-robotics && cd pooria-robotics
make            # کامپایل bridge و اجرای مجموعه تست
make test       # تست‌های یکپارچه end-to-end بر اساس شبیه‌ساز
```

## ماژول‌ها

| ماژول | هدف |
| --- | --- |
| `Hal` | لایه انتزاع سخت‌افزار (backendهای `sim` و `bridge`) |
| `Gpio` | GPIO دیجیتال و analog |
| `Pwm` | modulation پهنای puls |
| `Actuators` | Servo، موتور DC، Stepper |
| `Sensors` | دما، فاصله، IMU، حرکت |
| `Serial` (در `Comms`) | Serial/UART با framing CRC-32 |
| `Bus` | بسترهای I2C، SPI |
| `Mqtt` | codec سیم MQTT 3.1.1 و کلاینت |
| `Iot` | رجیستری و سایه دستگاه IoT |
| `Comms` | دستیارهای ارتباط |
| `Control` | کنترل‌کننده‌های PID و فیلترها |
| `Kinematics` | کینماتیک diff-drive و بارم 2-DOF/3-DOF |
| `Motion` | انتزاع حرکت |
| `Sim` | شبیه‌ساز جهان |
| `Safety` | محافظت ایمنی و E-stop |
| `Diagnostics` | دیگ‌نوشت دستگاه |
| `Robotics` | دسترسی سطح بالا SDK |

## بیشتر

- [ساختگاه](https://github.com/xpoorib/pooria-robotics) — مرجع کامل SDK، پروتول bridge و مثالها
