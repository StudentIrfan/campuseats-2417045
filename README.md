## Live URL: https://campuseats-2417045.web.app/

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Vendor Credits

McDonald's: 2412833
Woodfire: 2416229
Nasi Ayam Gepuk T20: 2418497

## Firebase Pre-work

Firebase project ID: campuseats-2417045

## Offline Fallback (![HTML][html] `/offline.html`)

CampusEats doesn't really need an emergency fallback like ![HTML][html] `/offline.html` simply because everything has already been prepared inside ![HTML][html] `/index.html`. All the user routes (`/`, `/orders`, `/vendor/:id`, `/cart`) are already rendered by React Router inside ![HTML][html] `/index.html` app shell (single-page application (SPA) property), which is automatically cached by the service worker on install. That goes the same for ![HTML][html] `/offline.html`, it is cached the moment the service worker is installed. However, when the user or network is offline, the service worker (`sw.js`) will just serve the already cached ![HTML][html] `index.html` shell instead of failing totally (finding a last-resort option). This means that ![HTML][html] `/offline.html` only appears if the network is both offline *and* cached ![HTML][html] `/index.html` is missing somehow. [To test ![HTML][html] `/offline.html`, ![HTML][html] `/index.html` has to be deleted inside Application → Cache storage → campuseats-v2].

[html]: https://cdn.simpleicons.org/html5?size=16