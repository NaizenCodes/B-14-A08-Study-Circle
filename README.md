# StudyCircle — Community Learning Groups

**Live Site:** [https://study-circle-rosy.vercel.app] (https://study-circle-rosy.vercel.app)

StudyCircle is a full-stack community learning platform where students and learners can create, discover, and join local study groups to collaborate and grow together.

---

## Key Features

- **User Authentication:**
  - **Email & Password Registration/Login:** Full user registration (with Name, Email, Photo-URL, and strict password validation) and secure email/password login powered by Better Auth.
  - **Google OAuth Login:** One-click sign-in and registration using Google.
- **Full CRUD Operations:**
  - **Create:** Authenticated users can start new study groups with custom topics, descriptions, locations, and member limits.
  - **Read:** Browse all available community groups on the home and "All Groups" pages, and view detailed group information.
  - **Update:** Group creators can edit and update their existing study group details anytime.
  - **Delete:** Group creators can remove their study groups with confirmation prompts.
- **Responsive & Accessible UI:** Clean, mobile-first interface built with Tailwind CSS and DaisyUI, featuring toast feedback and dark/light theme toggling.

---

## Tech Stack

- **Frontend:** Next.js (App Router), React, TypeScript, Tailwind CSS, DaisyUI, React Hot Toast
- **Authentication:** Better Auth (Email & Password + Google OAuth, JWT Plugin)
- **Backend & Database:** Node.js, Express REST API, MongoDB
- **Deployment:** Vercel

---

## Getting Started (Local Setup)

### 1. Clone the Repository
```bash
git clone https://github.com
cd your-repo-name
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Create a `.env.local` file in the root directory and add the following variables:

```env
MONGODB_URI=your_mongodb_connection_string
BETTER_AUTH_URL=http://localhost:3000
BETTER_AUTH_SECRET=your_32_character_random_secret
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
NEXT_PUBLIC_API_URL=https://vercel.app
```

### 4. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

---

## Future Roadmap

- [ ] **GitHub OAuth Login:** Add social login credentials with GitHub alongside Email/Password and Google authentication.
- [ ] **Real-Time Group Chat:** Enable live messaging inside study circles.
- [ ] **Email Notifications:** Notify members when new sessions are scheduled.

---

## Author
