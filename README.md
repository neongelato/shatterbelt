# SHATTERBELT 4.1
A free space game by Neon Gelato. Plays online and offline. No ads, accounts or tracking.

## Ανέβασμα στο GitHub Pages
1. Φτιάξε στο organization `neongelato` ένα νέο public repo με όνομα `shatterbelt`.
2. Ανέβασε ΟΛΑ τα αρχεία αυτού του φακέλου στη ρίζα του repo, όχι τον ίδιο τον φάκελο.
3. Settings → Pages → Deploy from a branch → main / (root) → Save.
4. Σε λίγα λεπτά παίζει στο https://neongelato.github.io/shatterbelt/

## Νέα έκδοση
Σε κάθε αλλαγή άλλαξε το `VERSION` στην αρχή του `sw.js`, αλλιώς οι παίκτες θα βλέπουν την παλιά.

## Δική σου μουσική
Τα αρχεία 1-bass έως 5-peak είναι οι 5 στρώσεις της μουσικής: μπάσο, ντραμς, arp, μελωδία, κορύφωση. Ανοίγουν μία μία με το combo.
Για δικές σου: βάλε 5 mp3 με τα ίδια ονόματα, ίδιο tempo και ίδια διάρκεια, που να παίζουν όλα μαζί.
Στο `game.js` άλλαξε το `STEM={start:.25,length:16}`: start είναι το δευτερόλεπτο όπου αρχίζει η λούπα και length η διάρκειά της.

## Η ιστορία
Οι ταινίες (εισαγωγή, μία πριν από κάθε κόσμο, τέλος) είναι στην αρχή του `story.js`.
Οι 50 πίστες, με τίτλους, περιγραφές και ασύρματο, είναι στο `odyssey.js`. Αλλάζεις μόνο ό,τι είναι μέσα σε εισαγωγικά. Το {P} γίνεται το όνομα του πιλότου.

## Διάρκεια στις πίστες
Στο `odyssey.js`, οι γραμμές `LONGER` και `SPAN` ορίζουν πόσο κρατάνε οι πίστες. Μεγαλύτερος αριθμός, μεγαλύτερη πίστα.

## Files
- index.html, style.css, deepspace.css: pages, menus, HUD
- game.js: game engine. odyssey.js: campaign data. rocks3d.js: 3D rocks, moon and tunnel. ship3d.js: 3D ships and cockpit
- extras.js: install, sharing, score poster, coffee link (KOFI at the top of the file)
- sw.js, manifest.webmanifest: offline play and installation
- qrcode.js: qrcode-generator by Kazuhiko Arase, MIT licence
