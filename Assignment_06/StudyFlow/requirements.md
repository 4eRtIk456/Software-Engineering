# StudyFlow — Feature contract

## Baseline and scope
StudyFlow is a small task management application designed for university students who need to organize academic assignments and understand which tasks require immediate attention. Students often have several deadlines across different subjects, and a simple priority indicator can help them decide what to work on first. The selected feature is creating a task and automatically calculating its priority from the number of days remaining until its deadline. The user enters a task title, a subject and a deadline expressed as a whole number of days. The application validates all three inputs before adding a task to the list. Each accepted task displays the normalized title, subject, deadline and calculated priority. Invalid submissions display clear feedback without changing existing tasks. Both implementations must follow the same validation rules and priority thresholds. The code-based implementation uses HTML, CSS and JavaScript, while the low-code alternative is planned for MIT App Inventor. Only fictional academic examples are used. The scope excludes authentication, external services, persistent storage, notifications and editing or deleting tasks. Tasks remain available during the current session only. The starting point is an empty task list and a feature specification. The comparison will use identical test inputs and observed results rather than assumed platform capabilities.

## Acceptance criteria
- AC-01: Valid submission adds exactly one task.
- AC-02: Trimmed title length 1–100 and subject length 1–50, measured in UTF-16 units.
- AC-03: Trimmed deadline contains only ASCII digits and represents an integer 0–365.
- AC-04: 0–1 Urgent; 2–3 High; 4–7 Medium; 8–365 Low.
- AC-05: Invalid input displays an error and does not change the list.
- AC-06: Repeated valid submissions append separate tasks; user text is displayed literally.

## Inputs and outputs
Three text fields: title, subject, days. Output: task row with title, subject, days, priority, or an error. Example: Prepare slides / Philosophy / 2 → High. Empty initial list. Insertion order. Validation order: title, subject, days.
