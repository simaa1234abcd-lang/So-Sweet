SO SWEET — REDESIGNED WEBSITE
============================

HOW TO RUN
1. Extract the ZIP archive.
2. Open the extracted "SoSweet_Redesigned" folder in Visual Studio Code.
3. Install the "Live Server" extension if it is not already installed.
4. Open Home.html, right-click, then choose "Open with Live Server".

PROJECT STRUCTURE
- Home.html       Main landing page, product catalogue, search and filters.
- about.html      Brand story and original kitchen video section.
- contact.html    Contact details and validated demo contact form.
- login.html      Sign-in / create-account interface (front-end demo only).
- Styles/Home.css Shared responsive design system for all pages.
- cart.js         Cart state, quantity controls, subtotal and localStorage.
- script.js       Mobile navigation, search, filters, sorting and form interactions.
- darkmode.js     Persistent light/dark theme toggle.
- Assets/         Original project images, logo, icons and video (preserved).

WHAT WAS IMPROVED
1. Rebuilt the visual design with a consistent dessert-brand identity, typography,
   spacing, product cards, buttons, header, footer and page layouts.
2. Reworked Home with a hero section, trust highlights, product catalogue and story banner.
3. Rebuilt About, Contact and Account pages with a shared navigation/footer and responsive layout.
4. Kept the original product photographs and video, and connected all product cards to their
   matching image files. Corrected mismatched product prices in the add-to-cart data.
5. Rebuilt the cart: repeated products increase quantity, plus/minus controls work, remove
   works, subtotal uses price × quantity, and the cart persists in localStorage.
6. Added live product search, category filters and sorting by price/name.
7. Added a theme toggle that remembers the selected theme and follows system preference
   on first visit.
8. Added mobile navigation and responsive layouts for phones, tablets and desktop screens.
9. Added client-side form validation and clear demo feedback messages.

IMPORTANT DEMO LIMITATIONS
This is a static front-end project. Login, account creation, contact submission and checkout
show demonstration feedback only; they are not connected to a server, database, payment
provider or email service. The contact and account forms do not transmit or store submitted
personal data. External Google Fonts and Font Awesome are loaded from CDNs and need internet
access; the site layout and local assets remain in the project folder.

NOTES FOR DISCUSSION
- HTML provides the semantic structure and page content.
- CSS controls the shared design, themes and responsive breakpoints.
- JavaScript handles cart calculations, localStorage, search/filter/sort, mobile menu and forms.
- localStorage keeps the cart and theme in the same browser between page reloads.
