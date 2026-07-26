<h1 align="center">FLOW ~ TASK TRACKER</h1>

<div align="center">
	<img src="https://capsule-render.vercel.app/api?type=waving&height=260&color=0:00E5FF,45:8A2BE2,75:FF2BD6,100:0077FF&text=FLOW%20~%20TASK%20TRACKER&fontColor=ffffff&fontSize=58&fontAlignY=38&desc=productivity%20systems%20online%20%7C%20future%20self%20loading&descAlignY=58&animation=fadeIn" alt="Task Tracker cyberpunk banner" width="100%" />
</div>

<div align="center">
	<a href="https://task-tracker-5338d4m4y-devcode03s-projects.vercel.app">
		<img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=700&size=24&pause=900&color=00E5FF&center=true&vCenter=true&width=900&lines=%3E+booting+daily+mission+control...;%3E+syncing+tasks+across+the+timeline...;%3E+calendar+heat+map+armed...;%3E+analytics+engine+online...;%3E+ship+the+day%2C+then+repeat+%E2%9A%A1" alt="Animated terminal typing text" />
	</a>
</div>

<div align="center">
	<a href="https://task-tracker-5338d4m4y-devcode03s-projects.vercel.app"><img alt="Live Demo" src="https://img.shields.io/badge/LIVE_DEMO-ONLINE-00E5FF?style=for-the-badge&logo=vercel&logoColor=white&labelColor=0B1020"></a>
	<img alt="Next.js" src="https://img.shields.io/badge/Next.js-16.2.7-000000?style=for-the-badge&logo=nextdotjs&logoColor=white&labelColor=0B1020">
	<img alt="React" src="https://img.shields.io/badge/React-19.2.4-61DAFB?style=for-the-badge&logo=react&logoColor=06111F&labelColor=0B1020">
	<img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white&labelColor=0B1020">
	<img alt="Supabase" src="https://img.shields.io/badge/Supabase-powered-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white&labelColor=0B1020">
	<img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white&labelColor=0B1020">
	<img alt="License" src="https://img.shields.io/badge/license-MIT-FF2BD6?style=for-the-badge&labelColor=0B1020">
</div>

<br />

<div align="center">
	<h3>⚡ A neon daily command center for tracking tasks, momentum, and week-by-week execution.</h3>
	<p><strong>Plan the day. Mark the wins. Watch the stats glow.</strong></p>
	<p>
		<a href="https://task-tracker-5338d4m4y-devcode03s-projects.vercel.app"><strong>🚀 Launch Live App</strong></a>
		·
		<a href="#-feature-grid">Features</a>
		·
		<a href="#-install--run-localhost">Install</a>
		·
		<a href="#-api-transmissions">API</a>
		·
		<a href="#-contributing-protocol">Contribute</a>
	</p>
</div>

```txt
╔══════════════════════════════════════════════════════════════════════╗
║  ACCESS NODE: TASK TRACKER                                           ║
║  STATUS: ONLINE                                                      ║
║  SIGNAL: CYAN / MAGENTA / ELECTRIC BLUE                              ║
║  DIRECTIVE: turn chaotic todo energy into visible daily momentum     ║
╚══════════════════════════════════════════════════════════════════════╝
```

<div align="center">
	<img src="https://img.shields.io/github/stars/devcode03/task-tracker?style=social" alt="GitHub stars" />
	<img src="https://img.shields.io/github/forks/devcode03/task-tracker?style=social" alt="GitHub forks" />
	<img src="https://img.shields.io/github/watchers/devcode03/task-tracker?style=social" alt="GitHub watchers" />
</div>

---

## 🌌 About The Project

**Task Tracker** is a full-stack productivity app built for people who like their day organized, their UI sharp, and their progress impossible to ignore. It gives every authenticated user a private task timeline with daily planning, calendar review, and weekly analytics.

It is not trying to be a bloated enterprise todo galaxy. It is focused: add tasks, complete them, fail them honestly, review the pattern, then come back stronger tomorrow. Clean signal. Low friction. No productivity cosplay. 💀

> [!TIP]
> This project is live on Vercel: **https://task-tracker-git-main-devcode03s-projects.vercel.app**

