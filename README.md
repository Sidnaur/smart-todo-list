# elective 1 PIT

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

GROUP REFLECTION

1. Our application demonstrated user modeling through two user profiles: the Structured Planner and the Flexible Adapter. For the Structured Planner, we displayed deadlines, priority levels, overdue warnings, reminders, and a daily summary. When we loaded the sample tasks, the application showed tasks with due dates and highlighted one overdue task. It suggested marking tasks due within the next day as high priority and reminded the planner before the deadlines.

For the Flexible Adapter, the application changed to fit time-based and more flexible work habits. It included a “Time check” feature where users could enter the number of minutes available. It also provided suggestions to choose tasks that fit the available time and offered to reduce unfinished tasks to 15-minute starting steps. This showed how the application adjusted its support based on whether a user preferred fixed schedules or flexible task selection.

2. During our prototype testing, the features were helpful for identifying and organizing tasks. After loading the sample tasks in Structured Planner mode, the application listed four pending tasks and identified “Pay internet bill” as overdue. It also suggested making “Submit lab report” and “Group meeting slides” high priority because their deadlines were approaching. These suggestions helped us quickly recognize tasks that required attention.

In Flexible Adapter mode, the free-time feature allowed us to choose activities based on the time available instead of only looking at deadlines. This could help a user who feels unable to start a large task by beginning with a smaller 15-minute step. However, the suggestions did not complete any tasks automatically. They only helped users decide what to do next, so their usefulness still depended on the user following or modifying the recommendation.

3. Users were able to make independent decisions. The application provided Accept, Modify, and Reject options for every suggestion. For example, if the application suggested making a task high priority or changing the reminder time, we could accept the suggestion, change it, or reject it. The task was not changed until we chose one of these actions.

The application could influence which options appeared more noticeable, especially by placing urgent or overdue tasks at the top and explaining why a suggestion was shown. However, it did not prevent us from choosing a different task or ignoring the recommendation. The prototype mainly guided attention and offered possible actions instead of controlling the user’s decisions.

4. Several features supported user autonomy. We could switch between the two user profiles, modify each suggestion, reject suggestions, add or edit tasks, and choose whether to complete them. The application also explained the reason behind each recommendation, such as a deadline, available time, or the length of time a task had remained unfinished. In addition, the summary showed the number of accepted, modified, and rejected suggestions, making our decisions visible.

However, some design decisions limited autonomy. The Flexible Adapter used a fixed time-based rule and did not consider unexpected circumstances, mood, or personal preferences in detail. The Structured Planner also assumed that approaching deadlines should receive more attention, even when a different task might be more important to the user. These rules could only provide general recommendations rather than fully understand the user’s situation.

5. User autonomy is important because users should remain responsible for decisions involving their time and priorities. During our testing, the application could identify urgent tasks, but it could not know which task was truly most important based on a user’s personal responsibilities or circumstances. A deadline might be close, but the user could still decide that a different task was more appropriate to finish first.

Maintaining control does not mean ignoring useful AI recommendations. It means allowing AI to provide helpful information while giving the user the final choice. Our prototype showed that AI assistance can be useful for organizing tasks, identifying overdue work, and suggesting smaller starting steps. Even when AI can provide accurate recommendations, users should still be able to accept, modify, or reject them. This makes the system more trustworthy and ensures that users can make decisions that match their own goals and situation.
