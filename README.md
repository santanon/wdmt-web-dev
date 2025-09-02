# Stack

- tailwindcss ( https://tailwindcss.com/ )
- MUI ( https://mui.com/ )
- vite ( https://vitejs.dev/ )
- react ( https://react.dev/ )
- react router ( https://reactrouter.com/en/main ) (Setting up)
- react i18n ( https://react.i18next.com/latest/typescript ) (Setting up)
- typescript ( https://www.typescriptlang.org/ )

# Setup

- npm install

# Add translate key

- add key locales > en-US.json, th-TH.json, zh-CN.json
- after that sort json
  - Ctrl + Shift + P on Windows and Linux
  - Command + Shift + P on macOS

# Dev

- npm run dev
- open http://localhost:3000

# Build

- npm run build or yarn build
- npx serve dist

# Docker

- docker build -t wdmt-tracker-web:latest .

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type aware lint rules:

- Configure the top-level `parserOptions` property like this:

```js
   parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
    project: ['./tsconfig.json', './tsconfig.node.json'],
    tsconfigRootDir: __dirname,
   },
```

- Replace `plugin:@typescript-eslint/recommended` to `plugin:@typescript-eslint/recommended-type-checked` or `plugin:@typescript-eslint/strict-type-checked`
- Optionally add `plugin:@typescript-eslint/stylistic-type-checked`
- Install [eslint-plugin-react](https://github.com/jsx-eslint/eslint-plugin-react) and add `plugin:react/recommended` & `plugin:react/jsx-runtime` to the `extends` list
