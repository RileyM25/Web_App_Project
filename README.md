# Sweet Shop Web Application

## Project Overview

This project is a **sweet shop website** built for the requirements of a web development assignment. It demonstrates secure customer login, interactive product browsing, dynamic order handling, form validation, custom Node modules, database usage via MySQL, and other modern web features.

## Implemented Requirements

1. **Login Screen & Validation**
   - Implemented in `login.html`, `main.js`, and `app.js`.
   - Customers log in with credentials (`user@123.com` / `pass`). Validation occurs via POST request to `/api/login`.
   - Unsuccessful logins show error feedback.

2. **Form & Validation**
   - Login form checks for empty fields and validates email format.
   - Newsletter signup (stubbed in `main.js` and handled with `/api/newsletter`) also checks for valid email.
   - Quantity selection in the shop uses `<input  type="number" min="0">` to prevent empty/invalid submissions.

3. **Slideshow/Carousel**
   - On `index.html`, the homepage carousel uses Bootstrap and loads random product images via JavaScript (`main.js`), different on each page load.

4. **Purchase Items**
   - The shop page (`shop.html`, `main.js`) displays products from the database.
   - Users choose quantities and submit orders, which are saved and summarized on `order.html`.

5. **JavaScript Object/Array Usage**
   - The shopping cart is managed as a JavaScript array of objects in `main.js`.

6. **Custom Node Module**
   - The project uses a custom module, `calculator.js`, to sum order totals server-side (`app.js` uses `calculator.total(items)`).

7. **POST and GET Requests**
   - Multiple endpoints in `app.js` handle both GET (e.g., `/api/products`) and POST (e.g., `/api/order`, `/api/login`) requests.

8. **Static & Dynamic Content**
   - Static content: HTML pages, CSS (`style.css`), images.
   - Dynamic content: Products and orders fetched from the database and rendered via JavaScript.

9. **Node Templates**
   - Error messages and order summaries use template strings for dynamic rendering (see HTML files and JavaScript).

10. **Error Handling & Feedback**
    - Unsuccessful login, empty cart, and order errors display Bootstrap-styled alerts (handled in `main.js` and server responses).

11. **MySQL Database Connection**
    - Product information is fetched from a MySQL database (setup via `setup.sql`).
    - Node (`app.js`) uses the database to provide up-to-date product information.
    - DB name is set according to ATU ID; user/password is `root`.

12. **Bootstrap 5 Framework**
    - All pages use Bootstrap 5 via CDN. Layouts, forms, tables, and alerts follow Bootstrap styles (`shop.html`, `login.html`, etc.).

## File Structure

| File           | Description                                         |
|----------------|-----------------------------------------------------|
| `index.html`   | Homepage with carousel                              |
| `shop.html`    | Shop interface to select products                   |
| `order.html`   | Order summary & logout functionality                |
| `login.html`   | User login page                                     |
| `error.html`   | Friendly error feedback                             |
| `main.js`      | Frontend JavaScript for UI, form, and cart logic    |
| `client.js`    | Unused or additional client-side scripting          |
| `style.css`    | Custom styles                                       |
| `app.js`       | Node server: routes, session, API logic             |
| `calculator.js`| Custom Node module for totaling cart items          |
| `setup.sql`    | SQL script to set up MySQL database                 |

## Getting Started

1. **Clone the repository:**
    ```bash
    git clone https://github.com/RileyM25/Web_App_Project.git
    ```
2. **Set up the database:**
    - Run the SQL script (`setup.sql`) in your MySQL server with user/password: `root`.
    - Name your DB according to your ATU ID.
3. **Install dependencies:**
    ```bash
    npm install
    ```
4. **Start the server:**
    ```bash
    node app.js
    ```
5. **Visit the site at:**
    ```
    http://localhost:3000/
    ```
---
