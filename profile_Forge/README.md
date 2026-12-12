# Profile Forge - 
A clean and interactive profile card generator that lets users create, view, and delete user profile cards dynamically. All created profiles are saved in localStorage so they persist after a page reload.

## Features - 

- Create new user profile cards with Name, Role, Bio, and Photo URL
- Input validation to prevent empty or whitespace-only submissions
- Automatic fallback avatar image if a photo URL is broken or invalid
- Delete individual profile cards with a hover delete button (×)
- Profiles saved automatically in localStorage
- Safe data restoration using try...catch and Array.isArray() checks
- Data persists across page refreshes

## Tech Stack - 

- HTML
- CSS
- JavaScript (ES6+ Classes & OOP)
- localStorage

## Concepts Practiced -

- Object-Oriented Programming (Classes, Constructors, Instances)
- Encapsulation with private class fields (#users)
- Method binding with .bind(this) and arrow functions
- DOM manipulation and dynamic element creation
- Image error handling (onerror) with fallback URLs
- localStorage persistence (JSON.stringify / JSON.parse) with defensive error handling

## How it Works -

- User enters a Name, Role, Bio, and optional Photo URL into the form and submits
- Input fields are trimmed and validated to prevent blank entries
- A new User instance is created and stored inside ProfileManager's private #users array
- The updated list is saved to localStorage and rendered as profile cards on the page
- On page reload, saved data is safely parsed and re-mapped into User instances
- Clicking the delete button (×) on a card removes that profile from both the screen and localStorage

## What I Built -

I asked AI to help generate the initial HTML and CSS layout so I could focus on writing the JavaScript logic myself. I initially built the working version using plain objects and methods, including:

- Form submission and input validation
- Dynamic profile card creation and deletion
- Image fallback handling on broken URLs
- Saving and loading profiles from localStorage

Later, after learning JavaScript Classes and OOP, I upgraded the entire JavaScript codebase into a two-class architecture (User and ProfileManager) using private fields (#users) and safe localStorage parsing.

## Live Demo - 
[View Live](https://frontend-mini-builds.netlify.app/profile_forge/)