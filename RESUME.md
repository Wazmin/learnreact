# Résumé du cours React (https://handsonreact.com/)

> À relire avant chaque session. Chaque entrée est datée et résume ce qui a été fait
> depuis l'entrée précédente. Les plus récentes sont en **bas**.

---

## 2026-11-24 — Mise en place et bases (avant l'étape JSX)

**Prochaine étape : https://handsonreact.com/docs/jsx**

### Environnement du projet
- Dossier : `G:\React\demos`
- Dépendances : `react` et `react-dom` (v18.3.1), `serve` (serveur statique).
- Lancer le projet : `npm start` → `serve -s -p 5000` → http://localhost:5000
- Pas de bundler ni de build : React est chargé via les builds **UMD** depuis `node_modules`
  dans `index.html`, puis `main.js`.

### Structure
- `index.html` : contient `<div id="root"></div>` + les 3 scripts
  (`react.development.js`, `react-dom.development.js`, `main.js`).
- `main.js` : le code React.

### Concepts vus
- **DOM natif vs React** : en JS pur on fait `createElement` → `textContent` → `className`
  → `appendChild`. React remplace ça par une description déclarative.
- **`React.createElement(type, props, ...children)`** crée un *élément React*
  (un simple objet JS décrivant l'UI, pas un vrai noeud DOM).
  - Le type est une chaîne (`'div'`) pour une balise HTML.
  - Les props utilisent `className` (et non `class`).
  - Les enfants peuvent être passés via la prop `children` (tableau) ou en arguments
    supplémentaires.
- **`ReactDOM.createRoot(rootElement).render(element)`** : monte l'élément dans le DOM (React 18).
- `console.log(element)` permet d'inspecter l'objet élément React.

### Code actuel (`main.js`)
```js
const rootElement = document.getElementById('root');

const element = React.createElement('div', {
  className: 'container',
  children: ['Hello World', 'Goodbye World'],
});

ReactDOM.createRoot(rootElement).render(element);
```

### Pourquoi JSX (ce qui arrive ensuite)
`createElement` devient vite verbeux avec des structures imbriquées ; JSX est une
syntaxe qui se compile en appels à `createElement`.

---

## 2026-11-25 — JSX, Virtual DOM et Composants

**Prochaine étape : https://handsonreact.com/docs/project-setup**

### Ce qui a été fait / vu
- Leçons suivies : **JSX** (`/docs/jsx`), **Virtual DOM** (`/docs/virtual-dom`),
  **Components** (`/docs/components`).
- Ajout de **Babel standalone** pour compiler le JSX directement dans le navigateur :
  - `npm install --save-dev @babel/standalone` (v8.1.3, dans `devDependencies`).
  - `index.html` charge `/node_modules/@babel/standalone/babel.min.js` avant `main.js`.
  - Le script `main.js` est maintenant en `type="text/babel"` (au lieu de
    `text/javascript`) pour que Babel le transforme.
- `main.js` réécrit en JSX avec des composants (l'ancien code `createElement` a été retiré).

### Concepts à retenir
- **JSX** : syntaxe proche du HTML qui est compilée en `React.createElement(...)`.
  On garde `className` au lieu de `class`. Un seul élément racine par `return`
  (d'où le `<div>` qui enveloppe), et parenthèses autour d'un JSX multi-lignes.
- **Virtual DOM** : React garde une représentation en mémoire de l'UI, compare
  (*diff*) l'ancienne et la nouvelle version, puis ne met à jour que ce qui a changé
  dans le vrai DOM.
- **Composants** : fonctions (ou classes) qui retournent des éléments React.
  - Le nom commence par une **majuscule** (`<App />`, `<HelloWorld />`), sinon React le
    prend pour une balise HTML.
  - **Composant fonction** : `function App() { return <div>...</div>; }`
  - **Composant classe** : `class X extends React.Component` avec une méthode `render()`.
  - Un composant est réutilisable : on peut l'utiliser plusieurs fois.
- Montage : `ReactDOM.createRoot(document.getElementById('root')).render(<App />)`.

### Code actuel (`main.js`)
```jsx
class HelloWorld extends React.Component {
  render() {
    return <div className="container">Hello Class Component</div>;
  }
}

function App() {
  return (
    <div>
      <HelloWorld />
      <HelloWorld />
      <HelloWorld />
      <HelloWorld />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
```

### Points à retravailler / questions
- La leçon **Project Setup** va probablement passer à un vrai outil de projet
  (bundler / CLI) au lieu de Babel standalone dans le navigateur.

---

## 2026-11-26 — Project Setup : vrai projet Vite + TypeScript (`projectpilot`)

**Prochaine étape : https://handsonreact.com/docs/labs/ts/YourFirstComponent**

### Ce qui a été fait / vu
- Leçon **Project Setup** et début des **labs TypeScript** (`/docs/labs/ts/...`).
- L'ancien code de la racine (`index.html`, `main.js`, `package.json`, `node_modules`
  avec React UMD + Babel standalone) a été **supprimé** (commit « flush code for new lesson »).
- Nouveau projet créé dans **`projectpilot/`** avec **Vite** (template React + TypeScript) :
  - React **19**, TypeScript, Vite 8, `@vitejs/plugin-react`, `oxlint` pour le lint.
  - Ajout de la librairie CSS **mini.css** (`npm install mini.css`), importée dans
    `src/index.css` :
    `@import '../node_modules/mini.css/dist/mini-default.min.css';`
  - Titre de la page dans `index.html` changé en **ProjectPilot**.
  - Code de démo du template nettoyé : `App.css` vidé, `App.tsx` simplifié.

### Commandes (dans `projectpilot/`)
- `npm run dev` → serveur de dev Vite (avec rechargement à chaud).
- `npm run build` → vérification TypeScript (`tsc -b`) + build de production.
- `npm run preview` → sert le build de production.
- `npm run lint` → lint avec oxlint.

### Structure du projet
- `index.html` : `<div id="root">` + `<script type="module" src="/src/main.tsx">`.
- `src/main.tsx` : point d'entrée, `createRoot(...)` + `<StrictMode><App /></StrictMode>`.
- `src/App.tsx` : composant principal (export par défaut).
- `src/index.css` : styles globaux (mini.css).

### Concepts à retenir
- **Plus de globals** : avec un bundler (Vite), on utilise des **modules ES** —
  `import { createRoot } from 'react-dom/client'`, `import App from './App.tsx'`,
  `export default App`. Les fichiers JSX en TypeScript ont l'extension **`.tsx`**.
- Vite compile le JSX/TS lui-même : plus besoin de Babel standalone dans le navigateur.
- `createRoot` vient maintenant de `react-dom/client` (et non plus de `ReactDOM` global).
- Le `!` dans `document.getElementById('root')!` est une **assertion TypeScript
  non-null** (« je garantis que l'élément existe »).
- **`<StrictMode>`** : mode de développement qui active des vérifications
  supplémentaires (certains rendus/effets sont exécutés deux fois en dev).
- **Fragment `<>...</>`** : permet de retourner plusieurs éléments sans `<div>` englobante.
- On peut importer du CSS directement depuis un fichier TS (`import './index.css'`).

### Code actuel (`projectpilot/src/App.tsx`)
```tsx
function App() {
  return (
    <>
      <blockquote cite="Benjamin Franklin">
        Tell me and I forget, teach me and I may remember, involve me and I learn.
      </blockquote>
    </>
  );
}

export default App;
```

### Points à retravailler / questions
- `projectpilot/` n'est pas encore commité dans git.
- Le `CLAUDE.md` décrit encore l'ancienne architecture (UMD, `main.js`, `npm start`)
  et serait à mettre à jour.

---

## 2026-11-30 — Props, premier composant et structures de données

**Prochaine étape : https://handsonreact.com/docs/prop-types**

### Ce qui a été fait / vu
- Leçon **Props** + labs TypeScript **Your First Component** et
  **Creating Data Structures** (données mock des projets).
- Nouveau composant **`Greeter`** (`src/greeter/`) :
  - `GreeterProps.ts` : type des props (`first`, `last`, tous deux `string`).
  - `Greeter.tsx` : affiche `<h1>Hello, {first} {last}</h1>`.
- Nouvelle fonctionnalité **projets** (`src/projects/`) :
  - `Project.ts` : classe `Project` (id, name, description, imageUrl, contractTypeId,
    contractSignedOn, budget, isActive) + getter `isNew` + constructeur qui prend un
    objet `initializer` optionnel.
  - `MockProjects.ts` : tableau `MOCK_PROJECTS` de projets fictifs (`new Project({...})`).
  - `ProjectsPage.tsx` : composant page qui affiche les données brutes avec
    `<pre>{JSON.stringify(MOCK_PROJECTS, null, ' ')}</pre>`.
- `App.tsx` : la citation a été remplacée par `<Greeter>` et `<ProjectsPage />`
  dans une `<div className="container">` (classe de mise en page de mini.css).

### Concepts à retenir
- **Props** : les « paramètres » d'un composant, passés comme des attributs JSX
  (`<Greeter first="Vincent" last="..." />`) et reçus comme **un seul objet** en
  argument de la fonction. Elles sont en **lecture seule** (on ne les modifie pas).
- **Déstructuration** des props dans la signature : `function Greeter({ first, last }: GreeterProps)`.
- **Typer les props en TypeScript** avec un `type` (ou une `interface`) : TypeScript
  signale à la compilation une prop manquante ou du mauvais type.
- `import type { ... }` : importe uniquement un type (effacé à la compilation).
- **`{ ... }` dans le JSX** : insère une expression JavaScript (variables, appels de
  fonctions comme `JSON.stringify`).
- **Organisation par fonctionnalité** : un dossier par « feature » (`greeter/`,
  `projects/`) qui regroupe composants, types et données.
- Classe TypeScript : propriétés avec valeurs par défaut, types union
  (`number | undefined`), getter (`get isNew()`), paramètre optionnel (`initializer?`).

### Code actuel (`projectpilot/src/App.tsx`)
```tsx
import Greeter from "./greeter/Greeter";
import ProjectsPage from "./projects/ProjectsPage";

function App() {
  return (
    <div className="container">
      <Greeter first="Vincent" last="Desfontaines"/>
      <ProjectsPage />
    </div>
  );
}

export default App;
```

### Points à retravailler / questions
- Les changements (`App.tsx`, `src/greeter/`, `src/projects/`) ne sont pas encore commités.
- Prochaine leçon **PropTypes** : vérification des props à l'exécution — à comparer
  avec le typage TypeScript déjà en place (souvent redondant dans un projet TS).
- `CLAUDE.md` mis à jour pour décrire le projet Vite + TypeScript (`projectpilot/`).

---

<!--
Modèle pour la prochaine entrée (copier en bas du fichier) :

## AAAA-MM-JJ — Titre court

**Prochaine étape : <lien>**

### Ce qui a été fait / vu
- ...

### Concepts à retenir
- ...

### Points à retravailler / questions
- ...
-->
