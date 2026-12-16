MindQuick v1.1 — Guided Capture & Instant Reflection
Four Selections. Eight Clicks. One Experience. | See. Select. Save. Reflect.

ACTUALIZARE v1.0 → v1.1 — GitHub Pages
1. Fă un backup JSON din Data înainte de actualizare.
2. Dezarhivează Update ZIP și încarcă fișierele în rădăcina repository-ului
   MindQuick existent (Add file > Upload files). Nu șterge repository-ul.
   Nu modifica folderul catalogs/; baza de date locală rămâne aceeași.
3. Commit: Release MindQuick v1.1 - Guided Capture and Instant Reflection
4. După deployment, deschide https://alexandrumoonshiner.github.io/MindQuick/.
   Reîncarcă pagina; dacă este necesar închide și redeschide PWA instalată.
   Versiunea este vizibilă în Data. Nu șterge datele site-ului.
5. Pentru instalare nouă din Full GitHub ZIP, păstrează structura catalogs/
   cu cele patru fișiere JSON, apoi activează Pages pe main / (root).

UTILIZARE
- S/P/E/R: o atingere pentru deschidere, una pentru alegerea valorii.
- Fiecare floare SPE/R afișează întrebarea la persoana întâi.
- După selecție, apare mesajul de salvare și revine la floarea centrală.
- După închiderea secvenței, „Scrii reflecția acum?” apare 5 secunde.
  Atingerea mesajului deschide editorul pentru acea secvență; salvarea
  sau anularea revine la Capture. O nouă captare înlătură invitația.
- Poți selecta S/P/E în orice ordine; reselectarea înlocuiește valoarea.
- R finalizează secvența, inclusiv una incompletă; R la final = 8 clickuri.
- Înapoi (stânga jos) revine fără captare. Centrul nu este selectabil.
- Meniul ⋯ (dreapta jos) deschide Capture, History, Data; dacă există
  draft, oferă și Închide fără reacție / Renunță la draft.
- History: Reflecție (mai multe per secvență), Editează reacția, Șterge.
- Data: Export CSV (secvențe închise), Backup/Restore JSON (inclusiv draft).
  Restore înlocuiește datele numai după validare și confirmare.
  Backup-urile altor aplicații sunt respinse. Nu șterge datele browserului
  fără backup. Nu există sincronizare automată între dispozitive.

CATALOAGE
- Patru JSON independente, schema mindquick-primary-v1, exact 8 valori.
- S/P/E: etichete, poziții, ID-uri și culori primare din MindFlow v1.1.
- R: mindquick-r8-v1, scorurile din documentul aprobat; null = absent.
- Actualizare: editează JSON-ul afectat, păstrează ID-urile/sloturile,
  majorează version și publică. Aplicația verifică online la pornire și
  la reconectare; manual din Data. Respinge fișiere invalide și versiunile
  care schimbă ID-urile/sloturile. Draftul își păstrează catalogul inițial.
- Nomenclatoarele sunt publice; secvențele/reflecțiile rămân local.

TEHNIC
IndexedDB: MindQuick_local_v1. Backup: mindquick-backup-v1.
Cache/Service Worker: namespace MindQuick + scope; căi relative.
Aplicațiile Mind Capture, Mind Simple și MindFlow nu sunt modificate.
Funcționarea offline necesită prima accesare online și instalarea completă
Service Worker. Nu se deschide direct index.html prin file://.

VALIDARE
Vezi VALIDATION_LOG.txt pentru rezultatele testelor și limitările mediului.
