# SK Kennel Club

Website for SK Kennel Club, a Cane Corso breeder in Islamabad, Pakistan.

Sire: Tyson (imported from Russia) · Dam: Venom (imported from Italy)

## Files
- `index.html` — the whole website in one file (HTML, CSS and JavaScript).

## Updating
- **Puppies:** edit the `pups` list in the script near the bottom of `index.html`. Set `st` to `Available`, `Reserved` or `Sold`.
- **WhatsApp:** change `WHATSAPP` (international format, no `+`).
- **Photos:** add images to an `images/` folder and replace the placeholder blocks.

## Hosting
Can be hosted free on GitHub Pages (Settings → Pages → Deploy from branch `main`), Netlify or Vercel, then connected to your own domain.

## Photo style (Arisa Mori)
Every dog photo on the site gets the same treatment:
- **Subject centred** in the frame (face and eyes in the middle, paws kept where possible).
- **Light background blur only** (gentle portrait look, background still recognisable — not heavy).
- Stickers, captions and Snapchat bars removed or cropped out.
- Parents and puppies: vertical 3:4 (900×1200). Litter photo: 1200×1109. Saved in `images/` as progressive JPG, ~100–150 KB.

## Motion
- Splash screen once per visit (tap to skip), scroll animations, and a floating WhatsApp button. All inline CSS and JavaScript, no libraries.
- Phones with "Reduce motion" turned on get no splash and no animations.
- The enquiry form asks "How did you hear about us?" and adds the answer to the WhatsApp message.
- **Puppy mascot:** a small cartoon puppy (an original drawing, blue coat, red collar). It sits beside the crest on the splash, peeks over the WhatsApp button, sleeps in the footer and hops when an enquiry is ready. It is drawn in code (`pupSVG` near the top of `index.html`), so it is easy to change.
- Once per visit a bubble says how many puppies are still available (it counts the `st` values in the `pups` list), and hides after 7 seconds or with ×.
