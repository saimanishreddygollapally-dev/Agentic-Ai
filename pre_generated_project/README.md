# TodoApp

**A simple, lightweight Todo application built with vanilla HTML, CSS, and JavaScript.**

---

## 📋 Project Overview

The TodoApp lets users create, edit, delete, and organize tasks. It stores data locally in the browser so your list persists across sessions without any backend.

---

## 🛠️ Tech Stack

- **HTML5** – Structure of the application
- **CSS3** – Styling and responsive layout
- **JavaScript (ES6+)** – Core functionality, DOM manipulation, and data persistence via `localStorage`

---

## ✨ Features

- **Add tasks** – Type a task and press **Enter** or click the **Add** button.
- **Edit tasks** – Double‑click a task to edit its text inline.
- **Delete tasks** – Click the trash‑can icon to remove a task.
- **Toggle completion** – Click the checkbox to mark a task as completed; completed items are visually distinct.
- **Filter view** – Switch between **All**, **Active**, and **Completed** tasks.
- **Persist data** – All tasks are saved in `localStorage`, so they survive page reloads and browser restarts.
- **Responsive design** – Works on mobile, tablet, and desktop screens.

---

## 📦 Installation / Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/todoapp.git
   cd todoapp
   ```
2. **Open the app**
   - Simply open `index.html` in your favorite web browser (no server required).

---

## 🚀 Usage Guide

1. **Add a task**
   - Type your task in the input field at the top and press **Enter** or click the **Add** button.
2. **Edit a task**
   - Double‑click the task text, modify it, then press **Enter** or click outside the field to save.
3. **Delete a task**
   - Click the trash‑can icon on the right side of the task.
4. **Toggle completion**
   - Click the checkbox next to a task to mark it as completed/incomplete.
5. **Filter tasks**
   - Use the **All**, **Active**, and **Completed** buttons at the bottom to change the visible list.

---

## 💾 Data Persistence

The app uses the browser's **`localStorage`** API:
- Every change (add, edit, delete, toggle) updates a JSON string stored under the key `todoItems`.
- On page load, the script reads this key, parses the JSON, and renders the saved tasks.
- Because `localStorage` is scoped to the origin, the data remains available as long as the user does not clear browser data.

---

## 📸 Screenshots

> *Placeholder for screenshots.*
>
> ![TodoApp screenshot – desktop view](path/to/desktop-screenshot.png)
>
> ![TodoApp screenshot – mobile view](path/to/mobile-screenshot.png)

---

## 📱 Responsive Design

- The layout uses flexible CSS grid and media queries.
- On screens narrower than 600 px, the task input and controls stack vertically for optimal mobile usability.

---

## 🤝 Contribution Guidelines

Contributions are welcome! If you’d like to improve the app:
1. Fork the repository.
2. Create a feature branch (`git checkout -b feature/your-feature`).
3. Commit your changes with clear messages.
4. Open a Pull Request describing the changes.

Please ensure that any new code follows the existing style and that the app continues to work without a backend.

---

## 📄 License

This project is licensed under the **MIT License** – see the `LICENSE` file for details.
