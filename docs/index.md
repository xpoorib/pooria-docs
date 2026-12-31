---
layout: home
hero:
  name: POORIA
  text: "The POORIA Programming Language"
  tagline: A general-purpose, statically-typed language with its own compiler, custom bytecode, and virtual machine — built from scratch in C11.
  image:
    src: /logo.svg
    alt: POORIA
  actions:
    - theme: brand
      text: Get Started →
      link: /guide/
    - theme: alt
      text: View on GitHub
      link: https://github.com/xpoorib/pooria-language

features:
  - icon: ⚡
    title: Built from Scratch
    details: Own compiler, bytecode ISA, and stack VM in C11 — no foreign frameworks, parser generators, or embedded runtimes.
  - icon: 🛡️
    title: Verified Bytecode
    details: Every .pbc file is decoded, bounds-checked, and stack-verified before execution. CRC32-protected format.
  - icon: 📦
    title: Full Application Stack
    details: Web framework, REST API layer, and persistent database — a complete web service runs in POORIA alone.
  - icon: 🔒
    title: Static Types + Dynamic Escape
    details: Int, Num, Bool, Text, List, Map[Any, Any], records, generics. The Any type provides a dynamic escape hatch when needed.
  - icon: 📝
    title: English-Sentence Syntax
    details: Statements read as sentences ending with periods. Blocks use then/do...end. No = operator — use let...be and set...to.
  - icon: 📚
    title: 15 Standard Library Modules
    details: IO, Files, Strings, Collections, Math, Time, JSON, Binary, Encoding, Net, HTTP, Web, API, DB, and Conversion.
  - icon: 📋
    title: Package Manager
    details: Built-in por CLI with init, install, publish, verify. SHA-256 integrity, lockfiles, offline cache, and local+remote registries.
  - icon: 🧪
    title: Extensively Tested
    details: 659+ unit tests, 112+ integration tests, 69+ package manager E2E tests, and 124+ spec conformance tests.
  - icon: 💻
    title: Cross-Platform
    details: Linux (Ubuntu) and Windows (MSYS2/MinGW-w64) supported and tested in CI. macOS expected but untested.
---
