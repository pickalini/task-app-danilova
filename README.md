# Список задач

React-приложение для отображения и управления списком задач, разработанное в рамках практических работ по дисциплине «Верстка и создание приложений».

## Онлайн-версия приложения

Проект опубликован на GitHub Pages:

https://pickalini.github.io/task-app-danilova/

## Функциональные возможности

- загрузка списка задач из внешнего API;
- добавление новых задач;
- удаление задач;
- переход между страницами приложения;
- отображение состояния загрузки данных;
- отображение сообщения при ошибке получения данных;
- работа приложения в production-режиме.

## Используемые технологии

- React;
- Vite;
- React Router;
- JavaScript;
- CSS;
- GitHub Pages.

## Используемый API

Для получения списка задач используется сервис JSONPlaceholder:

https://jsonplaceholder.typicode.com/todos?_limit=10

## Структура проекта

```text
task-app
├── public
├── src
│   ├── components
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   ├── TaskForm.jsx
│   │   ├── TaskItem.jsx
│   │   └── TaskList.jsx
│   ├── pages
│   │   ├── AboutPage.jsx
│   │   └── TasksPage.jsx
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```
