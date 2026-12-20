# Your Smart Study Space
Our project for the GlenTech Summit I AI Hackathon.

I wanted to make a website where students could manage their schoolwork and revise without having to use several different apps. The website uses a fictional student called StudyComet for the demo.

## Running the website

Download the repository, extract it and open `index.html` in your browser. The offline version doesn't need any installation or API keys.

## Features

- Subject and homework management
- Exam and revision planner
- Notes, flashcards and quizzes
- Timed quizzes with Hard Mode
- Focus timer
- Study progress and grade tracker
- Parent/teacher view
- Light and dark mode
- AI study planner, note summarizer and quiz generator

There are 5 subjects, 20 notes, 30 flashcards and 40 questions already included. You can also add your own subjects and study material.

Everything is saved in your browser using localStorage. There is no account system or cloud storage yet.

## AI

I added two modes so that the website can still work without an internet connection or API key.

The offline planner checks your deadlines, task priorities and available time to decide what you should study first. The summarizer picks out important sentences from notes, and the quiz generator uses the question bank or your own notes.

The online mode uses the xKiro API.

To use it, install Node.js 22 or newer and run:

`node server.js`

Then go to http://127.0.0.1:8765/ and enter your xKiro API key in Settings.

Models:

- `qwen/qwen3.8-omni-flash:free`
- `qwen/qwen3.7-flash:free` (fallback)

If the API fails, the website can switch back to offline mode.

AI can get answers wrong, especially when the notes don't contain enough information. Don't enter personal information in online mode.

## Files

- `index.html` - Main website
- `app.js` - Website functionality
- `style.css` - CSS and design
- `content.json` - Study material
- `server.js` - Local server for the API

Made using HTML, CSS, JS, JSON and Node.js. No additional packages are needed.

## AI usage and credits

I led the project and decided what features to add and how the website should work. I used GPT-6 Luna, GPT-6.1 Terra and GPT-6.2 Sol to help write and debug a large portion of the code.

I also used the original prototype and study library as a starting point. My teammate did not contribute to the development of the website.

API keys are not included in the repository.
