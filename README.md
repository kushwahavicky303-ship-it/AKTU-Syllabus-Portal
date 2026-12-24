# AKTU Academic Hub

## Run locally
1. Extract the ZIP and open the `AKTU-Syllabus-Portal` folder in VS Code.
2. Install the "Live Server" extension, right-click `index.html`, choose **Open with Live Server**.
   (Or run `python -m http.server 5500` and open http://localhost:5500.)
Do not open the files by double-click: Firebase modules need a web server.

## Firebase setup (required for the counters)
1. Firebase console, project `aktu-syllabus-portal`.
2. Authentication > Sign-in method: Email/Password enabled.
3. Firestore Database > Rules: back up your current rules, then paste `firestore.rules` and Publish.
   The file replaces all rules, so merge in any other collections you use.
4. Authentication > Settings > Authorized domains: add your `*.netlify.app` domain.

Counters are stored in `stats/site` (`logins`, `users`) and start at 0. To include earlier accounts,
create that document in the console with a number field `users`.
The Firebase web `apiKey` in `js/firebase.js` is a public identifier; access is controlled by rules.
Never add a service-account key to this project.

## Deploy to Netlify
Netlify > Add new site > Deploy manually > drag the project folder. No build command.
(If you connect a Git repository, set publish directory to the folder containing `index.html`.)

## Adding content
- PDF: add the file under `pdfs/`, then replace that unit's "PDF Coming Soon" span with the links.
  Some entries such as `pdfs/engineering-chemistry` are empty files; delete one before creating a folder of that name.
- Hero photo: put a photo you have rights to in `images/`, then change `campus-hero.svg` in `css/hub.css`.

## Known limits
- The contact form posts to `http://localhost:8080/api/contact`; it works only with your local backend.
- Login protection on PDF buttons is in the browser only; PDF URLs are still public.
