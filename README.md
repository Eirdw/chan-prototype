# CHAN – chat assistant prototype

**Try it live: [eirdw.github.io/chan-prototype](https://eirdw.github.io/chan-prototype/)**

CHAN is a prototype of an AI chat assistant redesigned for adults across three generations: **Gen X, Millennials and Gen Z**. It was made for usability testing as part of **CP70049E Human Computer Interaction for Information Systems, Group Assignment 1 ("Beyond the Chatbox")** at the University of West London.

![CHAN start screen](screenshots/01-start-screen.png)

---

## Contents

- [What CHAN is](#what-chan-is)
- [Key features](#key-features)
- [How to test it](#how-to-test-it)
- [Screens](#screens)
- [How the prototype works](#how-the-prototype-works)
- [Run it on your own computer](#run-it-on-your-own-computer)
- [Project structure](#project-structure)
- [Design process](#design-process)
- [Team](#team)

---

## What CHAN is

Most AI assistants are a single empty chat box. That suits people who already know what to ask, but it leaves others unsure where to start, how much detail they will get, or whether they can trust the answer.

CHAN keeps the familiar chat, so you can type anything, including just "hi, how are you?". It adds controls that let **each person choose how CHAN works for them**. It never guesses your age or generation: it adapts **by choice, not by age**.

The name **CHAN** comes from the first letters of the group members' first names: **C**ollins, **H**arpreet, **A**bhishek and **N**itya.

## Key features

| Feature | What it does | Why it is there |
|---|---|---|
| **Guided / Open mode** | Guided asks a quick question before a long answer; Open just answers. | Some people want structure, others want speed. The user chooses. |
| **Simple / Standard / In depth** | Changes how much detail every answer gives. | Lets people set the level themselves instead of re-asking. |
| **Task cards** | Three starting points: Understand, Plan & decide, Write & refine. | Helps people who don't know what to type (recognition rather than recall). |
| **Follow-up buttons** | Simpler, More detail, Show as steps, Give an example, Check my understanding. | Common next steps are one click away. |
| **"What I changed"** | Shown when CHAN rewrites something. | Makes changes visible, so users stay in control. |
| **Larger text** | Increases the text size across the app. | Readability for everyone. |
| **Light and dark theme** | Follows the device's setting. | Comfort and accessibility. |
| **Clear limits** | Money and legal answers are marked as general information, not advice. | Builds appropriate trust. |

## How to test it

Open the [live prototype](https://eirdw.github.io/chan-prototype/) on a laptop or phone. You don't need an account, and nothing you type is saved or sent anywhere.

Start by saying hello, then try the three test tasks:

1. **Understand something:** ask *"What is a tracker fund?"* Try **Simpler**, then **Check my understanding**.
2. **Plan and decide:** ask *"Plan a family weekend by train for under £600"*. In Guided mode CHAN asks who is going first. Then try *"why not somewhere by the sea?"*
3. **Write and refine:** ask *"Write a friendly reminder about an unpaid invoice"*, give the details, then try *"make it shorter"* or *"make it more formal"*.

Also try switching **Guided / Open**, the **Explain** levels and **Larger text**, then press **New chat** to start again.

## Screens

| | |
|---|---|
| **Small talk**: just say hi<br>![Small talk](screenshots/02-small-talk.png) | **Understand (Standard level)**<br>![Understand, Standard](screenshots/03-understand-standard.png) |
| **After pressing "Simpler"**<br>![Understand, Simpler](screenshots/04-understand-simpler.png) | **Plan and decide**<br>![Plan and decide](screenshots/05-plan-and-decide.png) |
| **Write and refine**<br>![Write and refine](screenshots/06-write-and-refine.png) | **Open mode with larger text**<br>![Open mode, larger text](screenshots/07-open-mode-larger-text.png) |

**Dark theme**

![Dark mode](screenshots/08-dark-mode.png)

## How the prototype works

CHAN has two reply modes, so it always works:

- **Real AI (when connected):** messages go through a small free Cloudflare Worker to **Claude** (Anthropic API), so you can chat about anything, just like a normal AI assistant. The Worker keeps the AI key secret and adds CHAN's instructions: Guided/Open mode, the chosen explanation level, and plain-language rules. See [`worker/README.md`](worker/README.md) for setup.
- **Pre-set replies (fallback):** if the AI isn't connected or is unavailable, CHAN picks a matching pre-written reply for greetings and the three test tasks, with a short "typing" pause. This also keeps test sessions consistent when needed.

```
Browser (GitHub Pages) ──► Cloudflare Worker (secret key) ──► Claude (Anthropic API)
            └── falls back to pre-set replies if the AI is unavailable
```

CHAN itself stores nothing: there are no accounts and no database. When the AI is connected, messages are sent to the Anthropic API to generate replies.

## Run it on your own computer

There is no build step. Either:

- download or clone this repository and open `index.html` in any modern browser, or
- serve the folder locally, for example:

```bash
git clone https://github.com/Eirdw/chan-prototype.git
cd chan-prototype
python3 -m http.server 8000
# then open http://localhost:8000
```

## Project structure

```
chan-prototype/
├── index.html        # The whole prototype: layout, styles and chat logic in one file
├── worker/           # Cloudflare Worker that connects CHAN to Claude
├── screenshots/      # Images of each screen, used in this README
├── .nojekyll         # Tells GitHub Pages to serve the files as they are
└── README.md
```

Inside `index.html`:
- **Styles** use CSS variables with `light-dark()`, so both themes come from one set of colours.
- **`CHAN_API`** is the address of the AI Worker. When it is empty, only pre-set replies are used.
- **`reply()`** is the scripted reply engine. It matches what the user typed (and the current topic) to a pre-written answer.
- **`render()`** draws the conversation, the follow-up buttons and the current settings.

## Design process

1. **Research and requirements:** a PACT analysis and 12 personas (four per generation) shaped the requirements.
2. **PICTIVE co-design:** a paper prototyping session plan (Muller, 1991) with a cut-out paper kit and starting layouts for each task.
3. **Screen design in Figma:** the PICTIVE pack and the prototype screens are kept as Figma files.
4. **Interactive prototype:** this repository, used for task-based usability testing with the System Usability Scale (SUS) and a single ease question after each task.

## Team

CP70049E Group Assignment 1, University of West London:

- Collins Oche Aghughu (Group Leader)
- Abhishek Sunar
- Harpreet Kaur
- Nitya Shahi

Module leader: Prof. Jose Abdelnour Nocera.

---

*Academic prototype for coursework and usability testing. CHAN's answers are examples, not financial, legal or professional advice. Prices shown are illustrative.*
