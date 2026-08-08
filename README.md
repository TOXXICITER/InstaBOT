# InstaBOT

A modular, role-based Instagram chatbot built on `@neoaz07/nkxica` — production-ready with a dynamic command/event system.

---

## Quick Run Checklist

Follow these steps to get the bot running in a safe, predictable way:

1. Install dependencies:

```bash
npm install
```

2. Provide credentials or cookies (one of these is required):

- Preferred: export Netscape-format Instagram cookies (containing `sessionid`) to `account.txt` in the project root.
  - Example cookie line (Netscape):
    `#HttpOnly_.instagram.com\tTRUE\t/\tFALSE\t1672531200\tsessionid\tREDACTED`
- Or set environment variables (example `.env` or export directly):

```bash
export ACCOUNT_EMAIL="you@example.com"
export ACCOUNT_PASSWORD="yourpassword"
```

3. Start the bot (safe starter checks for cookies/creds first):

```bash
node start-safe.js
# or via npm script
npm run start-safe
```

4. If you prefer the original start command (no pre-checks):

```bash
npm start
```

Notes:
- Do NOT commit real cookies or passwords to the repository. Keep `account.txt` in `.gitignore` (already set in repo).
- Recommended Node.js: 18+.

---

## Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Add your Instagram cookies
Export your Instagram session cookies in **Netscape format** using a browser extension (e.g. *Get cookies.txt LOCALLY*) and save them to `account.txt`.

Minimum required cookies: `sessionid`, `csrftoken`

### 3. Configure
Edit `config/default.json` — set your admin IDs, prefix, timezone, etc.

```jsonc
{
  "prefix": "~",
  "noPrefix": true,
  "adminBot": ["YOUR_USER_ID"],
  "devUsers": ["YOUR_USER_ID"],
  "nickNameBot": "InstaBOT"
}
```

You can also use environment variables for sensitive values:

| Env Var | Description |
|---------|-------------|
| `ACCOUNT_EMAIL` | Instagram account email |
| `ACCOUNT_PASSWORD` | Instagram account password |
| `MONGODB_URI` | MongoDB connection string |
| `PREFIX` | Command prefix override |

### 4. Run
```bash
node index.js
```

---

## Project Structure

```
.
├── index.js                  ← Entry point
├── account.txt               ← Instagram cookies (Netscape format) — keep secret!
├── config/
│   ├── default.json          ← Main configuration file
│   └── index.js              ← Config loader (merges env vars + JSON)
├── bot/
│   └── InstagramBot.js       ← Core bot engine (login, api wrapper, loaders)
├── commands/                 ← Command modules (auto-loaded at startup)
├── events/                   ← Event handlers (auto-loaded at startup)
├── utils/
│   ├── banner.js             ← Startup banner
│   ├── commandLoader.js      ← Dynamic command loading/reloading
│   ├── eventLoader.js        ← Dynamic event loading/reloading
│   ├── database.js           ← SQLite / MongoDB abstraction
│   ├── logger.js             ← Winston logger
│   └── permissions.js        ← Role resolution logic
└── storage/
    ├── data/bot.sqlite        ← SQLite database
    └── logs/                 ← Log files (combined + error)
```

---

(remaining README unchanged — preserved in the branch)
