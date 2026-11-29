
# Staff Card Project -
A responsive staff profile showcase built with semantic HTML and custom CSS while practicing responsive layouts and media queries. It displays team member cards with smooth anchor navigation and adaptive layouts across mobile, tablet, landscape, and desktop screens.

## Features -

- Responsive profile cards for staff members (Joe, Matt, and Jane)
- Sticky header and footer with smooth scrolling navigation (scroll-behavior: smooth)
- Adaptive card ordering and layout shifts across multiple screen breakpoints
- Automatic navigation bar hiding on larger screens where all cards fit in view
- Landscape mobile orientation handling using aspect-ratio media queries
- Circular profile avatars with clean card styling and gradient background

## Tech Stack -

- HTML5 (Semantic tags: header, nav, main, figure, figcaption, footer)
- CSS3 (Flexbox, Media Queries, min(), scroll-margin-top)

## Concepts Practiced -

- Mobile-first responsive design with @media queries (575px, 768px, 992px, 1200px, and landscape max-height + min-aspect-ratio)
- Flexbox alignment, wrapping, and dynamic item reordering (order: -1, flex-direction: column-reverse)
- Responsive sizing using min() and fluid min-height: 100vh sticky footer layout
- Smooth anchor scrolling with scroll-margin-top offset for sticky headers
- Semantic HTML structuring with <figure> and <figcaption>

## How It Works -

- On mobile screens, the navigation bar lets users jump smoothly to each staff card
- As the viewport widens across tablet and desktop breakpoints, cards rearrange from a single column into multi-card rows
- On screens 768px and wider, the navigation bar hides automatically and card captions flip above the profile images
- In landscape phone orientation, a dedicated media query forces all three cards to fit cleanly side-by-side in a single row

## What I Built -

I wrote the HTML and CSS myself while learning responsive CSS design to practice Flexbox, media queries, and layout positioning, including:

- Structuring the semantic HTML cards and navigation links
- Writing custom Flexbox rules and responsive breakpoints from scratch
- Adding detailed inline CSS comments to document how each layout property and media query behaves

Live Demo -