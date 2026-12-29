# SK Kennel Club

Website for SK Kennel Club, a Cane Corso breeder in Islamabad, Pakistan.

Sire: Tyson (imported from Russia) · Dam: Venom (imported from Italy)

## Files
- `index.html` — the whole website in one file (HTML, CSS and JavaScript).
- `videos/` — small 720p copies of the puppy reels for the site (about 2.5 MB each). The full-size reels for ads stay in `ads/reels/`.
- `tools/google-sheet.gs` — optional Google Sheet script that collects the feedback answers (see Feedback below).
- `blog/` — the guides: one page per guide, and `blog.css` for their look.

## Updating
- **Puppies:** edit the `pups` list in the script near the bottom of `index.html`. Set `st` to `Available`, `Reserved` or `Sold`.
- **WhatsApp:** change `WHATSAPP` (international format, no `+`).
- **Reels:** each puppy in the `pups` list has `reel`, a file in `videos/`. Remove it to hide that puppy's Reel button. To make a 720p copy of a new reel: `ffmpeg -i "ads/reels/Name reel.mp4" -vf scale=720:-2 -c:v libx264 -preset veryfast -crf 26 -pix_fmt yuv420p -movflags +faststart -an videos/name.mp4`
- **Guides (blog):** each guide is a page in `blog/`. To add one, copy a guide page, change its title, text and photo, and add a card for it under "From the kennel" in `index.html`. The guides have the WhatsApp number in their "Ask on WhatsApp" button too, so change it there as well if it ever changes.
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

## Feedback
- A **Feedback** tab on the right edge opens a small box: 1 to 5 paws, "What could be better?" and a name (optional). The puppy peeks over the box.
- 20 seconds after the page opens, a card asks "How did you hear about us?", once per phone. The answer is remembered on that phone and filled into the enquiry form.
- Until a Google Sheet is set up, feedback is sent on WhatsApp. To collect the answers in a sheet, follow the steps at the top of `tools/google-sheet.gs` and paste the web app URL into `SHEET_URL` in `index.html`. The sheet also counts where visitors heard about the club, in total and for this month.
- The site itself keeps only the "heard about us" answer, on the visitor's own phone. It saves no names or numbers.
