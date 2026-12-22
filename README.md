# Bhavishya Badri Inn — Website

A single-page static website for Bhavishya Badri Inn, Joshimath (Uttarakhand).
No build step, no dependencies — pure HTML, CSS and vanilla JavaScript.

## Run it
Just open `index.html` in any browser. To preview with a local server:

```bash
python -m http.server 8000   # then visit http://localhost:8000
```

## Structure
```
index.html              Page markup (all sections)
assets/css/styles.css   Theme & responsive styles
assets/js/main.js       Nav, scroll reveal, gallery lightbox, WhatsApp booking
assets/img/
  exterior/             Hotel building & mountain panoramas
  deluxe/               Deluxe rooms, views, family room, bathrooms
  standard/             Standard rooms
```

## Things you'll likely want to edit
- **Phone / WhatsApp** — number `+91 89798 80271` appears in `index.html`
  (`tel:` and `wa.me/918979880271` links) and as `WHATSAPP` at the top of
  `assets/js/main.js`. Change it in both places.
- **Room tariffs** — currently shown as “Tariff on request”. To display prices,
  edit the `.room__price` text in the Rooms section of `index.html`.
- **Map** — the Google Maps embed in the Location section uses the coordinates
  you provided (30.482017, 79.667751).
- **Text & distances** — nearby-attraction distances are approximate; adjust in
  the “What's nearby” section as needed.

## Booking form
The form doesn't need a server — on submit it composes the guest's details into
a WhatsApp message to the inn's number. For email instead, wire the form to a
service like Formspree or a `mailto:` action.

## Deploy
The folder is a git repo and fully static — it can go straight to GitHub Pages,
Netlify, Vercel, or Hostinger. Push the folder; `index.html` is the entry point.
