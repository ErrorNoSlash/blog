+++
title = "Inside my redesigned homelab"
slug = "redesign-homelab-v1"
date = "2026-12-04"

[taxonomies]
tags = [ "homelab", "nixos", "docker" ]
+++
## Introduction

My homelab started the way most do: one machine, one service, then another, and then another. Every new thing worked, but every new thing was also set up a little differently from the last one. [WRITE HERE: what your old setup looked like and the moment you decided it had to change.]

So I started over. Not by buying new hardware, but by changing how everything is set up. The goal was simple: if the server died tomorrow, I want to be able to rebuild it from my repos without guessing.

## Two repos, one source of truth

The whole homelab now lives in two git repos.

The first one is my **NixOS config**. The server runs NixOS, which means the entire system is described in a few files: users, packages, the firewall, SSH, Docker itself. If it isn't in the config, it isn't on the machine. Changing something means editing a file and rebuilding, and every change is a commit I can roll back.

The second one holds my **Docker stacks**. Every service gets its own folder with its own compose file:

```
Docker/
└── stacks/
    ├── minecraft/
    ├── ntfy/
    ├── nginx-proxy-manager/
    └── ...
```

NixOS takes care of the machine, Docker takes care of the apps. That split keeps both sides small enough to understand.

## Secrets that never show up on screen

The part I'm most happy with is how secrets work. Passwords and tokens live in one encrypted file, managed with **sops**. The file sits in the NixOS repo, but encrypted, so the repo can be pushed anywhere without leaking anything.

When a stack starts, sops decrypts the secrets straight into the environment of that one command. They are never written to disk in plain text and I never have to look at them. A new secret gets generated and stored in one go, without ever being printed.

## The front door

Nothing on the server is reachable from the internet directly. Everything goes through **OPNsense**, my firewall.

- Only a handful of ports are forwarded, and the game ports have limits on how many connections one address can open.
- Websites go through **Nginx Proxy Manager**, which handles the HTTPS certificates.
- Admin pages only exist on my home network or over **Tailscale**. From anywhere else they simply aren't there.

Next up is blocking traffic from countries none of my friends live in, using a free GeoIP list. More on that when it's done.

## Knowing when something breaks

A server you can't see is a server you forget about. I run my own **ntfy** instance, so the server can send notifications straight to my phone: when someone asks to join the Minecraft server, when someone logs into an admin page, or when a backup fails.

## The Minecraft network

The biggest stack is the one my friends actually use: a Minecraft network.

- Everyone connects to one address, a **Velocity** proxy, which sends them on to the right world.
- Players arrive in a small **lobby** first. If a world crashes, they get sent back there instead of being kicked out of the game.
- There are several worlds: a main survival world, an anarchy world and an older survival world that's kept around.
- Bedrock players on phones and consoles can join alongside Java players, and players on slightly older or newer versions can join too.
- Ranks are stored in one small database, so a rank given in one world counts in every world.

Joining works through a whitelist. Friends fill in a form on the join site, I get a notification on my phone with approve and deny buttons, and one tap later they can play. Behind it is a small API I wrote, with an admin page that needs both a token and a code from an authenticator app.

## What broke

Not everything went smoothly. The best example happened while I was writing this post: an edit to the Minecraft compose file broke its formatting, and the next restart refused to start. Because the stacks are in git, the fix was one command to put the broken edit aside and go back to the last version that worked. Five minutes instead of an evening.

Pinning versions turned out to be just as important. Every image and every mod is pinned to an exact version, so a restart never pulls in something new by surprise. Dependabot opens a pull request when an update is available, and I decide when it happens.

## What's next

- **Off-site backups.** Backups exist, but they still live on the same machine. That's the next big thing to fix.
- **GeoIP blocking** on the firewall.
- More write-ups about the individual stacks, starting with the Minecraft network.

## Final thoughts

The redesign didn't add many new services. What changed is that everything is written down now: in config files, in compose files and in git. The server went from something I was scared to touch to something I can rebuild, roll back and change without worrying. That was the whole point.