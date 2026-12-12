# GitHub Profile Explorer - 

A simple web app to search any GitHub user and view their profile details along with their latest public repositories.

## Features - 

- Search GitHub users by username
- Display profile information (avatar, name, bio, followers, following, location, etc.)
- Show latest public repositories
- Recent searches saved in `localStorage`
- Clear recent searches option
- Loading, error, and empty states
- Request cancellation using `AbortController` (prevents race conditions)
- Username validation before making API calls

## Tech Stack - 

- HTML
- CSS
- JavaScript
- GitHub REST API
- localStorage
- Modules

## Concepts Practiced - 

- `fetch` API
- Async/Await
- Error handling
- DOM manipulation
- `AbortController`
- Input validation
- Working with external APIs
- localStorage
- UI states (loading, success, error, empty)
- modules, export and import

## How It Works - 

1. User enters a GitHub username
2. App validates the username format
3. Fetches user profile from GitHub API
4. Fetches the user’s public repositories
5. Renders profile and repositories on the page
6. Saves the username in recent searches

## What I Built - 

I wrote most of the code myself, including:

- HTML structure
- CSS styling (mostly)
- Fetch logic
- Profile & repository rendering
- Recent searches feature
- Error handling
- modules logic

I took help only for understanding the logic and step-by-step approach for :

- `AbortController`
- Some edge cases (race conditions, invalid usernames)

## Live Demo - 
[View Live](https://frontend-mini-builds.netlify.app/git-profile-explorer/)

## Getting Started - 

1. Clone the repository
2. Open `index.html` in your browser
3. Enter any valid GitHub username and search

## Note - 

This project uses the public GitHub API.  
If you make too many requests in a short time, GitHub may temporarily rate-limit you.