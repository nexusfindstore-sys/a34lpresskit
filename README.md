# A34L — Official DJ Press Kit

A responsive single-page press kit built with plain HTML, CSS and JavaScript. No build step, framework or server-side form service is required.

## Preview

Open `index.html` in a browser. For local testing, a simple static server can be used, for example:

```sh
python -m http.server 8000
```

Then visit `http://localhost:8000` from this folder.

## Editing content

- **Biography and rider copy:** edit the relevant text in `index.html`.
- **Artist details and music embeds:** edit `site-config.js`. Keep embed values empty until official player URLs are available. Add the provider's actual embed URL to `soundcloudEmbed`, `spotifyEmbed` or `youtubeEmbed` to replace the placeholder.
- **Photos:** replace files under `assets/` with your own updated images, keeping the filenames or updating the image paths in `index.html` and `styles.css`.
- **Colors and layout:** edit the CSS variables at the top of `styles.css`.

## Booking form

The enquiry form validates the visitor's name, email and message, then opens their default email application with the details pre-filled for `a34lmusic@gmail.com`. It does not silently submit or store personal information. To receive enquiries without requiring a visitor's email application, connect the form to a trusted form backend before publishing.

## Included photos

The images in `assets/` are local copies of the artist photos found in the supplied Downloads folder. They are used only for the A34L page; the JHAXEY reference artwork is not included as a site asset.
