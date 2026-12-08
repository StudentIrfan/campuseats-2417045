# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1
- Tool(s): None
- What I asked for:
- What I kept, changed or rejected, and why:
- One thing the AI got wrong and how I fixed it:

## Week 2
- Tool(s): None
- What I asked for:
- What I kept, changed or rejected, and why:
- One thing the AI got wrong and how I fixed it:

## Week 3
- Tool(s): None
- What I asked for:
- What I kept, changed or rejected, and why:
- One thing the AI got wrong and how I fixed it:

## Week 4
- Tool(s): ChatGPT-6
- What I asked for: I actually asked ChatGPT to implement the whole Lab 4 Sheet because I really struggled to understand the instructions inside. However, I didn’t give permission to tamper with my local files and GitHub, I only asked for it to give the full coding suggestions in my browser.
- What I kept, changed or rejected, and why: After understanding the flow of the new logics, I did everything myself. However, there were some logics that I agreed with ChatGPT and used it for my own. The rest are arguably correct, but for me it changed too much from the initial coding logic so I rejected them all and reused the codes from Lab 3.
- One thing the AI got wrong and how I fixed it: The AI thought that the instructions are meant to throw away the previous works and start anew, in which there were lots of parts in the codings that are contradicting with what should have been implemented according to the sheet.

## Week 5
- Tool(s): Google Gemini
- What I asked for: I asked for Gemini to suggest solutions for the optional stretch task on implementing a forgot password option in the Login page.
- What I kept, changed or rejected, and why: I kept wrapping `sendPasswordResetEmail(auth, email)` inside `resetPassword(email)` in ![React][react] `AuthProvider.jsx` so all Firebase Auth calls stay in one place, along with the empty-email check, separate `resetting` state, and confirmation message in ![React][react] `LoginPage.jsx`. Instead of reusing the existing `.link` class (which uses white text for the green header and would be invisible on the white card), I used dedicated `.forgot-link` and `.field-success` classes.
- One thing the AI got wrong and how I fixed it: One thing the AI got wrong and how I fixed it: When adding the `.forgot-link` and `.field-success` rules to ![CSS][css] `index.css`, the edit matched `.field-error` in two different sections and accidentally inserted duplicate ![CSS][css] CSS rules. I inspected ![CSS][css] `index.css` and removed the duplicated block so the styles are only defined once.

## Week 6
- Tool(s): Google Gemini
- What I asked for: Give suggestions on which part of the project do I need to change to complete the Optional Task which is to have the soft-cancel feature instead of permanent delete(s).
- What I kept, changed or rejected, and why: Gemini gave me a few suggestions, but I rejected most of them because it's far too complex, in which the session concluded with me only editing the ![JS][js] `orders.js` to complete the task by following the hints it gave me on that.
- One thing the AI got wrong and how I fixed it: Gemini overcomplicated things by suggesting changes to different parts of the project instead of keeping the logic inside the `services` layer only. I fixed it by keeping everything inside ![JS][js] `orders.js`, updating `cancelOrder` to use `updateDoc(..., { status: 'Cancelled' })`, filtering `order.status !== 'Cancelled'` in JavaScript inside `subscribeToMyOrders` (to avoid needing a Firestore composite index), and removing the unused `deleteDoc` import.

## Week 7
- Tool(s): Google Gemini
- What I asked for: Give some hints on how to complete TODO(s) sections in `firestore.rules` and also the optional task on adding a time limit to TODO 6. I was actually quite clueless on settling the tasks related to `firestore.rules` so I had to ask Gemini to give me a few more hints.
- What I kept, changed or rejected, and why: For the most part, I kept its work, especially the sections that completes the optional task given, as I do not know the correct addition myself, especially after the successful testing in Rules Playground. However for some TODO(s) 4-6, I suppose it is because of the hallucination rate of Gemini, it changed most of the already given coding so I had to change them back myself and configure how to incorporate its ideas into the task.
- One thing the AI got wrong and how I fixed it: Gemini told me to tweak some coding in the CampusEats project, which is contradictory to the task's instruction, so I ended up discarding that suggestion and told it to stick to `firestore.rules` only. After that, it gave me the different version of `firestore.rules`, which can successfully encompass all the instructions given in the tasks I gave it.

## Week 8
- Tool(s): Google Gemini
- What I asked for: 
- What I kept, changed or rejected, and why: 
- One thing the AI got wrong and how I fixed it: 

[js]: https://cdn.simpleicons.org/javascript?size=16
[react]: https://cdn.simpleicons.org/react?size=16
[css]: https://cdn.simpleicons.org/css?size=16