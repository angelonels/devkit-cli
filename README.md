# DevKit CLI 🛠

A developer toolkit CLI built with Node.js and TypeScript. Packs 12 useful commands for everyday dev tasks — file inspection, password generation, API lookups, unit conversions, and more.

## Features

- **12 commands** covering utilities, productivity, and API integrations
- **3 external API integrations** (GitHub, Weather, Quotes/Jokes)
- **OOP architecture** with abstract classes, singleton registry, and clean separation
- **Colored terminal output** using chalk
- **Input validation** on all commands
- **Flags and options** for customization
- **Spinners** for async operations

## Setup

```bash
git clone https://github.com/<your-username>/devkit-cli.git
cd devkit-cli
npm install
npm run build
```

To run directly without building:
```bash
npm run dev -- <command>
```

Or after building:
```bash
node dist/index.js <command>
```

You can also link it globally:
```bash
npm link
devkit <command>
```

## Available Commands

| Command | Description | Example |
|---------|-------------|---------|
| `greet <name>` | Styled greeting with time awareness | `devkit greet Angelo --shout` |
| `fileinfo <path>` | Show file metadata and stats | `devkit fileinfo package.json` |
| `todo <action>` | Manage a todo list (add/list/done/remove) | `devkit todo add "Fix bug #42"` |
| `calc <expr>` | Evaluate math expressions | `devkit calc "2^10 + 5*3"` |
| `password` | Generate secure passwords | `devkit password --length 24 --count 5` |
| `sysinfo` | Display system information | `devkit sysinfo --raw` |
| `countdown <secs>` | Terminal countdown timer | `devkit countdown 60 -m "Break over!"` |
| `convert <amt> <from> <to>` | Convert between units | `devkit convert 100 kg lb` |
| `github <username>` | Fetch GitHub user profile | `devkit github torvalds` |
| `weather <city>` | Get current weather | `devkit weather Tokyo` |
| `quote` | Random inspirational quote | `devkit quote --raw` |
| `joke` | Random programming joke | `devkit joke --category Pun` |

## Example Usage

### Greet someone
```bash
$ devkit greet Angelo
╭──────────────────────────────╮
│   Good evening, Angelo! 👋   │
╰──────────────────────────────╯
```

### Generate passwords
```bash
$ devkit password --length 20 --count 3

🔐 Generated Passwords

  cS0piY6cD#M*gn8I77r4  ■■■■■ Strong
  xK9!mW2pLq#nR5tYvB8j  ■■■■■ Strong
  aH3+kM7nP0qW4xZ6cF1e  ■■■■■ Strong
```

### Check GitHub profile
```bash
$ devkit github octocat

🐙 GitHub Profile

┌──────────────┬─────────────────────────────────┐
│ Username     │ octocat                         │
│ Name         │ The Octocat                     │
│ Public Repos │ 8                               │
│ Followers    │ 12345                           │
│ Profile      │ https://github.com/octocat      │
└──────────────┴─────────────────────────────────┘
```

### Get weather
```bash
$ devkit weather London

🌤  Weather in London, United Kingdom

  Temperature:  12°C / 54°F
  Feels Like:   10°C
  Condition:    Partly cloudy
  Humidity:     72%
  Wind:         15 km/h SW
```

### Manage todos
```bash
$ devkit todo add "Review pull request"
✓ Added todo #1: "Review pull request"

$ devkit todo add "Write unit tests"
✓ Added todo #2: "Write unit tests"

$ devkit todo list

📋 Your Todos

  ○ #1 Review pull request
  ○ #2 Write unit tests

$ devkit todo done 1
✓ Marked todo #1 as done
```

### Convert units
```bash
$ devkit convert 100 c f

  100 c =
  212.0000 f
```

### Calculator
```bash
$ devkit calc "2^10 + 5*3"
  2^10 + 5*3 =
  1039
```

## Project Structure

```
devkit-cli/
├── src/
│   ├── core/
│   │   ├── Command.ts          # Abstract base class
│   │   ├── CommandRegistry.ts   # Singleton command registry
│   │   ├── CLIApp.ts           # Main application class
│   │   ├── Validator.ts        # Input validation
│   │   └── ApiClient.ts        # HTTP client wrapper
│   ├── commands/
│   │   ├── GreetCommand.ts
│   │   ├── FileInfoCommand.ts
│   │   ├── TodoCommand.ts
│   │   ├── CalcCommand.ts
│   │   ├── PasswordCommand.ts
│   │   ├── SysInfoCommand.ts
│   │   ├── CountdownCommand.ts
│   │   ├── ConvertCommand.ts
│   │   ├── GitHubCommand.ts
│   │   ├── WeatherCommand.ts
│   │   ├── QuoteCommand.ts
│   │   └── JokeCommand.ts
│   └── index.ts                # Entry point
├── package.json
├── tsconfig.json
└── README.md
```

## Tech Stack

- **Node.js** + **TypeScript**
- **Commander.js** — CLI framework
- **Chalk** — Terminal colors
- **Axios** — HTTP requests
- **Ora** — Loading spinners
- **Boxen** — Boxed output
- **CLI-Table3** — Table formatting

## APIs Used

1. **GitHub API** — `api.github.com/users/{username}`
2. **wttr.in** — `wttr.in/{city}?format=j1`
3. **ZenQuotes** — `zenquotes.io/api/random`
4. **JokeAPI** — `v2.jokeapi.dev/joke/Programming`

## License

MIT
