# nexcon-website

Redesign of https://www.nexcon.co.in/ (Next.js + Framer Motion, static export).

    npm install
    npm run dev      # preview at http://localhost:3000
    npm run build    # static site in out/

Wording is in `components/content.js`.

## First screen (the student's room)
`components/StudentRoom.jsx` loads the scene in `components/room/` (three.js). The still room and the campuses are
pre-rendered pictures in `public/images/room/`; only what moves is drawn live. The pictures only fit the camera and
positions in `components/room/layout.js`, so changing those means rendering the pictures again.
The universities are listed in `components/room/campuses.js`, the books in `components/room/books.js`.

## Before launch
- Replace photo placeholders (`Picture` accepts `src` and `alt`) and the text logo.
- Replace placeholder case studies; check testimonial wording and permissions.
- Connect the contact form to a form service (it currently opens the visitor's email app).
- Add newsletter signup, privacy policy page and social links if wanted.