<div align="center">
	<img src="public/readme/hero-dashboard.png" alt="Flow task tracker today dashboard screenshot" width="30%" />
	<br />
	<sub>✨ Flow dashboard preview: today view, task status, progress ring, and bottom navigation.</sub>
</div>

---

## 🚀 Live Demo

<div align="center">
	<a href="https://task-tracker-5338d4m4y-devcode03s-projects.vercel.app">
		<img src="https://img.shields.io/badge/%E2%9A%A1_OPEN_THE_PORTAL-Task_Tracker_Live-FF2BD6?style=for-the-badge&logo=vercel&logoColor=white&labelColor=0B1020" alt="Open the live Task Tracker app" />
	</a>
</div>

```bash
> connection.establish("task-tracker")
> auth.gateway = "NextAuth + Supabase"
> mission = "complete today's tasks before the timeline collapses"
> status = "ready"
```

---

## 🔥 Feature Grid

| Module              | What It Does                                                           | Status    |
| ------------------- | ---------------------------------------------------------------------- | --------- |
| 🧠 Today View       | Create, delete, and mark daily tasks as pending, completed, or failed. | `ONLINE`  |
| 🗓️ Calendar View    | Jump through months and inspect task status by day.                    | `ONLINE`  |
| 📊 Weekly Analytics | View completed, failed, total tasks, rate, and day-by-day progress.    | `ONLINE`  |
| 🔐 Authentication   | Credentials + Google auth through NextAuth.                            | `SECURED` |
| 🛰️ Supabase Storage | Per-user task persistence with protected API routes.                   | `SYNCED`  |
| ⚡ Optimistic UI    | Fast local updates with rollback when requests fail.                   | `ACTIVE`  |
| 📱 Responsive UX    | Built for quick daily use across modern screens.                       | `READY`   |

<details>
<summary><strong>💻 Terminal-style feature dump</strong></summary>

```txt
[core/today]       add_task ............. OK
[core/today]       delete_task .......... OK
[core/status]      pending/completed/fail OK
[core/calendar]    monthly_scan ......... OK
[core/stats]       weekly_chart ......... OK
[auth/session]     jwt_strategy ......... OK
[db/supabase]      user_isolation ....... OK
```

</details>

---

## 🛸 Tech Stack

<div align="center">
	<img src="https://skillicons.dev/icons?i=next,react,typescript,tailwind,supabase,vercel,git,github" alt="Tech stack icons" />
</div>

| Layer            | Technology                                   |
| ---------------- | -------------------------------------------- |
| Framework        | Next.js `16.2.7`                             |
| UI Runtime       | React `19.2.4` + React DOM                   |
| Language         | TypeScript `5`                               |
| Styling          | Tailwind CSS `4`                             |
| Auth             | NextAuth `5 beta`, Credentials, Google OAuth |
| Database         | Supabase + `@supabase/supabase-js`           |
| Charts           | Recharts                                     |
| Password Hashing | bcryptjs                                     |
| Deployment       | Vercel                                       |
| Linting          | ESLint `9` + Next config                     |

---

## 🧬 Folder Structure

```txt
task-tracker/
├─ public/
├─ src/
│  ├─ app/
│  │  ├─ api/
│  │  │  ├─ auth/
│  │  │  │  ├─ [...nextauth]/route.ts
│  │  │  │  └─ signup/route.ts
│  │  │  └─ tasks/route.ts
│  │  ├─ auth/
│  │  ├─ calendar/
│  │  ├─ header/
│  │  ├─ stats/
│  │  └─ today/
│  ├─ components/
│  │  ├─ auth/
│  │  ├─ layout/
│  │  ├─ stats/
│  │  ├─ tasks/
│  │  └─ ui/
│  ├─ context/
│  │  └─ TaskContext.tsx
│  ├─ lib/
│  │  ├─ auth-helpers.ts
│  │  ├─ supabase.ts
│  │  ├─ types.ts
│  │  └─ utils.ts
│  ├─ types/
│  ├─ auth.ts
│  └─ proxy.ts
├─ eslint.config.mjs
├─ next.config.ts
├─ package.json
├─ postcss.config.mjs
└─ tsconfig.json
```

---

## ⚙️ Install & Run Localhost

### 1. Clone the repo

