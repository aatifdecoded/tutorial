# Tutoring Firebase Portal

This workspace contains a split-page Firebase tutoring portal with separate student and admin dashboards. The app uses Firebase Auth (email/password), Firestore, and YouTube embeds. It's a client-only app (no backend) and is intended for small deployments using Firebase free tier.

Files:
- `index.html` — login gateway and auth redirect for students/admins.
- `student.html` — student dashboard with library, watched progress, doubts, and profile.
- `admin.html` — admin dashboard with video, student, announcement, and admin management.
- `app.js` — shared Firebase helpers and UI utilities.
- `firestore.rules` — suggested Firestore security rules implementing the required role restrictions.

Important notes:
- No sign-up UI is shown. Admins must create Auth users via Firebase Console or Admin SDK. The front-end lets admins create and manage Firestore user profiles for students, but Auth accounts and passwords still must be created via Console/SDK.
- The app now uses a shared `app.js` Firebase helper so login, student, and admin pages use the same project config and profile logic.
- Admins can now perform bulk actions in the dashboard: delete multiple videos and suspend/unsuspend multiple students at once.
- SUPER ADMIN UID is protected and hardcoded: `1ffJTSdoNsgcQOxtmyHvFenJcNu2`.

Quick start (local testing):
1. Serve the folder (any static server). Example using Python:

```bash
# from inside this folder
python -m http.server 5500
# then open http://localhost:5500/index.html
```

2. Configure Firebase:
- The `index.html` already contains the provided Firebase config. Ensure that project `tutor-c0f7d` exists and Firestore rules are deployed.

3. Deploy Firestore rules:
- Using Firebase CLI (installed & login required):

```bash
firebase init firestore
# copy rules from firestore.rules
firebase deploy --only firestore:rules
```

4. Authentication & users:
- Use Firebase Console or Admin SDK to create Auth users (email/password) for admins and students.
- For each created user, create a Firestore doc in `users/{uid}` with fields: `name`, `email`, `role` (`student`|`admin`|`superadmin`), `class` (for students), `createdAt`, `createdBy`.
- The app requires a Firestore user document to exist for any Auth user to access the portal.

Firestore rules caveats:
- Rules are strict. Admin-level actions are expected to be performed only by accounts with `role: 'admin'` in Firestore or by the superadmin UID.
- Creating/deleting Auth users must be done via Admin SDK or Console — client-side cannot create Auth users with elevated privileges.

If you'd like, I can:
- Add more UI for CSV bulk upload handling (requires Admin SDK server support).
- Expand admin features (edit video form, edit student form) inside the single-file app.
- Deploy a minimal Firebase Hosting setup (`firebase.json`) and offer a one-click deploy guide.

