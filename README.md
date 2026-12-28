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

CHAN keeps the familiar chat, so you can type anything, including just "hi, how are you?". It adds controls that let **each person choose how CHAN works for them**. When you first open it, CHAN asks your name and, **optionally**, which generation you are (Gen X, Millennial, Gen Z, or *Prefer not to say*). The answer only sets a **starting style**, such as Guided or Open mode, and you can change everything at any time. CHAN never decides for you based on age: it adapts **by choice, not by age**.

The name **CHAN** comes from the first letters of the group members' first names: **C**ollins, **H**arpreet, **A**bhishek and **N**itya.

## Key features

| Feature | What it does | Why it is there |
|---|---|---|
| **Welcome steps** | Asks your name and (optionally) your generation, then greets you by name. | A friendly start; the generation answer only suggests a starting mode, which you can change or skip. |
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

First, answer CHAN's two welcome questions: pick your generation (or *Prefer not to say*) and type your name. Then say hello and try the three test tasks:

1. **Understand something:** ask *"What is a tracker fund?"* Try **Simpler**, then **Check my understanding**.
2. **Plan and decide:** ask *"Plan a family weekend by train for under £600"*. In Guided mode CHAN asks who is going first. Then try *"why not somewhere by the sea?"*
3. **Write and refine:** ask *"Write a friendly reminder about an unpaid invoice"*, give the details, then try *"make it shorter"* or *"make it more formal"*.

Also try switching **Guided / Open**, the **Explain** levels and **Larger text**, then press **New chat** to start again.

## Screens

**Welcome steps**: optional generation question, then your name

![Welcome steps](screenshots/00-welcome-steps.png)

| | |
|---|---|
| **Small talk**: just say hi<br>![Small talk](screenshots/02-small-talk.png) | **Understand (Standard level)**<br>![Understand, Standard](screenshots/03-understand-standard.png) |
| **After pressing "Simpler"**<br>![Understand, Simpler](screenshots/04-understand-simpler.png) | **Plan and decide**<br>![Plan and decide](screenshots/05-plan-and-decide.png) |
| **Write and refine**<br>![Write and refine](screenshots/06-write-and-refine.png) | **Open mode with larger text**<br>![Open mode, larger text](screenshots/07-open-mode-larger-text.png) |

**Dark theme**

![Dark mode](screenshots/08-dark-mode.png)

## How the prototype works

This is a **pre-scripted chat prototype** built for usability testing, a common way to test a conversational design before building the real AI.

- You can type freely. CHAN reads what you type and picks a matching pre-written reply, with a short "typing" pause so it feels like a real conversation.
- Replies cover greetings and small talk, the three test tasks and their follow-ups. Anything else gets a friendly note explaining that this is a test version.
- There is **no AI model, no server and no data storage**. Everything runs in your browser, which makes every test session consistent and keeps participants' data private.
- In a full version, the pre-written replies would be replaced by a large language model. The interface and controls would stay the same.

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
├── screenshots/      # Images of each screen, used in this README
├── .nojekyll         # Tells GitHub Pages to serve the files as they are
└── README.md
```

Inside `index.html`:
- **Styles** use CSS variables with `light-dark()`, so both themes come from one set of colours.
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
