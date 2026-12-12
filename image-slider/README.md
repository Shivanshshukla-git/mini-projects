# Image Slider - 

A responsive image slider with automatic playback, manual navigation, fade transitions, and keyboard support.

## Features - 

- Automatic slide change every 3 seconds
- Previous / Next buttons
- Smooth fade transition
- Keyboard navigation (Arrow Left / Arrow Right)
- Looping slides (goes back to first after last)
- Background image sync for better transition effect

## Tech Stack

- HTML
- CSS
- JavaScript

## Concepts Practiced

- DOM manipulation
- Event handling
- `setInterval` and `clearInterval`
- Image preloading / opacity transitions
- Keyboard events
- Index-based sliding logic

## How It Works - 

1. I stored the images in an array
2. A current index tracks the active image
3. `setInterval` automatically moves to the next image
4. Buttons and keyboard arrows update the index manually
5. Opacity transition is used for smooth visual effect

## What I Built - 

I wrote most of the core logic myself, including:

- Next / Previous functionality
- Auto-play with `setInterval`
- Keyboard support
- Basic fade effect

I took help for improving the transition effect and polishing the overall structure. After completing the project, I also asked AI to suggest a cleaner version of the code for learning purposes.

## Live Demo - 
[View Live](https://frontend-mini-builds.netlify.app/image-slider/)