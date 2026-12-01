# PawFect Haven: Pet Shop and Grooming Services

**Subject:** Web Development | **Theme:** Custom (Pet Shop and Grooming Services, needs instructor approval; closest listed theme is E-Commerce / Beauty and Wellness)

## Description
A responsive, multi-page website for an online pet shop that also takes grooming appointment requests. Built with plain HTML, CSS and JavaScript. No backend or database.

## Pages
Home, About, Shop (products), Grooming (service details + price calculator), Book & Contact, Log in, Sign up, Forgot password.

## JavaScript features
1. Login validation with success and error messages (demo: `demo@pawfect.com` / `Paw12345`)
2. Sign up validation incl. password matching, show/hide password
3. Forgot password email validation and simulated recovery
4. Shopping cart with live total computation and `confirm()` checkout
5. Product search, category filter and sorting
6. Grooming price calculator
7. Booking form validation, welcome toast on load, live date and time

## Local database, orders and admin
Data is saved in the browser (`localStorage`): users, products, orders and bookings.
- Customer: log in, add to cart, enter delivery address, check out. The order is **Pending** until the admin accepts it, then a printable **receipt** appears in *My Orders*.
- Admin (`admin@pawfect.com` / `Admin123`): accept or decline orders and bookings; add, edit and delete products with a photo **Image link (URL)**.
- Because localStorage is per browser, test customer and admin in the same browser (log out and in).

## How to run
Open `index.html` in a browser, or run `npx serve .`. To deploy: drag this folder into Netlify Drop, or run `vercel` inside it (no build step).

Accounts live in sessionStorage for demonstration only. Do not use real passwords.
