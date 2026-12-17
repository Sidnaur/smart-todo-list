# Smart To-Do List | User modeling

Two students can have the same report to write and need different help. One wants to know what to finish before tomorrow’s deadline. The other has 15 minutes between classes and wants to know what they can start now. We designed the two profiles around those decisions.

Users choose **Structured Planner** or **Flexible Adapter** in the header. Each profile has its own task list and suggestion history in the browser. Switching profiles changes the active list, so enter the same task in both profiles to compare their behavior.

## Structured Planner

The planner wants to meet deadlines and avoid last-minute conflicts. They usually enter due dates in advance, review their schedule and set priorities. When several tasks are due together, they can miss a deadline or spend too much time deciding what to do first.

They prefer a chronological list, clear warnings and reminders they can adjust.

| Design choice | Why it helps |
| --- | --- |
| Require a deadline and sort pending tasks by due date | The planner can see which commitment comes first without checking each task individually. |
| Suggest high priority for overdue tasks and those due within 24 hours | A deadline can draw attention to a task while the planner decides how important it is. |
| Offer a reminder two hours before a future deadline | The planner can accept the lead time, change it or decline. Reminders appear in the app while it is open. |
| Show the next deadline and overdue count in the daily summary | The planner can review missed commitments and see what comes next. |

## Flexible Adapter

The adapter wants to make steady progress around a changing schedule. They often choose work based on how much time they have and postpone large tasks when they cannot finish them in one sitting.

They prefer to enter a time estimate, adjust their available minutes and choose a manageable next action.

| Design choice | Why it helps |
| --- | --- |
| Make deadlines optional and ask how many minutes are free | The adapter can record work before knowing exactly when to do it. |
| Recommend a task that fits the available time | The app suggests the longest fitting task in the morning and the shortest later in the day. The user can choose another fitting task. |
| Offer a short first step for tasks over 20 minutes that have waited at least two days | The user can start with up to 15 minutes, or less if time is limited. The checklist keeps the remaining work visible. |
| Show minutes remaining and a seven-day completion chart | The adapter can judge the workload and see progress across days with different schedules. |

## One task in both profiles

Consider a 60-minute lab report due tomorrow at 9 a.m. At 3 p.m. today, the student has 15 minutes free.

- **Structured Planner** suggests raising the report’s priority and offers a 7 a.m. reminder. The student can move the reminder to 8 a.m. if that fits their routine.
- **Flexible Adapter** excludes the full report from tasks that fit the 15-minute break. If the student chooses **Suggest steps**, the first suggested step must fit those 15 minutes. For example, they could organize their results for 15 minutes and spend the remaining 45 minutes drafting and reviewing the report.

These are examples of expected behavior. The morning and afternoon preferences are design assumptions that users can override.

## How users control recommendations

Local rules handle priority, reminders and time matching. Selecting **Suggest steps** requests a checklist for one task. When Gemini is configured, the server sends the selected task’s title, duration, deadline, profile and either priority or available minutes. The planner prompt emphasizes urgency. The adapter prompt limits the first step to the available time.

If Gemini is unavailable or the proposed durations are invalid, local rules provide a checklist. Each proposed checklist shows its source and a short explanation.

- **Accept** attaches the checklist to the task.
- **Modify** lets the user change the step names and durations while keeping the original total.
- **Reject** dismisses the proposal and leaves the task intact.

Users can also remove an accepted checklist. Completing all steps counts as one completed task in the daily summary. The suggestion history records the user’s decisions.
