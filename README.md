# Smart To-Do List

Elective 1 PIT project

[User modeling and feature choices](USER-MODELING.md) · [Gemini setup](GEMINI-SETUP.md)

## Run Smart To-Do List

Use Node.js 24. Double-click `Start.cmd` on Windows or run `node server.mjs` from this folder. Open http://127.0.0.1:8790/ and keep the server running. Stop it with Ctrl+C. The app uses browser storage per profile and site address.

### Optional Gemini setup

1. Create a key in [Google AI Studio](https://aistudio.google.com/apikey).
2. Copy `.env.example` to `.env` beside `server.mjs`. Fill in `GEMINI_API_KEY` after the equals sign and save. Keep `.env` private. You can also supply the key as a server environment variable. The optional `GEMINI_MODEL` setting defaults to `gemini-3.1-flash-lite` for fast task breakdowns.
3. Refresh the page. Add a task of 2–600 minutes or load sample tasks. Under **Suggestions**, select a task and click **Suggest steps**.

The server sends the selected task's title, duration, deadline, profile and priority or available minutes to Google only when you request a breakdown. The Structured Planner uses urgency and priority. The Flexible Adapter fits the first step into the available minutes. The suggestion identifies its source. Missing credentials, connection issues, quota errors or invalid plans trigger a local breakdown. The server gives Gemini up to eight seconds to respond. Opening the HTML file directly or using a static host enables local rules only.

**Accept** attaches a checklist. **Modify** lets you change the step names and minutes while preserving the total. **Reject** discards the suggestion. Checking every step completes the original task once. Removing the checklist restores the original estimate. Priority suggestions, in-app reminders, time matching and summaries run locally.

## Members

[![Aaron Adanza](https://img.shields.io/badge/Aaron%20Adanza-Aarongel205-d9534f?style=flat&labelColor=2b2d31)](https://github.com/Aarongel205)
[![Dae Jay Doños](https://img.shields.io/badge/Dae%20Jay%20Do%C3%B1os-DaeJayD-5cb85c?style=flat&labelColor=2b2d31)](https://github.com/DaeJayD)
[![Niros Val Inojales](https://img.shields.io/badge/Niros%20Val%20Inojales-nirosval-0275d8?style=flat&labelColor=2b2d31)](https://github.com/nirosval)
[![Franilyn Pailagao](https://img.shields.io/badge/Franilyn%20Pailagao-yzerSAW-7b2cbf?style=flat&labelColor=2b2d31)](https://github.com/yzerSAW)
[![Cydney Ruelo](https://img.shields.io/badge/Cydney%20Ruelo-Sidnaur-e0a800?style=flat&labelColor=2b2d31)](https://github.com/Sidnaur)

## Group reflection

### 1. How did we personalize the app for the two user types?

When we loaded the sample tasks in Structured Planner, we saw four pending tasks. “Pay internet bill” was already overdue, and the app suggested raising the priority of “Submit lab report” and “Group meeting slides” because both were due within a day.

In Flexible Adapter, the first decision was how much time we had. With a short break, replying to emails could be a reasonable choice even if writing an essay was the bigger concern. That example helped us see why sorting everything by deadline would leave out an important part of how students decide what to do next.

### 2. Did the AI suggestions help?

The part we found most useful was seeing how to get started on a task that wouldn’t fit into one break. In a live Gemini test, we gave the app a 40-minute lab report and set the available time to 15 minutes. Gemini returned three steps. The first took 15 minutes, and the other two added up to 25. The student could start right away and still see how much work was left.

We also ran into a problem during development. Some requests took so long that the app timed out. We switched to Gemini Flash-Lite, and the last three live tests each took about a second. We kept the local rules as a backup because someone with a short break shouldn’t have to keep retrying just to get a suggestion.

Those tests showed that Gemini could produce a plan that fit the time we entered. We’d still need to observe students working through their own assignments to know whether the estimates were realistic or helped them finish sooner.

### 3. Did the app influence our decisions?

Yes. The overdue internet bill stood out as soon as we opened the sample list. Even though we could choose any task, the order and the overdue label drew our attention to the bill first. If we had already arranged to pay it later, working on the lab report might have made more sense.

That made us think about how much influence a simple label can have. We wanted users to see why a task came up and decide for themselves whether to act on it.

### 4. What helped users stay in control, and what got in the way?

The app has separate ways to adjust its suggestions. For a deadline reminder, the student can change the suggested reminder interval or reject it. For a Gemini task breakdown, they can rename steps, redistribute the minutes while keeping the total duration, or reject the checklist and keep the original task. These choices let users adapt suggestions instead of having them applied automatically.

One issue we found during testing was that checking off an unrelated task cleared a checklist we were still reviewing. That meant losing a draft without choosing to reject it. We’d like to keep the draft open when the user works on another task.

### 5. Why does user autonomy matter?

We can enter a deadline and a time estimate, but those two details leave out a lot. A group presentation might be due tomorrow, for example, and we might still be waiting for a classmate to send their part. A suggestion to finish the slides right away would be difficult to follow.

For us, staying in control means being able to use the parts of a plan that make sense, change our minds and come back to the rest later. That matters even when Gemini gives a reasonable answer on the first try. The student knows what’s happening in their group and has to decide what they can actually do next.



### Documentation (photos):
<img width="1599" height="760" alt="Screenshot 2026-12-19 222850" src="https://github.com/user-attachments/assets/657676ec-20d3-40cc-9a19-b86d1665cf12" />
<img width="1599" height="762" alt="Screenshot 2026-12-19 222838" src="https://github.com/user-attachments/assets/535b7657-90d0-4de0-9e2a-56f61bab897c" />
<img width="1599" height="763" alt="Screenshot 2026-12-19 222805" src="https://github.com/user-attachments/assets/582bc107-c71e-4698-845e-6ae9c36023ef" />
<img width="1599" height="762" alt="Screenshot 2026-12-19 222748" src="https://github.com/user-attachments/assets/7c839768-8041-40e2-8337-f426b9d16008" />
<img width="1599" height="762" alt="Screenshot 2026-12-19 222640" src="https://github.com/user-attachments/assets/0fdabba6-a076-494a-b2ef-20473129e69f" />
<img width="1599" height="765" alt="Screenshot 2026-12-19 222617" src="https://github.com/user-attachments/assets/e40833f1-a904-4586-b36d-8d29f05d729b" />
<img width="1599" height="763" alt="Screenshot 2026-12-19 222527" src="https://github.com/user-attachments/assets/dbe37fdd-bee6-4cb1-97b8-4393c1dac69d" />
<img width="1599" height="762" alt="Screenshot 2026-12-19 222436" src="https://github.com/user-attachments/assets/6f755a7f-2444-439d-afc9-b3c44bdf6c79" />










