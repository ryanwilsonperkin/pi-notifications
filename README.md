# pi-notifications

A [pi](https://github.com/badlogic/pi) extension that sends desktop notifications via iTerm2 OSC escape sequences when pi completes a response and is waiting for input.

## What it does

When the pi agent finishes responding, this extension posts a macOS notification via iTerm2's OSC 9 escape sequence, including a preview of the response text.

This is useful when you kick off a long-running task and switch to another app — you'll get a notification when pi is ready for your next input.

## Requirements

- [iTerm2](https://iterm2.com/) on macOS
- Notifications must be enabled for iTerm2 in macOS System Settings

## Install

```bash
pi install git:github.com/ryanwilsonperkin/pi-notifications
```

Or try it without installing:

```bash
pi -e git:github.com/ryanwilsonperkin/pi-notifications
```

## Escape sequences used

| Sequence | Purpose |
|----------|---------|
| `ESC ] 9 ; [message] BEL` | Post a native notification ([iTerm2 docs](https://iterm2.com/documentation-escape-codes.html)) |
