# POORIA OS

**Repo:** [`xpoorib/pooria-os`](https://github.com/xpoorib/pooria-os)

**POORIA OS** is an experimental operating-system development toolkit for the
POORIA programming language: a small freestanding i386 kernel (no host OS
underneath) that boots in QEMU and runs real POORIA programs.

It embeds the unmodified POORIA bytecode VM core on top of a custom
freestanding libc (`libk`) and kernel-backed natives. Programs are compiled to
portable `.pbc` bytecode with the stock host `por` compiler, baked into the
kernel image at build time, verified by the VM's own bytecode verifier at boot,
and executed as a kernel task.

## Build and Boot

```bash
git clone https://github.com/xpoorib/pooria-os && cd pooria-os
make            # build build/pooria-os.bin (hello program embedded)
make iso        # build build/pooria-os.iso (GRUB, bootable CD)
make test       # boot in QEMU, check serial output + exit status
make test-all   # hosted goldens + all five demo programs in QEMU
make unicorn-test  # boot without QEMU (Unicorn CPU emulator)
```

Example serial console (QEMU or Unicorn):

```
POORIA OS 0.1.0 -- experimental (boot via Multiboot)
[000000 ms][INFO] boot: multiboot magic=0x2badb002 ...
[000000 ms][INFO] pmm: tracked 128 MiB, free 126 MiB
[000000 ms][INFO] vmm: paging on, identity-mapped 128 MiB
[000000 ms][INFO] heap: 32 MiB at ...
===POORIA-PROGRAM-BEGIN===
Hello from POORIA OS!
This POORIA program ran on a freestanding kernel (no host OS).
6 * 7 = 42
===POORIA-PROGRAM-END===
POORIA OS: embedded POORIA program completed successfully
```

## Demo Programs (`programs/`)

| Program | Shows |
| --- | --- |
| `hello.pooria` | The simplest program running on the kernel |
| `fizzbuzz.pooria` | Control flow and loops on bare metal |
| `echo.pooria` | Serial console I/O |
| `features.pooria` | A tour of the available kernel features |
| `error.pooria` | Error handling on the bare-metal VM |

## How It Works

1. Write a POORIA program with the **stock host `por`** compiler → portable
   `.pbc` bytecode.
2. The kernel build bakes the `.pbc` images into the kernel image.
3. At boot, the kernel's embedded POORIA VM **verifies** each image with its own
   bytecode verifier before executing it.
4. The program runs as a kernel task on the freestanding kernel (custom `libk`,
   no host OS).

## More

- [Repository](https://github.com/xpoorib/pooria-os) — kernel architecture, demo programs, and build details
