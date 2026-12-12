# Todo List - 
A simple and clean Todo List app with the ability to add, complete, and clear tasks. Tasks are saved in `localStorage` so they persist after page reload.

## Features - 

- Add new tasks
- Mark tasks as completed (checkbox)
- Clear all tasks
- Warning before clearing if unfinished tasks exist
- Tasks saved in `localStorage`
- Data persists after page refresh
- Supports adding tasks with Enter key

## Tech Stack - 

- HTML
- CSS
- JavaScript
- `localStorage`

## Concepts Practiced - 

- DOM manipulation
- Event handling
- `localStorage`
- Creating elements dynamically
- Array + object data structure
- Conditional rendering / confirmation dialogs

## How It Works - 

1. User types a task and clicks Add (or presses Enter)
2. A new list item is created with a checkbox and text
3. Tasks are saved to `localStorage` whenever changes happen
4. On page load, saved tasks are restored
5. Clear button removes all tasks (with confirmation if needed)

## What I Built - 

I wrote the most of the codes myself, including:

- Adding tasks
- Checkbox complete/incomplete logic
- Clearing tasks with confirmation
- Saving and loading from `localStorage`

After finishing the working version, I asked AI to help refactor the code into a cleaner and more organized structure for better readability and learning.

## Live Demo - 
[View Live](https://frontend-mini-builds.netlify.app/todo-list/)