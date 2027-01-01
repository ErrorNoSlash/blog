+++
title = "Binnenin mijn vernieuwde homelab"
slug = "redesign-homelab-v1"
date = "2026-12-04"

[taxonomies]
tags = [ "homelab", "nixos", "docker" ]
+++
## Inleiding

Mijn homelab werkte, maar het was een rommeltje geworden. Services waren met de hand opgezet, sommige instellingen stonden alleen op de server zelf, en ik had geen echte monitoring: ging er iets stuk, dan merkte ik het meestal pas als ik het wilde gebruiken. Dus besloot ik het anders aan te pakken, met één doel: alles staat in bestanden, wordt beheerd vanuit de terminal en is makkelijk opnieuw op te bouwen.

## Twee repo's, één waarheid

Het hele homelab zit nu in twee git-repo's.

De eerste is mijn **NixOS-config**. De server draait op NixOS, dus het hele systeem staat beschreven in een handvol bestanden: gebruikers, pakketten, de firewall, SSH en Docker zelf. Wat niet in de config staat, staat niet op de machine. Iets veranderen is een bestand aanpassen en opnieuw bouwen, en elke wijziging is een commit die ik kan terugdraaien.

In de tweede zitten mijn **Docker-stacks**. Elke service heeft een eigen map met een eigen compose-bestand:

```
Docker/
└── stacks/
    ├── minecraft/
    ├── ntfy/
    ├── nginx-proxy-manager/
    └── ...
```
NixOS zorgt voor de machine, Docker voor de apps.

## Geheimen die nooit op het scherm komen

Waar ik het blijst mee ben, is hoe de geheimen werken. Wachtwoorden en tokens zitten in één versleuteld bestand, beheerd met **sops**. Dat bestand staat in de NixOS-repo, maar versleuteld, dus de repo kan overal naartoe zonder iets te lekken.

Start er een stack, dan zet sops de geheimen rechtstreeks in de omgeving van dat ene commando. Ze worden nooit leesbaar naar de schijf geschreven en ik hoef ze nooit te zien. Een nieuw geheim wordt in één keer gemaakt en opgeslagen, zonder dat het ooit op het scherm komt.

## De voordeur

Niets op de server is rechtstreeks bereikbaar vanaf het internet. Alles gaat door **OPNsense**, mijn firewall.

- Maar een handvol poorten wordt doorgestuurd, en bij de spelpoorten is er een limiet op hoeveel verbindingen één adres kan openen.
- Websites gaan door **Nginx Proxy Manager**, dat ook de HTTPS-certificaten regelt.
- Beheerpagina's bestaan alleen thuis of via **Tailscale**. Van elders zijn ze er gewoon niet.

Hierna wil ik verkeer blokkeren uit landen waar geen van mijn vrienden woont, met een gratis GeoIP-lijst. Daarover meer als het klaar is.

## Weten wanneer er iets stukgaat

Een server die je niet ziet, vergeet je. Ik draai mijn eigen **ntfy**, zodat de server meldingen rechtstreeks naar mijn telefoon kan sturen: als iemand toegang vraagt tot de Minecraft-server, als iemand inlogt op een beheerpagina, of als een back-up mislukt.

## Het Minecraft-netwerk

De grootste stack is die waar mijn vrienden echt iets aan hebben: een Minecraft-netwerk.

- Iedereen verbindt met één adres, een **Velocity**-proxy, die je naar de juiste wereld stuurt.
- Je komt eerst aan in een kleine **lobby**. Crasht er een wereld, dan ga je daarnaar terug in plaats van uit het spel te vliegen.
- Er zijn meerdere werelden: een hoofdwereld met survival, een anarchy-wereld en een oudere survival-wereld die ik bewaar.
- Bedrock-spelers op telefoons en consoles spelen samen met Java-spelers, en iets oudere of nieuwere versies werken ook.
- Ranks zitten in één kleine database, dus een rank uit de ene wereld telt in elke wereld.

Toegang gaat via een whitelist. Vrienden vullen een formulier in op de join-site, ik krijg een melding op mijn telefoon met knoppen voor ja en nee, en één tik later kunnen ze spelen. Erachter zit een kleine API die ik zelf schreef, met een beheerpagina die zowel een token als een code uit een authenticator-app vraagt.

## Wat stukging

Niet alles ging vlot. Het beste voorbeeld gebeurde terwijl ik deze post schreef: een aanpassing aan het compose-bestand van Minecraft maakte de opmaak stuk, en bij de volgende herstart weigerde alles te starten. Omdat de stacks in git zitten, was één commando genoeg om de kapotte aanpassing opzij te zetten en terug te gaan naar de laatste versie die werkte. Dat spaarde me veel tijd.

Versies vastzetten bleek even belangrijk. Elke image en elke mod staat vast op een exacte versie, dus een herstart haalt nooit per verrassing iets nieuws binnen. Dependabot opent een pull request als er een update is, en ik beslis wanneer ze komt.

## Wat nu

- **Back-ups buiten het huis.** Er zijn back-ups, maar ze staan nog op dezelfde machine. Dat is het volgende grote dat ik wil oplossen.
- **GeoIP-blokkering** op de firewall.
- Meer stukken over de aparte stacks, te beginnen met het Minecraft-netwerk.

## Tot slot

Er kwamen niet veel nieuwe services bij. Wat veranderde, is dat alles nu opgeschreven staat: in config-bestanden, in compose-bestanden en in git. De server ging van iets waar ik niet durfde aankomen naar iets dat ik zonder zorgen opnieuw kan bouwen, terugdraaien en veranderen. Daar ging het om.
