# For Priti, With All My Love

A personal birthday surprise website from Omkar to Priti.

## Run locally

```bash
npm install
npm run dev
```

## Replace the photos

1. Prepare the photographs.
2. Name them `photo1.jpg` through `photo11.jpg`.
3. Place them in `public/images/`, replacing the current files.
4. Keep the same filenames, or update the `src` paths in `src/data/birthdayData.js`.
5. Edit each photo caption in the same file.

If a photo is missing, the gallery shows a gentle placeholder instead of a broken image.

## Change the birthday letter

Open `src/data/birthdayData.js` and edit `letter.body`.

## Add romantic instrumental music

1. Use a licensed or royalty-free MP3.
2. Save it in `public/music/`.
3. Update `musicSrc` in `src/data/birthdayData.js` to match the filename.

If the music file is missing, the website still works.

## Edit captions and the timeline

All names, captions, reasons, letter text, surprise message, and timeline entries live in `src/data/birthdayData.js`.

The journey section is hidden until real dates and stories are added in `src/data/birthdayData.js`.

## Deploy to Vercel

1. Push this project to GitHub.
2. Go to [https://vercel.com](https://vercel.com) and import the repository.
3. Framework preset: Vite.
4. Build command: `npm run build`
5. Output directory: `dist`
6. Deploy.

You can also run:

```bash
npm run build
npx vercel
```