```bash
git clone https://github.com/devcode03/task-tracker.git
cd task-tracker
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL="your-supabase-project-url"
SUPABASE_SERVICE_ROLE_KEY="your-supabase-service-role-key"
AUTH_SECRET="your-nextauth-secret"
AUTH_GOOGLE_ID="your-google-oauth-client-id"
AUTH_GOOGLE_SECRET="your-google-oauth-client-secret"
```

> [!WARNING]
> Never commit `.env.local`. The Supabase service role key has serious power. Treat it like a production credential, not a sticky note.

### 4. Start the dev server

```bash
npm run dev
```

### 5. Build for production

```bash
npm run build
npm run start
```

### 6. Lint the project

```bash
npm run lint
```

---

## 🎮 Usage

```txt
1. Sign up or sign in.
2. Land on /today.
3. Add the tasks that matter now.
4. Mark tasks completed when shipped.
5. Mark tasks failed when the day wins. Honest data > fake streaks.
6. Open /calendar to review previous days.
7. Open /stats to inspect weekly execution.
```

<details>
<summary><strong>⚡ Recommended flow</strong></summary>

| Time    | Move                                                 |
| ------- | ---------------------------------------------------- |
| Morning | Add the tasks that define a successful day.          |
| Midday  | Update status before context switching.              |
| Evening | Close the loop: completed, failed, or still pending. |
| Weekly  | Review analytics and adjust the system.              |

</details>

---

## 🖼️ Screenshots Gallery

<div align="center">
	<table>
		<tr>
			<td align="center"><img src="public/readme/today.png" alt="Flow today task dashboard screenshot" width="100%" /></td>
			<td align="center"><img src="public/readme/calendar.png" alt="Flow calendar timeline screenshot" width="100%" /></td>
		</tr>
		<tr>
			<td align="center"><strong>Today Command Deck</strong></td>
			<td align="center"><strong>Calendar Timeline</strong></td>
		</tr>
		<tr>
			<td align="center"><img src="public/readme/stats.png" alt="Flow weekly analytics screenshot" width="100%" /></td>
			<td align="center"><img src="public/readme/auth.png" alt="Flow sign in screen screenshot" width="100%" /></td>
		</tr>
		<tr>
			<td align="center"><strong>Weekly Analytics</strong></td>
			<td align="center"><strong>Auth Gateway</strong></td>
		</tr>
	</table>
</div>

---

## 🧠 Architecture Diagram

```mermaid
flowchart TD
		User["👤 User"] --> UI["⚡ Next.js App Router UI"]
		UI --> Session["🔐 NextAuth Session"]
		Session --> Provider["🧠 TaskStoreProvider"]
		Provider --> API["/api/tasks"]
		UI --> AuthPages["/auth/signin + /auth/signup"]
		AuthPages --> AuthAPI["/api/auth/signup"]
		AuthAPI --> Hash["bcryptjs password hashing"]
		API --> Guard["Session ownership guard"]
		Guard --> Supabase["🛰️ Supabase tasks table"]
		AuthAPI --> Users["next_auth.users"]
		NextAuth["NextAuth route handler"] --> Users
		NextAuth --> Google["Google OAuth"]
		NextAuth --> Credentials["Credentials provider"]
```

---

## 🔄 Workflow Diagram

```mermaid
sequenceDiagram
		participant U as User
		participant C as Client UI
		participant T as Task Context
		participant A as API Route
		participant S as Supabase

		U->>C: Add / edit / mark / delete task
		C->>T: Trigger optimistic update
		T->>A: Send authenticated request
		A->>A: Validate session + user ownership
		A->>S: Persist task mutation
		S-->>A: Return result
		A-->>T: success or error
		alt success
				T-->>C: Keep local state
		else request failed
				T-->>C: Roll back optimistic change
		end
```

---

## 📡 API Transmissions

### `GET /api/tasks?userId=:userId`

Fetches all tasks for the authenticated user, grouped by `day_key`.

```json
{
  "data": {
    "2026-07-26": [
      {
        "id": "task_id",
        "text": "Ship the README",
        "status": "completed"
      }
    ]
  }
}
```

### `POST /api/tasks`

Creates a new task for a day.

```json
{
  "userId": "user_id",
  "dayKey": "2026-07-26",
  "task": {
    "id": "task_id",
    "text": "Build the future",
    "status": "pending"
  }
}
```

