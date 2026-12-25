# Todo App

<p>
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white" alt="Vite 8" />
  <img src="https://img.shields.io/badge/JavaScript-ESM-F7DF1E?logo=javascript&logoColor=111111" alt="JavaScript ES modules" />
</p>

A lightweight task list built with React. Add tasks, remove them, and mark individual tasks or the whole list as done. The app uses a dark responsive interface.

## Features

- Add a task to the list.
- Delete an individual task.
- Mark an individual task as done.
- Mark all tasks as done.
- Assign each task a unique ID with `uuid`.
- Responsive styling with keyboard focus and reduced-motion support.

## Tech stack

- React 19
- JavaScript (ES modules)
- Vite 8
- CSS
- `uuid` for task IDs

## Installation

### Prerequisites

- Node.js and npm

### Install dependencies

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

Open the local URL shown in the terminal.

### Build and preview

```bash
npm run build
npm run preview
```

## Usage

1. Enter a task in the input field.
2. Select **Add** to place it in the list.
3. Use **Mark as Done** on a task to mark it complete.
4. Use **Delete** to remove a task.
5. Select **Mark All as Done** to mark every listed task complete.

## Screenshots

### Main view

![Todo App main view](screenshots/main.png)

### Task list

![Todo App with multiple tasks](screenshots/two.png)

### Completed tasks

![Todo App with completed tasks](screenshots/three.png)

### Completed task list

![Todo App completed task list](screenshots/four.png)

## Project structure

```text
Todo_app/
|-- public/
|   |-- favicon.svg
|   `-- icons.svg
|-- screenshots/
|   |-- main.png
|   |-- two.png
|   |-- three.png
|   `-- four.png
|-- src/
|   |-- assets/
|   |   |-- hero.png
|   |   |-- react.svg
|   |   `-- vite.svg
|   |-- App.jsx
|   |-- App.css
|   |-- index.css
|   |-- main.jsx
|   |-- Todo.jsx
|   `-- todo.css
|-- .gitignore
|-- eslint.config.js
|-- index.html
|-- package-lock.json
|-- package.json
|-- README.md
`-- vite.config.js
```

## Author

Author information was not present in the project files. Add your name and profile links here when available.
