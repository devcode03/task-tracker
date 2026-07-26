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
		<a href="#-screenshots-gallery">Screenshots</a>
		·
		<a href="#-quick-start">Quick Start</a>
		·
		<a href="#-roadmap">Roadmap</a>
	</p>
</div>

<div align="center">
	<img src="https://img.shields.io/github/stars/devcode03/task-tracker?style=social" alt="GitHub stars" />
	<img src="https://img.shields.io/github/forks/devcode03/task-tracker?style=social" alt="GitHub forks" />
	<img src="https://img.shields.io/github/watchers/devcode03/task-tracker?style=social" alt="GitHub watchers" />
</div>

---

## 🌌 About The Project

**Flow** is a full-stack task tracker for daily planning, calendar review, and weekly analytics. It keeps the loop simple: add tasks, mark the wins, track what slipped, and use the data to plan better tomorrow.

> [!TIP]
> This project is live on Vercel: **https://task-tracker-git-main-devcode03s-projects.vercel.app**

<div align="center">
	<img src="public/readme/hero-dashboard.png" alt="Flow task tracker today dashboard screenshot" width="30%" />
	<br />
	<sub>✨ Flow dashboard preview: today view, task status, progress ring, and bottom navigation.</sub>
</div>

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

---

## 🛸 Tech Stack

<div align="center">
	<img src="https://skillicons.dev/icons?i=next,react,typescript,tailwind,supabase,vercel,git,github" alt="Next.js, React, TypeScript, Tailwind CSS, Supabase, Vercel, Git, and GitHub icons" />
</div>

---

## ⚙️ Quick Start

```bash
git clone https://github.com/devcode03/task-tracker.git
cd task-tracker
npm install
npm run dev
```

Create `.env.local` in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL="your-supabase-project-url"
SUPABASE_SERVICE_ROLE_KEY="your-supabase-service-role-key"
AUTH_SECRET="your-nextauth-secret"
AUTH_GOOGLE_ID="your-google-oauth-client-id"
AUTH_GOOGLE_SECRET="your-google-oauth-client-secret"
```

> [!WARNING]
> Never commit `.env.local`. The Supabase service role key has serious power. Treat it like a production credential, not a sticky note.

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

## 📡 API

| Route                           | Purpose                                        |
| ------------------------------- | ---------------------------------------------- |
| `GET /api/tasks?userId=:userId` | Fetch authenticated user tasks grouped by day. |
| `POST /api/tasks`               | Create a task for a selected day.              |
| `PATCH /api/tasks`              | Update task status.                            |
| `DELETE /api/tasks`             | Delete a task owned by the current user.       |
| `POST /api/auth/signup`         | Create a credentials-based account.            |

Protected routes require a valid session and enforce user ownership.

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
- [ ] PWA offline mode

---

## 🧩 Contributing

Pull requests are welcome. Keep changes focused, typed, and tested with the project scripts.

```bash
git checkout -b feat/your-feature
npm run lint
npm run build
```

---

## 📜 License

This project is released under the **MIT License**.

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
