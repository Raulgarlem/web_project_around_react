# Around The U.S. — React

**Español** | [English](README.md)

Aplicación web responsiva que presenta una galería de lugares y un perfil de usuario. Este proyecto migra la interfaz de **Around The U.S.** a una arquitectura basada en componentes reutilizables de React y utiliza TypeScript para modelar de forma explícita los datos y las propiedades de cada componente.

[Repositorio en GitHub](https://github.com/Raulgarlem/web_project_around_react)

## Descripción

La aplicación muestra un perfil y una colección de tarjetas creadas a partir de datos tipados. El usuario puede abrir ventanas emergentes para editar el perfil, actualizar el avatar, añadir una tarjeta o ampliar una fotografía.

El objetivo técnico de esta etapa es transformar una interfaz construida previamente con HTML y programación orientada a objetos en una aplicación declarativa con React. La solución divide la interfaz en componentes pequeños, mantiene los tipos compartidos en un módulo central y utiliza el estado para controlar qué ventana emergente se muestra.

## Funcionalidades

- Renderizado dinámico de tarjetas mediante `Array.map()`.
- Componentes reutilizables con propiedades tipadas.
- Ventanas emergentes controladas mediante el hook `useState`.
- Apertura de los formularios para editar el perfil, cambiar el avatar y añadir tarjetas.
- Vista ampliada de cada fotografía con título descriptivo.
- Cierre de las ventanas emergentes desde su botón de cierre.
- Formularios preparados para una futura integración con estado y API.
- Diseño adaptativo para escritorio y dispositivos móviles.
- Textos alternativos y etiquetas accesibles en imágenes y controles.

> En esta etapa los datos son ficticios y los formularios todavía no modifican la información. La validación, el envío de formularios y la persistencia mediante API forman parte de la evolución posterior del proyecto.

## Tecnologías utilizadas

| Tecnología | Uso en el proyecto |
| ---------- | ------------------- |
| React | Componentización, composición con `children`, eventos y renderizado declarativo |
| TypeScript | Tipado de tarjetas, configuraciones de ventanas emergentes, props y funciones callback |
| Vite | Entorno de desarrollo, Hot Module Replacement y compilación de producción |
| HTML5 / TSX | Estructura semántica de la interfaz y formularios |
| CSS3 | Diseño responsivo, Grid, Flexbox y estados visuales |
| BEM | Convención para organizar y reutilizar las clases CSS |
| ESLint | Análisis estático y mantenimiento de la calidad del código |
| Git y GitHub | Control de versiones y publicación del código fuente |

## Habilidades demostradas

- Migración de una interfaz HTML a componentes funcionales de React.
- Diseño de componentes con responsabilidades claramente delimitadas.
- Comunicación entre componentes mediante props y callbacks tipados.
- Composición de interfaces mediante la prop `children`.
- Gestión de estado de interfaz con `useState`.
- Renderizado de colecciones con claves estables.
- Modelado de entidades y configuraciones con interfaces y tipos de TypeScript.
- Renderizado condicional y generación dinámica de clases CSS.
- Organización escalable de archivos por componente.
- Reutilización de una base visual existente sin acoplarla a la manipulación directa del DOM.
- Configuración de scripts de desarrollo, linting y compilación.

## Arquitectura de componentes

| Componente | Responsabilidad |
| ---------- | --------------- |
| `App` | Compone la estructura principal de la aplicación |
| `Header` | Presenta el logotipo del proyecto |
| `Main` | Conserva el estado del popup y coordina el perfil, las tarjetas y las ventanas emergentes |
| `Card` | Representa una tarjeta y solicita la apertura de su imagen ampliada |
| `Popup` | Proporciona la estructura común, el cierre y las clases dinámicas de las ventanas emergentes |
| `NewCard` | Contiene el formulario visual para una nueva tarjeta |
| `EditProfile` | Contiene el formulario visual para editar nombre y descripción |
| `EditAvatar` | Contiene el formulario visual para actualizar el avatar |
| `ImagePopup` | Muestra una fotografía ampliada y su leyenda |
| `Footer` | Presenta la información de copyright |

El estado `popup` almacena una configuración con los elementos que necesita la ventana activa. Cuando su valor es `null`, no se renderiza ninguna ventana. Esta estrategia permite reutilizar un único contenedor `Popup` con diferentes contenidos.

## Estructura del proyecto

```text
web_project_around_react/
├── public/
│   ├── blocks/                 # Estilos organizados con BEM
│   ├── images/                 # Imágenes e iconos de la interfaz
│   └── vendor/                 # Normalize y fuentes tipográficas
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

## Decisiones técnicas

- `CardData` centraliza el modelo utilizado por las tarjetas ficticias.
- `PopupConfig` permite representar distintos tipos de ventanas con una sola variable de estado.
- `Popup` recibe contenido mediante `children`, evitando duplicar la estructura del fondo, el contenedor y el botón de cierre.
- La ausencia de título identifica el popup de imagen y aplica su variante visual correspondiente.
- Las tarjetas usan su identificador `_id` como clave estable durante el renderizado.
- Los manejadores `handleOpenPopup` y `handleClosePopup` centralizan las transiciones del estado.
- Los recursos estáticos se sirven desde `public` y los estilos conservan la metodología BEM del proyecto original.

## Instalación y ejecución local

1. Clona el repositorio:

   ```bash
   git clone git@github.com:Raulgarlem/web_project_around_react.git
   cd web_project_around_react
   ```

2. Instala las dependencias:

   ```bash
   npm install
   ```

3. Inicia el servidor de desarrollo:

   ```bash
   npm run dev
   ```

4. Abre `http://localhost:3000` si el navegador no se abre automáticamente.

## Scripts disponibles

| Comando | Descripción |
| ------- | ----------- |
| `npm run dev` | Inicia Vite en modo desarrollo |
| `npm run build` | Comprueba TypeScript y genera la versión de producción |
| `npm run lint` | Analiza el código con ESLint |
| `npm run preview` | Sirve localmente la compilación de producción |

## Próximas mejoras

- Integrar la API REST de Around The U.S.
- Cargar el perfil y las tarjetas desde el servidor.
- Gestionar los formularios como componentes controlados.
- Implementar validación y estados de envío.
- Añadir, eliminar y marcar tarjetas como favoritas.
- Cerrar popups al presionar `Escape` o hacer clic en el fondo.
- Añadir pruebas automatizadas de componentes e interacciones.
- Configurar despliegue continuo mediante GitHub Actions.

## Autor

**Raúl García Lemus**

- [GitHub](https://github.com/Raulgarlem)
- [LinkedIn](https://www.linkedin.com/in/raulg-lemus/)
