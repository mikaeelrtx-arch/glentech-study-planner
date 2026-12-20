# Your Smart Study Space

A Grade 7 project for the GlenTech Summit I AI Hackathon. It helps a student keep homework and revision in one place and decide what to study next. The demo uses **StudyComet**, a fictional student.

## Run the demo

1. Download or clone this repository. If you downloaded a ZIP, extract it.
2. Open `index.html` in a modern browser. **The full offline demo needs no install, account, internet connection, or API key.**
3. Open **Quick guide** from the dashboard. To try the main workflow, add an exam in **My Work**, then open **AI Helper → Smart Study Planner** and make a plan.

## What's in the app

| Area | What you can do |
| --- | --- |
| My Subjects | Browse five sample subjects and add your own. |
| My Work | Add or edit tasks, set due dates and priorities, filter the list, and mark tasks complete. |
| My Learning | Read or add notes, flip flashcards, take practice quizzes, or try timed Hard Mode. The sample library has 20 notes, 30 flashcards, and 40 questions. |
| My Progress | See completed work, quiz scores, and seven days of focus time. Estimate grades using your current mark, expected mark, and the remaining work's weight. |
| Focus Mode | Start or pause a timer and log the time you actually spent with it running. |
| Settings | Switch between light and dark themes, enable high contrast or larger text, or reset the workspace to sample data. |

The parent/teacher view is a read-only summary in the same browser. There are no separate accounts or cross-device sync. Tasks, notes, quiz scores, grades, and focus logs are saved with `localStorage`. The file and local-server versions may have separate saved data because the browser treats them as different origins.

## How offline AI works

- **Smart Study Planner** ranks pending work by deadline, priority, and upcoming assessments, then fits study blocks into the time you enter. A block can open Focus Mode or the subject's study material.
- **Note Summarizer** uses repeated keywords to select important sentences from the chosen notes. Its output can be sent to the Quiz Generator.
- **AI Quiz Generator** matches topics to the sample question bank or creates missing-word questions and answer choices from the selected or pasted notes.

The offline helper uses rules and a question bank. It responds to the current input, but it can miss context, choose a poor answer choice, or plan badly if dates or time estimates are wrong.

## Optional live AI with xKiro

1. Install [Node.js 22 or newer](https://nodejs.org/). No `npm install` or database is required.
2. From this folder, run `node server.js` and leave the terminal open.
3. Open <http://127.0.0.1:8765/>. In **Settings → xKiro API key**, paste a key from the [xKiro dashboard](https://xkiro.com/dashboard/api/keys) and select **Connect live AI**.
4. Run an **AI Helper** tool. The result shows whether it used xKiro or Smart Offline Mode. Stop the server with `Ctrl+C`.

The local server forwards live requests to xKiro. It tries `qwen/qwen3.8-omni-flash:free` first and `qwen/qwen3.7-flash:free` second when appropriate. An unavailable model, invalid key, exhausted quota, or unusable response can lead to an offline result. Use the local server if a file preview or static host blocks the provider connection. The key stays in tab memory until refresh and is forwarded only for live requests; never put a key in a source file or recording.

**AI can make mistakes. Always verify study answers.** Live mode sends the selected study input to xKiro. Use fictional tasks and sample notes only. Grade predictions are estimates based on the marks and weight you enter.

## Source and credits

`index.html` defines the screens and includes a copy of the sample data for opening directly. `style.css` handles styling and accessibility options. `app.js` handles the app state and AI tools, `content.json` supplies the sample library, and `server.js` is the optional local server. The project uses plain HTML, CSS, and JavaScript, with no third-party packages.

The Grade 7 project lead directed the project and used **GPT-6 Luna, GPT-6.1 Terra, and GPT-6.2 Sol** extensively to develop the application. AI generated code and helped debug it. The human teammate did not contribute to development. The original study library and prototype were supplied with the project.
