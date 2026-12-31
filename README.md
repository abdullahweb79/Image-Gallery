# Interactive Image Gallery

A lightweight image gallery built with HTML, CSS, and vanilla JavaScript. Users can open images in a full-screen modal viewer and move between images using on-screen controls or keyboard arrow keys.

## Overview

The gallery presents three locally stored images. Selecting a thumbnail opens a modal image viewer at the corresponding image. The viewer supports previous/next navigation and can be closed with the close control or the Escape key.

## Features

- Three-image gallery using local image assets.
- Modal image viewer.
- Previous and next image navigation.
- Wrap-around navigation from the first image to the last and vice versa.
- Escape-key support for closing the viewer.
- Left and right arrow-key navigation while the viewer is open.
- Button-based image selection with accessible labels.

## Technology

- HTML5
- CSS3
- Vanilla JavaScript

## Project structure

```text
Image-Gallery/
├── index.html   # Gallery thumbnails and modal markup
├── styles.css   # Gallery layout and modal presentation
├── script.js    # Modal state and slide navigation
├── a.jpg        # First gallery image
├── image2.jpg   # Second gallery image
└── image3.jpg   # Third gallery image
```

## Architecture

This is a static, client-side project:

- **Markup:** HTML defines the thumbnail buttons and modal viewer.
- **Styling:** CSS controls the gallery layout, modal overlay, and navigation controls.
- **Interaction:** JavaScript tracks the active slide and handles modal and keyboard events.
- **Assets:** Images are loaded from relative paths in the repository.

No backend, database, or external API is required.

## Run locally

No package installation or build step is required.

1. Clone the repository:
   ```bash
   git clone https://github.com/abdullahweb79/Image-Gallery.git
   ```
2. Keep `a.jpg`, `image2.jpg`, and `image3.jpg` in the project root.
3. Open `index.html` in a modern browser.

## Live demo

**Status:** No verified public demo URL is currently recorded.

The project is suitable for static hosting. To publish it with GitHub Pages:
1. Open **Settings → Pages** in the repository.
2. Select the `main` branch and repository root.
3. Save the configuration and wait for publication.
4. Verify that all image assets load and modal navigation works before adding the published URL here.

## Interaction flow

1. A user activates one of the gallery image buttons.
2. JavaScript opens the modal and selects the corresponding slide.
3. Previous/next controls update the active slide.
4. Keyboard arrow keys navigate while the modal is open.
5. The close button or Escape key closes the modal.

## Testing checklist

- Confirm all three thumbnail images load.
- Open each image and verify the correct slide is selected.
- Test previous/next navigation, including wrap-around.
- Test Escape-key closing.
- Test layout and modal behavior on mobile and desktop viewports.

No automated test suite is currently documented.

## Limitations and future improvements

Possible improvements include dynamically loading gallery items from an array, focus management and focus trapping in the modal, touch gestures, image captions, lazy loading, and automated interaction tests.

## Author

**Muhammad Abdullah**  
GitHub: [@abdullahweb79](https://github.com/abdullahweb79)

## Repository

[View Image Gallery on GitHub](https://github.com/abdullahweb79/Image-Gallery)
