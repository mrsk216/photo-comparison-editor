Photo Comparison Editor
Description
A lightweight, frontend-only photo comparison and editing webpage. Users can upload an image, view it side-by-side (original vs. editable), apply CSS filters (blur, brightness, contrast, saturate), and download the edited image. Built with HTML5, CSS3, and vanilla JavaScript.
How It Was Built
Tech Stack

HTML5: Structured the page with semantic elements for image display and filter controls.
CSS3: Styled the layout and applied dynamic filters to the editable image.
JavaScript: Handled image uploads, filter application, and image download using Canvas API.
No Backend: Static site, hostable on GitHub Pages, Vercel, or Netlify.

Development Process

HTML:
Created index.html with "Original" and "Editable" image sections and a toolbox for filter inputs.
Added file input for uploads, a button for saving filters, and a download button.
Used local images to avoid CORS issues.


CSS:
Used style.css with Flexbox for side-by-side image layout.
Styled inputs/buttons and ensured responsiveness with media queries.


JavaScript:
In uploadimage.js: Used FileReader API to display uploaded images in both sections.
In main.js: Applied CSS filters (blur, brightness, contrast, saturate) via button click.
In download.js: Captured filtered image with Canvas API, added error handling for image loading, and triggered download on button click.


Assets:
Organized in assets/img/ for local images and project root for CSS/JS.
Tested locally with python -m http.server.



Project Structure
photo-comparison-editor/
├── index.html
├── style.css
├── uploadimage.js
├── main.js
├── download.js
├── flower.jpg
└── README.md

Setup

Clone: git clone https://github.com/mrsk216/photo-comparison-editor.git
Open index.html  in your browser.

Customization

Edit style.css for UI changes.
Extend main.js for more filters (e.g., grayscale).
Replace images to flower.jpg for default display.

License
MIT License

Last Updated: September 27, 2025Issues? Open a GitHub issue.