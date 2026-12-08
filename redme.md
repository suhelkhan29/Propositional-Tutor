# LogiTutor: Propositional Logic Tutor

LogiTutor is a web-based tutor for **Module 3: Propositional Logic** of the Artificial Intelligence course (BCS515B). Students learn each topic through short lessons, test themselves with quizzes, and ask questions to an AI tutor. Every student has an account, and their scores are saved.

The project was built as a practical submission for the course, based on the syllabus item "Using an OpenAI-type tool, develop a chatbot". The AI tutor is the main feature. The lessons and quizzes give the tutor's answers a structured learning path around them.

---

## Table of contents

1. [What the project does](#what-the-project-does)
2. [Features](#features)
3. [User manual](#user-manual)
4. [Learning content](#learning-content)
5. [Technology used](#technology-used)
6. [Project structure](#project-structure)
7. [Setting up on your computer](#setting-up-on-your-computer)
8. [How it works](#how-it-works)
9. [Security](#security)
10. [Known limitations](#known-limitations)
11. [Troubleshooting](#troubleshooting)

---

## What the project does

Propositional logic is the first formal logic that AI agents use to reason. It deals with statements that are either true or false, combined with connectives such as NOT (¬), AND (∧), OR (∨), IF-THEN (⇒) and IF-AND-ONLY-IF (⇔).

LogiTutor teaches this in a fixed order:

1. **Learn:** short slides explain one idea at a time.
2. **Quiz:** multiple-choice, true/false and match-the-following questions check understanding. Each answer is marked at once with an explanation.
3. **Pass mark:** a set is completed with **70% or more**. The next set then unlocks.
4. **Ask the Tutor:** a chat assistant answers questions about Module 3 step by step, at any time.

The site is protected by login. Each student sees only their own progress.

---

## Features

- **Accounts:** register, log in, log out, and change password. Passwords are stored as secure hashes.
- **Six sets:** each set has lessons and a quiz. Sets unlock in order.
- **Quiz types:** multiple choice, true/false, and match the following.
- **Instant feedback:** correct or wrong, with the right answer and a short reason.
- **Progress dashboard:** shows each set's status, best score, number of attempts, and overall completion.
- **Ask the Tutor:** a chat panel on the dashboard and lesson pages. It answers only Module 3 questions and offers starter questions for new users.
- **Keyboard support:** the left and right arrow keys move between lesson slides.

---

## User manual

### 1. Create an account

1. Open the site and click **Create an account**.
2. Enter your **full name**. Use letters only, with single spaces between words. Digits and symbols such as `@` or `-` are not allowed.
3. Enter your **email address**.
4. Enter a **password** that has all of the following:
   - at least 8 characters
   - an uppercase letter (A to Z)
   - a lowercase letter (a to z)
   - a number (0 to 9)
   - a special character, such as `! @ # $ %`
5. Enter the same password again in **Confirm password**.
6. Click **Create account**. You are taken to the dashboard.

Use the eye icon in a password field to show or hide what you typed.

### 2. Log in

1. Enter your email and password on the login page.
2. Click **Log in**.

If you see "Wrong email or password", check the spelling of your email, and check that Caps Lock is off.

### 3. The dashboard

After logging in, the dashboard shows:

- **Overall progress bar:** how many sets you have completed out of six.
- **Set cards:** one card per set, each with a status badge.

| Badge | Meaning |
|---|---|
| **Not started** | Unlocked, but you have not taken its quiz yet |
| **In progress** | You have a quiz score, but it is below 70% |
| **Completed** | Your best quiz score is 70% or higher |
| **Locked** | Pass the previous set with 70% to unlock this one. The card shows a floating lock |
| **Coming soon** | Content for this set is not yet available |

Each unlocked card has two buttons:

- **Learn** opens the lessons for that set.
- **Quiz** opens the quiz for that set.

### 4. Learn a set

1. Click **Learn** on an unlocked set card.
2. Read the slide. Use **Next** and **Previous** to move between slides, or use the left and right arrow keys on your keyboard.
3. The dots below the text show your position in the set.
4. On the last slide the button says **Finish**. It opens the quiz for the same set.

The buttons stay in the same place on every slide, so you do not have to move the mouse to find them.

### 5. Take a quiz

1. Click **Quiz** on a set card, or press **Finish** at the end of the lessons.
2. Read each question.
3. Choose your answer:
   - **Multiple choice:** click one option.
   - **True or false:** click True or False.
   - **Match the following:** choose a meaning from each dropdown. The Check button stays disabled until every row has an answer.
4. Click **Check answer**.
   - A **green box** means correct.
   - A **red box** means wrong, with the correct answer shown.
   - Both show a short explanation.
5. Click **Next** to continue. After the last question, the result screen shows your score.

Your score is saved automatically. If it is 70% or higher, the set is completed and the next set unlocks.

**Try again:** click **Try again** on the result screen to retake the quiz. Your best score is kept, and each attempt is counted.

### 6. Ask the Tutor

The **Ask the Tutor** button appears in the bottom-right corner of the dashboard and the lesson pages. It is hidden on the quiz page, so you can focus on answering.

1. Click **Ask the Tutor**. A panel opens with a greeting and three starter questions.
2. Either click a starter question, or type your own in the box and press **Send** (or Enter).
3. While the tutor is answering, three dots pulse.
4. Your first question makes the panel larger, to about half the screen width. On a phone, it becomes a panel along the bottom of the screen.
5. Ask follow-up questions. The tutor remembers the last few messages of the conversation.
6. Click **×** to close the panel. Your conversation stays in place until you reload the page.

**What the tutor will and will not answer:**
- It answers questions about Module 3: connectives, truth tables, equivalences, validity, entailment, inference rules, knowledge bases and the Wumpus world.
- For other topics, it politely says it only helps with propositional logic.
- It is an AI assistant and can make mistakes. Check important answers against your textbook (Russell and Norvig, Chapter 7).

### 7. Change your password

1. Click your **name** at the top right. A menu opens.
2. Click **Change password**.
3. Enter your **current password**.
4. Enter a **new password** that meets the same rules as registration.
5. Enter the new password again in **Confirm new password**.
6. Click **Save password**. A confirmation message appears.

Use the new password the next time you log in.

### 8. Log out

Click your name at the top right, then click **Log out**. You are returned to the login page.

---

## Learning content

| Set | Topic | Slides | Quiz questions |
|---|---|---|---|
| 1 | Syntax, connectives and precedence | 3 | 6 |
| 2 | Semantics and truth tables | 3 | 6 |
| 3 | Equivalences and laws | 3 | 6 |
| 4 | Validity, entailment and model checking | 3 | 6 |
| 5 | Reasoning patterns and inference rules | Coming soon | Coming soon |
| 6 | Knowledge bases and the Wumpus world | Coming soon | Coming soon |

The lesson and quiz content is stored in the `content/` folder as JSON files, one per set. Content is based on Russell and Norvig, *Artificial Intelligence: A Modern Approach*, 3rd edition, Chapter 7.

---

## Technology used

| Part | Technology |
|---|---|
| Pages and styling | HTML5, CSS3 |
| Interactivity | Vanilla JavaScript (no framework) |
| Server | Node.js with Express |
| Database | SQLite, using `better-sqlite3` |
| Passwords | `bcryptjs` (hashed, never stored as plain text) |
| Login sessions | `cookie-session` (secure, HTTP-only cookie) |
| Configuration | `dotenv` (keeps secrets out of the code) |
| AI tutor | Groq API (free tier), model `openai/gpt-oss-120b` |
| Font | Inter (Google Fonts) |

---

## Project structure

```
propositional-tutor/
├── public/                     Pages and browser code
│   ├── index.html              Dashboard
│   ├── learn.html              Lessons
│   ├── quiz.html               Quiz
│   ├── login.html              Login
│   ├── register.html           Registration
│   ├── css/style.css           All styling
│   ├── img/bg-pattern.svg      Background artwork
│   └── js/
│       ├── auth.js             Login check on protected pages
│       ├── user-menu.js        User dropdown and change password
│       ├── dashboard.js        Set cards, badges and unlock rules
│       ├── slides.js           Lesson navigation
│       ├── quiz.js             Quiz logic and scoring
│       ├── chat.js             Ask the Tutor panel
│       ├── password-toggle.js  Eye icon on password fields
│       └── shell.js            Shared header for lesson and quiz pages
├── server/                     Server code
│   ├── server.js               Starts the server and sets up routes
│   ├── db.js                   Database connection and tables
│   ├── middleware/requireAuth.js  Blocks logged-out users
│   ├── prompts/tutor.js        Instructions given to the AI tutor
│   └── routes/
│       ├── auth.js             Register, login, logout, change password
│       ├── content.js          Serves lesson content
│       ├── quiz.js             Serves questions and checks answers
│       ├── progress.js         Saves and reports scores
│       └── chat.js             Sends questions to the AI tutor
├── content/                    Lesson and quiz data (set1.json to set4.json)
├── data/                       Database file (created automatically, not shared)
├── .env                        Secret settings (not shared)
├── .env.example                Template for .env
├── .gitignore                  Files kept out of GitHub
└── package.json                Project details and packages
```

---

## Setting up on your computer

### Requirements

- **Node.js** version 18 or newer (download the LTS version from nodejs.org)
- A free **Groq API key** from console.groq.com (only needed for the Ask the Tutor feature)

### Steps

1. Download or clone the project, then open the folder in a terminal.
2. Install the packages:
   ```bash
   npm install
   ```
3. Create a file named `.env` in the project root, based on `.env.example`:
   ```
   PORT=3000
   SESSION_SECRET=replace-with-a-random-string-of-at-least-32-characters
   GROQ_API_KEY=your-groq-key
   GROQ_MODEL=openai/gpt-oss-120b
   ```
4. Start the server:
   ```bash
   npm start
   ```
5. Open **http://localhost:3000** in your browser.

To create a random `SESSION_SECRET`, run this in the terminal and copy the output:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

The database file `data/tutor.db` is created automatically the first time the server runs.

---

## How it works

- **The browser** shows the pages and sends requests to the server.
- **The server** checks who is logged in, reads lesson and quiz data, checks quiz answers, saves scores in the database, and forwards chat questions to the AI service.
- **Quiz answers** are checked on the server. The browser receives the questions without the answers, so students cannot read the correct answers in the page code.
- **Your Groq key** is used only on the server. It is never sent to the browser.
- **Progress rules** (70% to pass, sequential unlock) are set in `public/js/dashboard.js`, in the `PASS_MARK` value and the `stateFor` function.

---

## Security

- Passwords are hashed with bcrypt and never stored in plain text.
- Login uses a secure session cookie that JavaScript on the page cannot read.
- Protected pages and API routes reject logged-out visitors.
- Passwords must meet strength rules, and names are checked for allowed characters.
- Secrets (the session key and the AI key) are kept in `.env`, which is excluded from GitHub.

---

## Known limitations

- **Locks are enforced in the browser.** The lock on a set card guides the learning path, but a determined user could type the address of a later quiz. Adding a server-side check is planned as future work.
- **Scores are reported by the browser.** The browser calculates the score and sends it to the server. A future version could record each answer on the server.
- **The AI tutor can make mistakes.** Its answers should be checked against the textbook.
- **Free hosting limits:** on the free tier, the server may sleep after inactivity and the first load can be slow. Free hosting also resets stored data when the server restarts, so accounts and scores may be lost.
- **Free AI limits:** the free Groq plan has request limits. Heavy use may show "The tutor is busy" for a short time.
- **Name rules:** names may contain only letters and spaces, so names with hyphens or full stops (for example "Mary-Jane") are not accepted.

---

## Troubleshooting

| Problem | What to do |
|---|---|
| "The tutor is not configured yet" | Add `GROQ_API_KEY` to `.env`, then restart the server |
| "The tutor is busy right now" | Wait a minute and try again. Check the server terminal for a `Groq error:` line |
| Page shows old design after an update | Press Ctrl+F5 to reload without the cache |
| Set shows "Locked" unexpectedly | Complete the previous set with at least 70% |
| Lesson or quiz does not load | Check that the file `content/setN.json` exists and is valid JSON |
| Server does not start: "SESSION_SECRET is missing" | Add `SESSION_SECRET` with at least 32 characters to `.env` |
| Cannot log in after changing password | Use the new password. If it is forgotten, delete `data/tutor.db` to reset all accounts (this removes all data) |

---

## Credits

- Course content: Russell and Norvig, *Artificial Intelligence: A Modern Approach*, 3rd edition.
- Syllabus: BCS515B, Artificial Intelligence, Semester V.
- Built by: Suhel Khan Shired, 1HM24CR086 and SSSE Tumakuru)*