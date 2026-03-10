# Skill Course Marketplace

A simple **Coursera/Udemy-style Skill Course Marketplace** built using **HTML, CSS, and JavaScript only**.  
It is intentionally designed to be **automation-testing friendly** using tools like Selenium, Cypress, and Playwright.

## Features

- **User Registration & Login**
  - Registration with full name, email, and password.
  - Credentials stored in `localStorage` (no backend required).
  - Login session stored using `localStorage` so the user stays logged in per browser.

- **Dashboard**
  - Displays a personalized welcome message with user name.
  - Shows the list of **enrolled courses** for the logged-in user.
  - Button to **browse more courses**.
  - Logout button that clears the current session.

- **Courses Marketplace**
  - At least **40 real-market style courses** across categories:
    - Programming
    - Data Science & AI
    - Cybersecurity
    - Cloud Computing
    - Design
    - Business & Management
    - Marketing
    - Other Skills
  - Each course card includes:
    - Title
    - Short description
    - Duration
    - Rating
    - Price
    - Enroll button
  - **Search bar** to filter by course title.
  - **Category dropdown** to filter by category.

- **Enrollment & Payment Flow**
  1. User visits **Courses** page.
  2. Clicks **Enroll** on a course (stores selected course in `localStorage`).
  3. Redirects to **Payment** page (fake gateway).
  4. User fills in:
     - Card Number
     - Card Holder Name
     - Expiry Date
     - CVV
  5. On clicking **Pay Now**:
     - Shows `Processing Payment...` message.
     - After 2 seconds, user is redirected to **Success** page.
  6. Success page shows:
     - `"Payment Successful. You are now enrolled in the course."`
     - Displays enrolled course name.
     - **Go to Dashboard** button to navigate to the dashboard.
  7. The course is added to the logged-in user's `enrolledCourses` list and shown on the dashboard.

- **UI / UX**
  - Minimal, clean layout inspired by Coursera/Udemy.
  - **Navbar**, **course cards grid**, **forms**, **buttons**, and **footer** implemented with plain CSS.
  - Responsive layout for desktop and smaller screens.

## Project Structure

```text
Skill Course Marketplace/
├── index.html         # Home page with hero + featured courses
├── login.html         # User login
├── register.html      # User registration
├── dashboard.html     # User dashboard with enrolled courses
├── courses.html       # Course marketplace (search + filter + enroll)
├── payment.html       # Fake payment gateway
├── success.html       # Payment success + go-to-dashboard
│
├── css/
│   └── style.css      # Shared styles for all pages
│
└── js/
    ├── auth.js        # localStorage-based auth + helpers
    ├── courses.js     # course list, search, filter, enroll
    ├── payment.js     # fake payment processing flow
    └── dashboard.js   # dashboard rendering of enrolled courses
```

## localStorage Keys

- `sc_users`  
  - Array of user objects: `{ name, email, password, enrolledCourses: [] }`
- `sc_current_user_email`  
  - Email of the currently logged-in user.
- `selectedCourse`  
  - Object for the course being enrolled: `{ id, title, category, price }`.

## Automation Testing IDs

These IDs are added to support stable selectors for automated tests:

- **Login page**
  - `login-email`
  - `login-password`
  - `login-btn`

- **Register page**
  - `register-name`
  - `register-email`
  - `register-password`
  - `register-btn`

- **Courses page**
  - `search-course`
  - `category-filter`
  - `course-enroll-btn` (shared id on all enroll buttons)

- **Payment page**
  - `card-number`
  - `card-name`
  - `card-expiry`
  - `card-cvv`
  - `pay-btn`

- **Success page**
  - `success-message`

These IDs make it easy to write selectors in Selenium (`By.id`), Cypress (`cy.get('#login-email')`), or Playwright (`page.locator('#pay-btn')`).

## How to Run

1. Open the project folder in any static web server or simply double-click `index.html` to open it in a browser.
2. Typical flow to test:
   - Go to **Register** page and create a new user.
   - Go to **Login** page and log in with that user.
   - From the **Dashboard** or navbar, open the **Courses** page.
   - Use **search** and **category filter** to find a course.
   - Click **Enroll** on a course → redirected to **Payment**.
   - Fill in fake card details and click **Pay Now**.
   - See **Success** page message and go to **Dashboard**.
   - Confirm that the selected course appears in the **enrolled courses** list.

## Notes

- There is **no backend** and **no real payment processing** – everything is stored in `localStorage` and purely for demo/testing purposes.
- To reset the app state, clear browser **Local Storage** for the site (via DevTools) or use a private/incognito window.

