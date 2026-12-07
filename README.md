[README.md](https://github.com/user-attachments/files/35994931/README.md)
# BAC Libre — From Zero to Success

A dependency-free static starter for a Moroccan Baccalauréat Libre study companion.

## Run locally
Open `index.html` in a browser, or serve this folder with any static HTTP server.

## Add verified subjects
Edit `data.js` and add subject objects to `BAC.subjects`. Each subject can contain:
- `id`, `name`, `icon`, `description`
- `lessons`: objects with `id`, `title`, and `content` (HTML string)
- `quizzes`, `exercises`, `papers`, `revision`

Use `modules/subject-template.js` as a structural reference. Do not fill it with guessed curriculum information.

## AI integration
The tutor screen is deliberately marked as not connected. A secure backend is required for AI calls and document research. Never put a private API key in `app.js` or any public static file.

## Important
No Moroccan curriculum, exam paper, coefficient, date, answer key or subject list has been fabricated in this starter. Add these from the official documents supplied by the project owner.
