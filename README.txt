GANESH'S BIRTHDAY WEBSITE
=========================

FILES
- index.html  : all website sections and content
- style.css   : colours, layout, scrapbook look and responsive styling
- script.js   : page navigation, working password keypad, gift cards, photo previews and YouTube music player

HOW TO OPEN
1. Keep all three files in the same folder.
2. Double-click index.html to open it in Chrome, Edge, Firefox or Safari.
3. Enter 2003 on the keypad to unlock the surprise.
4. Click “Play our song” in the top bar to open the embedded YouTube song player.
   Close the player to stop playback.
5. Click the photo placeholders to preview your own photos.

HOW TO PERSONALISE
- Change the password in script.js: const CORRECT_PASSWORD = '2003';
- Edit the wording directly in index.html.
- To add permanent photos to the published website, create an images folder,
  put your photos inside it, and replace the photo upload placeholders with
  <img src="images/your-photo.jpg" alt="Our memory">.
- The top-bar music button embeds the YouTube video supplied for this birthday site.
  If YouTube disables embedding for that video, use the “Open song on YouTube” link in the player.

PUBLISH
You can upload the three files (and any images/audio you add) to a static host
such as GitHub Pages, Netlify or Cloudflare Pages. Keep the folder structure.

NOTES
- The password check is client-side. It is a fun surprise gate, not secure authentication.
- Photo previews selected through the file picker are temporary browser previews.
  For a shareable website, include image files in the website folder.
- The song is streamed from YouTube; the project does not download or redistribute its audio.
- Google Fonts need an internet connection; system fallback fonts are included.
