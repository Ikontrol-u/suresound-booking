# Sure Sound Entertainment – website and booking

Netlify publishes this repository automatically to https://suresoundentertainment.netlify.app

- `/` (`index.html`) – the website: events, about, photos & videos, reviews, Facebook / Instagram / WhatsApp, links to booking.
  Its photos, videos, reviews and links come live from the booking system (Website.gs in the Apps Script project).
- `/book` (`book.html`) – the booking form (the Google Apps Script web app) full screen, without the Google banner.
- `/admin` (`admin.html`) – Keith's website admin: upload photos & videos, add YouTube links, captions and order,
  social links, review links and the website wording. Sign in once with the private dashboard link.
- `/dashboard`, `/go`, `/review`, `/terms`, `/privacy` – as before.

The booking system itself (Google Sheet, calendar, emails) lives in the "Sure sound bookings" sheet → Extensions → Apps Script.
