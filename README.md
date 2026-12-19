# Birthday Surprise Website (React + Vite)

## Run on your computer
```
npm install
npm run dev        # opens http://localhost:5173
```

## Put it live with Vercel

Vercel detects Vite automatically (Build: `npm run build`, Output: `dist`). Unzip this folder first, then use ONE of these:

**Option A: Vercel website (easiest, via GitHub)**
1. Create a new GitHub repository and upload everything in this folder (not the zip itself).
2. Go to https://vercel.com/new, sign in, and import that repository.
3. Framework Preset should say **Vite**. Leave the settings as they are and click **Deploy**.
4. In about a minute you get a live link like `https://your-project.vercel.app`.

**Option B: Vercel CLI (no GitHub needed)**
```
npm install -g vercel
cd birthday-surprise
vercel            # log in, press Enter for the defaults
vercel --prod     # publishes the final live link
```

## Where to change things
- Letter text: `src/components/BirthdayLetter.jsx` (the `LETTER` list at the top)
- Gift message: `src/components/BirthdayGift.jsx` (`GIFT` at the top)
- Hero photos: replace `src/assets/hero-left.webp` and `src/assets/hero-right.webp`
- Song: replace `src/assets/song.mp3` (keep the same file name)
- Memory card photos: `src/components/MemoryCollage.jsx` (`PHOTOS`); cards without a photo show an illustration
- Colours and fonts: `src/styles/global.css`

Note: browsers only start music after a first tap or click, so the song begins on the visitor's first tap (there is a play/pause button at the bottom right).