### `PATCH /api/tasks`

Updates a task status.

```json
{
  "id": "task_id",
  "updates": {
    "status": "completed"
  }
}
```

### `DELETE /api/tasks`

Deletes a task owned by the current session user.

```json
{
  "id": "task_id"
}
```

### `POST /api/auth/signup`

Creates a credentials-based user account.

```json
{
  "name": "Neo Planner",
  "email": "neo@example.com",
  "password": "minimum-8-chars"
}
```

> [!IMPORTANT]
> Protected task routes verify the active session and reject unauthorized or cross-user access. The task layer is built around user-owned data, not public chaos mode.

---

## 🧭 Roadmap

- [x] Daily task creation
- [x] Task status tracking
- [x] Calendar review
- [x] Weekly analytics
- [x] Credentials authentication
- [x] Google authentication
- [ ] Drag-and-drop task ordering
- [ ] Recurring tasks
- [ ] Push/email reminders
- [ ] Streak and consistency engine
- [ ] Team/shared boards
- [ ] Export data to CSV/JSON
- [ ] PWA offline mode

---

## 🧩 Contributing Protocol

Pull requests are welcome. Keep the signal clean and the changes intentional.

```bash
# 1. Fork the repository
# 2. Create a feature branch
git checkout -b feat/neon-upgrade

# 3. Make changes
# 4. Run checks
npm run lint
npm run build

# 5. Commit and open a PR
git commit -m "feat: add neon upgrade"
```

### Contribution Checklist

- [ ] The change has a clear purpose.
- [ ] UI changes are responsive.
- [ ] Auth/data access rules remain protected.
- [ ] New logic is typed.
- [ ] Lint/build checks pass.
- [ ] Screenshots or GIFs are included for visual changes.

> [!NOTE]
> Good PRs explain the problem, the fix, and the tradeoff. Main-character commits are fine; mysterious commits are not.

---

## ❓ FAQ

<details>
<summary><strong>Does Task Tracker require an account?</strong></summary>

Yes. Tasks are stored per user, and the task API requires an authenticated session.

</details>

<details>
<summary><strong>What auth providers are supported?</strong></summary>

The app currently supports credentials login and Google OAuth through NextAuth.

</details>

<details>
<summary><strong>Where is the data stored?</strong></summary>

Task data and auth user records are stored in Supabase.

</details>

<details>
<summary><strong>Can I deploy this to Vercel?</strong></summary>

Yes. Add the required environment variables to the Vercel project, connect Supabase, and deploy.

</details>

<details>
<summary><strong>Is this production-ready?</strong></summary>

It has a strong foundation: protected API routes, auth, validation, and persistence. Before serious production use, add tests, monitoring, database policies/migrations documentation, and a real license file.

</details>

---

## 📜 License

This project is released under the **MIT License**.

```txt
MIT License // open-source signal detected // build freely, credit kindly
```

---

## 💜 Support

If this project helped you, drop a star. It feeds the algorithmic void and tells future visitors this repo is worth opening. ✨

<div align="center">
	<a href="https://github.com/devcode03/task-tracker/stargazers">
		<img src="https://img.shields.io/badge/%E2%AD%90_STAR_THIS_REPO-00E5FF?style=for-the-badge&labelColor=0B1020" alt="Star this repository" />
	</a>
	<a href="https://github.com/devcode03/task-tracker/issues">
		<img src="https://img.shields.io/badge/REPORT_AN_ISSUE-FF2BD6?style=for-the-badge&labelColor=0B1020" alt="Report an issue" />
	</a>
</div>

---

## 🔗 Connect With Me

<div align="center">
	<a href="https://github.com/devcode03"><img src="https://img.shields.io/badge/GitHub-0B1020?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" /></a>
</div>

---

<div align="center">
	<img src="https://capsule-render.vercel.app/api?type=waving&height=160&section=footer&color=0:0077FF,35:8A2BE2,70:FF2BD6,100:00E5FF" alt="Cyberpunk footer wave" width="100%" />
</div>

<div align="center">
	<h3>💻 “The future is just a backlog with better lighting.” ⚡</h3>
	<p><strong>Star the repo, launch the app, and make today less theoretical.</strong></p>
	<p>╾─────────────── 𓆩⚡𓆪 ───────────────╼</p>
</div>
