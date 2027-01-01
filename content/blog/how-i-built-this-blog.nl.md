+++
title = 'Hoe ik deze blog bouwde'
slug = 'How I built this blog'
date = '2026-07-24'
taxonomies.tags = [
	'zola',
	'nixos',
	'meta',
]
+++
Elke blog heeft een eerste post nodig, en het minst originele — maar eerlijkste — onderwerp is de blog zelf. Dus: dit houdt deze pagina overeind, en dit ene ding werkte de hele tijd tegen.

## De stack

Het is een [Zola](https://www.getzola.org/)-site. Ik koos Zola omdat het in Rust geschreven is, open source is en snel werkt. Ik heb er ook veel meer vrijheid mee dan met andere blogtools.

Daarbovenop ligt het thema [Terminus](https://github.com/ebkalderon/terminus), dat me de terminal-look `dias@stas:~/blog $` zowat gratis geeft. Ik verving het palet en de stylesheet door mijn eigen versies, zodat het echt van mij werd.

Online zetten gebeurt met een GitHub Actions-workflow: een push naar `main` bouwt de site en publiceert ze op `blog.errornoslash.be`. Geen server om op te passen — er komen gewoon bestanden uit.

## Schrijven zonder de terminal

Wat ik eigenlijk wilde, was posts schrijven *zonder* elke keer een editor te openen en met de hand TOML-front matter te typen. Daar komt [Pages CMS](https://pagescms.org/) in beeld. Het leest een `.pages.yml`-schema rechtstreeks uit de repo en geeft me een echt formulier — titel, slug, datum, tags en een tekstveld — en commit de Markdown die eruit komt voor mij naar GitHub. De post die je nu leest, is met dat formulier geschreven.

Het mooie is dat het CMS *maar een venster* op de repo is. Verdwijnt het ooit, dan zijn mijn posts nog altijd gewone `.md`-bestanden in `content/blog/`. Nergens aan vastgeklonken, geen gedoe met exporteren.

## Wat stukging

Het moeilijkste was de eigen stylesheet. Die ging vaak stuk, want Zola verwacht een heel specifiek formaat. Ook de kleuren gingen soms mis, maar dat was snel opgelost. Zola opzetten en aan de repo koppelen mislukte ook een paar keer. Al bij al verliep het vrij vlot.

## Wat nu

Nu alles van begin tot eind werkt, is het plan om het ook echt te gebruiken: stukken over de projecten die ik bouw, en over de NixOS-config waar ik meer aan prul dan strikt nodig is.

Als je dit leest, is het gelukt. Tot in de volgende.
