# POORIA Automation

**Repo:** [`xpoorib/pooria-automation`](https://github.com/xpoorib/pooria-automation)

Automate files, programs, the desktop, browsers and web APIs with POORIA scripts
or JSON workflows, on Windows, Linux and macOS.

It is one program, `pooria-automation`: the POORIA compiler and virtual machine
plus native automation functions and a set of POORIA modules. It runs locally,
needs no account or paid service, and does nothing sensitive until you allow it.

```pooria
use Batch.
use Browser.

let plan be Batch.organize("Downloads", { "Images": ["*.png"], "Papers": ["*.pdf"] }).
print(Batch.describe(plan)).
Batch.apply(plan, { "conflict": "number" }).

Browser.with({}, function(page as Map[Any, Any]) as Any
  Browser.go(page, "https://example.com").
  print(Browser.text(page, "h1")).
  return nil.
end).
```

## Safety-First Permissions

Automation can touch your files, screen and browser, so it uses an explicit
grant model. A dry run tells you exactly what a script will do and what grants
it needs:

```console
$ pooria-automation --dry-run run tidy.pooria
[dry-run] files.write: /home/me/Downloads/cat.png
...
[dry-run] a real run needs these grants:
  --allow "files.write=/home/me/Downloads/Images"
  --allow "files.write=/home/me/Downloads/cat.png"
  --allow "browser=example.com:443"

$ pooria-automation --allow files.write=Downloads --allow browser=example.com run tidy.pooria
```

## What It Can Do

| Area | Modules |
| --- | --- |
| Files & folders | `Batch`, `Folders`, `CSV` |
| Desktop & windows | `Screen`, `Window`, `Clipboard`, `Input` |
| Browsers | `Browser` |
| Web APIs | `Rest` |
| Scheduling & workflows | `Schedule`, `Workflow`, `Auto` |
| Processes | `Proc` |
| Vision & visual | `Vision`, `Visual` |
| Assistant & history | `Assistant`, `History`, `Log`, `Retry` |
| CLI | `AutomationCli` |

## Build

```bash
git clone https://github.com/xpoorib/pooria-automation && cd pooria-automation
make            # build the pooria-automation binary
make test
```

## More

- [Repository](https://github.com/xpoorib/pooria-automation) — full module reference, grant model, and workflow docs
