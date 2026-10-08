# Around The U.S. — React

**English** | [Español](README.es.md)

A responsive web application featuring a user profile and a gallery of places. This project migrates the **Around The U.S.** interface to an architecture based on reusable React components and uses TypeScript to explicitly model application data and component properties.

[GitHub repository](https://github.com/Raulgarlem/web_project_around_react)

## Overview

The application displays a user profile and a collection of cards generated from typed data. Users can open popups to edit the profile, update the avatar, add a card, or view a larger version of a photograph.

The main technical goal of this stage is to transform an interface previously built with HTML and object-oriented programming into a declarative React application. The solution divides the interface into focused components, keeps shared types in a central module, and uses state to control which popup is displayed.

## Features

- Dynamic card rendering with `Array.map()`.
- Reusable components with typed props.
- Popup visibility controlled with the `useState` hook.
- Forms for editing the profile, updating the avatar, and adding cards.
- Expanded image view with a descriptive caption.
- Popup closing through a shared close control.
- Forms prepared for future state management and API integration.
- Responsive layout for desktop and mobile screens.
- Alternative text and accessible labels for images and controls.

> At this stage, the application uses mock data and the forms do not modify information yet. Validation, form submission, and API persistence are planned for a later stage of the project.

## Technologies

| Technology | Use in the project |
| ---------- | ------------------ |
| React | Component composition, `children`, events, and declarative rendering |
| TypeScript | Typed cards, popup configurations, props, and callback functions |
| Vite | Development environment, Hot Module Replacement, and production builds |
| HTML5 / TSX | Semantic interface and form structure |
| CSS3 | Responsive design, Grid, Flexbox, and interaction states |
| BEM | Predictable and reusable CSS class organization |
| ESLint | Static analysis and code-quality checks |
| Git and GitHub | Version control and source-code publishing |

## Skills demonstrated

- Migrating an HTML interface to functional React components.
- Designing components with clearly defined responsibilities.
- Communicating between components through typed props and callbacks.
- Composing interfaces through the `children` prop.
- Managing interface state with `useState`.
- Rendering collections with stable keys.
- Modeling entities and configurations with TypeScript interfaces and types.
- Conditional rendering and dynamic CSS class generation.
- Organizing files by component for improved scalability.
- Reusing an existing visual foundation without direct DOM manipulation.
- Configuring development, linting, and production build scripts.

## Component architecture

| Component | Responsibility |
| --------- | -------------- |
| `App` | Composes the main application structure |
| `Header` | Displays the project logo |
| `Main` | Owns popup state and coordinates the profile, cards, and popups |
| `Card` | Represents one card and requests its expanded image view |
| `Popup` | Provides the shared popup structure, close control, and dynamic classes |
| `NewCard` | Contains the visual form for creating a card |
| `EditProfile` | Contains the visual form for editing the name and description |
| `EditAvatar` | Contains the visual form for updating the avatar |
| `ImagePopup` | Displays an expanded photograph and its caption |
| `Footer` | Displays copyright information |

The `popup` state stores the configuration required by the active popup. When its value is `null`, no popup is rendered. This approach allows one `Popup` container to be reused with different content.

## Project structure

```text
web_project_around_react/
├── public/
│   ├── blocks/                 # BEM-organized styles
│   ├── images/                 # Interface images and icons
│   └── vendor/                 # Normalize and font files
├── src/
│   ├── components/
│   │   ├── App.tsx
│   │   ├── Footer/
│   │   │   └── Footer.tsx
│   │   ├── Header/
│   │   │   └── Header.tsx
│   │   └── Main/
│   │       ├── Card/
│   │       │   └── Card.tsx
│   │       ├── Popup/
│   │       │   ├── EditAvatar/
│   │       │   ├── EditProfile/
│   │       │   ├── ImagePopup/
│   │       │   ├── NewCard/
│   │       │   └── Popup.tsx
│   │       └── Main.tsx
│   ├── types/
│   │   └── types.ts
│   ├── index.css
│   └── main.tsx
├── eslint.config.js
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Technical decisions

- `CardData` centralizes the data model used by the mock cards.
- `PopupConfig` represents different popup types with a single state variable.
- `Popup` receives content through `children`, preventing duplication of the overlay, container, and close button.
- A missing title identifies the image popup and applies its corresponding visual variant.
- Cards use their `_id` value as a stable rendering key.
- `handleOpenPopup` and `handleClosePopup` centralize popup state transitions.
- Static resources are served from `public`, while styles retain the BEM methodology used by the original project.

## Local setup

1. Clone the repository:

   ```bash
   git clone git@github.com:Raulgarlem/web_project_around_react.git
   cd web_project_around_react
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open `http://localhost:3000` if the browser does not open automatically.

## Available scripts

| Command | Description |
| ------- | ----------- |
| `npm run dev` | Starts Vite in development mode |
| `npm run build` | Checks TypeScript and generates a production build |
| `npm run lint` | Analyzes the source code with ESLint |
| `npm run preview` | Serves the production build locally |

## Planned improvements

- Integrate the Around The U.S. REST API.
- Load the profile and cards from the server.
- Manage forms as controlled components.
- Implement validation and submission states.
- Add, remove, and like cards.
- Close popups by pressing `Escape` or clicking the overlay.
- Add automated component and interaction tests.
- Configure continuous deployment with GitHub Actions.

## Author

**Raúl García Lemus**

- [GitHub](https://github.com/Raulgarlem)
- [LinkedIn](https://www.linkedin.com/in/raulg-lemus/)
