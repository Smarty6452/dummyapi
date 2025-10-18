

# SmartShop - Interactive E-commerce Dashboard

## Project Overview
SmartShop is a responsive, multi-page web application designed as an interactive e-commerce dashboard. It leverages the DummyJSON API to fetch and manage product data, providing users with features like product browsing, filtering, sorting, adding new products, and submitting reviews. The project demonstrates proficiency in front-end development, including HTML, CSS, JavaScript, and integration with third-party libraries and APIs.

### Scope of the Project
The project aims to create a user-friendly dashboard with the following features:
- **Multi-page Structure**: Includes Home (`index.html`), Login/Signup (`login.html`), Dashboard (`dashboard.html`), and Product Details (`details.html`) pages.
- **Data Fetching and Display**: Retrieves product data from the DummyJSON API and displays it in a responsive grid layout with pagination.
- **Interactivity**: Features search, category filtering, price sorting, and a star-rating system for reviews.
- **Form Validation**: Implements client-side validation for login/signup, adding products, and submitting reviews.
- **Responsive Design**: Ensures usability across desktop and mobile devices with a fixed sidebar on desktop and a collapsible top menu on mobile.
- **Code Quality**: Uses modular JavaScript (custom library in `dataFunctions.js`), strict mode, proper commenting, and a consistent UI design with CSS variables.

## Project/Folder Structure
```
SmartShop/
├── css/
│   └── styles.css          # Custom styles with variables and responsive design
├── js/
│   ├── dataFunctions.js   # Custom library for API calls and data formatting
│   └── script.js          # Main script for interactivity and event handling
├── images/
│   └── no-image.png       # Placeholder image for products without thumbnails
├── index.html             # Home page with project introduction
├── login.html             # Login and signup page with form validation
├── dashboard.html         # Main dashboard with product grid and management
├── details.html           # Product details page with review submission
└── README.md              # Project documentation
```

## Features
1. **Home Page**:
   - Welcomes users with a clean, modern layout and a call-to-action button.
2. **Login/Signup Page**:
   - Allows user authentication using local storage with a toggle between login and signup forms.
3. **Dashboard**:
   - Displays products in a responsive grid with fixed sidebar navigation.
   - Includes search, filter, and sort functionality.
   - Features compact pagination with arrows (e.g., "1 2 3 ... 33").
   - Allows adding new products via a form.
4. **Product Details**:
   - Shows detailed product information with an image and a review submission form with star ratings.
5. **Responsive Design**:
   - Sidebar is fixed on desktop, moves to the top and collapses on mobile.
   - Product cards stack vertically on smaller screens.

## Technologies Used
- **HTML5**: For semantic structure and accessibility.
- **CSS3**: Custom styles with variables, grid layout, and media queries for responsiveness.
- **JavaScript (ES6+)**: For interactivity, API integration, and DOM manipulation.
- **jQuery**: For simplified event handling and animations.
- **Bootstrap 5**: For responsive components and utilities.
- **Font Awesome**: For icons throughout the UI.
- **DummyJSON API**: For mock e-commerce data.

## Setup Instructions
1. **Clone or Download**:
   - Download the project folder or clone it using Git.
2. **Add Placeholder Image**:
   - Place a `no-image.png` file in the `images/` folder (e.g., from `https://via.placeholder.com/300?text=No+Image`).
3. **Open in Browser**:
   - Open `index.html` in a modern web browser (e.g., Chrome, Firefox).
4. **Test Features**:
   - Navigate to the login page, create an account, and explore the dashboard and product details.

## References and Resources
The following resources were used to develop this project:
- **DummyJSON API**: Mock API for product data.
  - [https://dummyjson.com/](https://dummyjson.com/)
- **Bootstrap 5**: Framework for responsive design and components.
  - [https://getbootstrap.com/](https://getbootstrap.com/)
- **jQuery**: Library for DOM manipulation and event handling.
  - [https://jquery.com/](https://jquery.com/)
- **Font Awesome**: Icon library for UI enhancement.
  - [https://fontawesome.com/](https://fontawesome.com/)
- **Google Fonts (Poppins)**: Modern typography.
  - [https://fonts.google.com/specimen/Poppins](https://fonts.google.com/specimen/Poppins)
- **MDN Web Docs**: Reference for HTML, CSS, and JavaScript standards.
  - [https://developer.mozilla.org/](https://developer.mozilla.org/)
- **W3Schools**: Tutorials and examples for web development.
  - [https://www.w3schools.com/](https://www.w3schools.com/)

## Author
- **Name**: Rohit Bharti
- **Student ID**: 9013077


---

This `README.md` provides a clear scope, structure, and setup guide while crediting the resources used. Save it as `README.md` in your project root folder. Let me know if you’d like to adjust anything!