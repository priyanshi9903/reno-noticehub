# Reno NoticeHub

A modern campus notice management application built using Next.js, Prisma, TiDB Cloud and Tailwind CSS.

## Live Demo

Vercel:
<https://reno-noticehub.vercel.app/>

## GitHub Repository

<https://github.com/priyanshi9903/reno-noticehub>

---

## Features

- Create notices
- Edit notices
- Delete notices with confirmation
- Search notices
- Publish Date support
- Category selection
- Priority selection
- Urgent notices displayed first
- Server-side validation
- Responsive UI
- Hosted on Vercel
- Database hosted on TiDB Cloud

---

## Tech Stack

- Next.js (Pages Router)
- Prisma ORM
- TiDB Cloud (MySQL)
- Tailwind CSS
- JavaScript

---

## How to Run Locally

### Clone repository

```bash
git clone <https://github.com/priyanshi9903/reno-noticehub.git>
```

### Install dependencies

```bash
npm install
```

### Create a .env file

```env
DATABASE_URL="mysql://username:password@host/database"
```

### Generate Prisma Client

```bash
npx prisma generate
```

### Start development server

```bash
npm run dev
```

Open:

```
http://localhost:3000
```

---

## One Thing I Would Improve

With more time, I would implement authentication and role-based access so only authorized administrators can create, edit, and delete notices.

---

## AI Usage

AI was used as a development assistant to:

- Discuss implementation approaches
- Debug React and Prisma issues
- Improve the UI design
- Refine validation logic
- Review code and deployment steps

All implementation decisions, testing, debugging, and final integration were completed manually.

---

## Author

Priyanshi Luthra