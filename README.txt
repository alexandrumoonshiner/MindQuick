MindQuick v1.0 — Direct Semantic Capture
Four Selections. Eight Clicks. One Experience. | See. Select. Save.

DEPLOYMENT — GitHub Pages
1. Creează un repository NOU, MindQuick, public, cu branch main.
2. Dezarhivează pachetul într-un folder nou. Încarcă fișierele din rădăcină
   în rădăcina repository-ului. Creează folderul catalogs/ în GitHub (de
   exemplu Add file > Create new file > catalogs/README.md), apoi încarcă
   cele patru fișiere JSON ÎN acel folder. Nu le lăsa în rădăcină.
   Alternativ, folosește GitHub Desktop, care păstrează structura folderelor.
3. Commit: Release MindQuick v1.0 - Direct Semantic Capture
4. Settings > Pages > Deploy from a branch > main > /(root) > Save.
5. După deployment, deschide https://<cont>.github.io/MindQuick/.
   Pentru contul alexandrumoonshiner: https://alexandrumoonshiner.github.io/MindQuick/
6. Safari iPhone: Share > Add to Home Screen; Chrome/Edge: Install app.
   În browser, bara browserului și a sistemului pot rămâne vizibile.

UTILIZARE
- S/P/E/R: o atingere pentru deschidere, una pentru alegerea valorii.
- După selecție, apare mesajul de salvare și revine la floarea centrală.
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
