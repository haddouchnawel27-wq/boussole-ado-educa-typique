# 🎓 Modèle de leçon — Parcours Clarté TND

Toutes les leçons de la formation suivent **le même modèle** (style validé par Nawel :
cadre arrondi, titres serif pétrole, accents rose magenta, 4 cartes pastel, étoiles,
mascotte Neuroo, bas de page « Méthode Neuro-Éduca • Neuroo »).

## Fichiers
- `_assets/lecon.css` — **le système de design du modèle** (ne pas modifier par leçon).
- `module-1-lecon-3.html` — **leçon de référence** (Module 1 · Leçon 3). Sert de gabarit.

## Créer une nouvelle leçon
1. Copier `module-1-lecon-3.html` → `module-X-lecon-Y.html`.
2. Changer le `<title>`, l'étiquette `slide-tag`, et le fil de la barre du haut.
3. Garder les **composants** et remplir le contenu :
   - `.obj-list` → « Dans cette leçon, tu vas… »
   - `.cards4` / `.cards3` → rangées de cartes pastel (`c-mint`, `c-pink`, `c-yel`, `c-blue`)
   - `.compare` → comparatif « Ce que tu vois / Les bonnes questions »
   - `.retenir` → « À retenir »
   - `.ancrage` → « Question d'ancrage »
4. Mettre à jour les liens « leçon précédente / suivante » en haut et en bas.

Chaque leçon reste 100 % autonome (ouvrable seule) et pointe vers `../assets/mascottes/neuroo.png`.
