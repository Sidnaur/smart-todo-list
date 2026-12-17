# Smart To-Do List | User modeling

When we planned the app, we started with two questions a student might ask after class. “What’s due first?” became the basis for the Structured Planner. “What can I finish before my next class?” became the basis for the Flexible Adapter.

We let users choose a profile because the same student might ask either question depending on the day. In this prototype, each profile keeps a separate task list and suggestion history in the browser.

## Structured Planner

We had in mind a student who writes down deadlines as soon as an instructor announces them. They like to plan ahead and check what’s coming up before deciding what to work on. That gets harder when several subjects have requirements due in the same week.

For this student, we made the deadline a required field. The earliest deadline appears first, and the daily summary shows the next one coming up and how many tasks are overdue. That way, the student can check what needs attention without opening each task.

We also wanted to give them some say in how early they get a reminder. Two hours might be enough to upload a finished report, but it’s a short time to prepare a presentation. The app suggests two hours and lets the student change that interval or skip the reminder. Reminders appear while the app is open.

If a task is overdue or due within 24 hours, the app can suggest raising its priority. The student decides whether it’s important enough to mark as high priority.

## Flexible Adapter

For this profile, we pictured a student whose free time changes from day to day. They might have a long break on Monday and only a few minutes between classes on Tuesday. They want to make progress whenever they can, but they may keep putting off a long assignment if they feel they need to finish it in one sitting.

We made deadlines optional and gave the student a place to enter how much time they have. The app compares that with the time left on each task. In the morning, it suggests the longest task that fits. Later in the day, it suggests the shortest one. We made that choice as a starting point. A student who prefers doing their hardest work at night can pick a different task.

If a task takes more than 20 minutes and has been waiting for at least two days, the app can suggest starting with 15 minutes or less. The rest stays on the checklist. We included a seven-day chart because a student with an uneven schedule may find it more useful to look back over a week than to judge their progress by one quiet day.

## How the same assignment looks in each profile

Suppose it’s 3 p.m. and a lab report is due at 9 a.m. tomorrow. The report will take about an hour, but the student has only 15 minutes before class.

- In **Structured Planner**, the report is due soon enough for a priority suggestion. The app also offers a 7 a.m. reminder. The student could move it to 8 a.m. if the report is ready and all they need to do is submit it.
- In **Flexible Adapter**, the full report won’t fit the break. The student can choose **Suggest steps** to find a smaller piece of work. One possible plan is to spend 15 minutes organizing results now and the remaining 45 minutes writing and checking the report later.

## Where Gemini comes in

We use local rules to compare deadlines, priorities and available time. Gemini helps with a different question that comes up once a student has picked an assignment. What are the steps involved in getting it done?

When the student requests a breakdown, Gemini gets the selected task’s details and the chosen profile. For a planner, it considers the deadline and priority. For an adapter, the first step has to fit the available time. If Gemini is unavailable or the suggested times don’t add up, the app generates a checklist using local rules. The student can see which one produced the suggestion.

The student can accept the checklist, edit the steps and redistribute the minutes, or reject it. They can also remove a checklist later. Finishing all the steps counts as one completed assignment in the daily summary.
