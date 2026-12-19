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
- One thing the AI got wrong and how I fixed it: When adding the `.forgot-link` and `.field-success` rules to ![CSS][css] `index.css`, the edit matched `.field-error` in two different sections and accidentally inserted duplicate ![CSS][css] CSS rules. I inspected ![CSS][css] `index.css` and removed the duplicated block so the styles are only defined once.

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
- What I asked for: I struggled really hard with the optional stretch task on perfecting my Lighthouse analysis result on my own, so I asked for Gemini's suggestions for help. I exported the result as ![JSON][json] `Result.json` and asked for hints on which files and settings I need to tweak to hit that 100 on all the aspects (Previously it was: Performance 97, Accessibility 100, Best Practices 100, SEO 82).
- What I kept, changed or rejected, and why: I followed its hints to add ![TXT][txt] `public/robots.txt` and a meta description in ![HTML][html] `index.html`, split Auth from Firestore and lazy-load routes (![JS][js] `firebase-auth.js`, ![React][react] `App.jsx`, ![JS][js] `useVendors.js`, ![React][react] `HomePage.jsx`), inline ![CSS][css] CSS and enable source maps in ![JS][js] `vite.config.js`, and set caching headers in ![JSON][json] `firebase.json` with stable heights in ![CSS][css] `index.css`. I rejected switching `onSnapshot` to `getDocs` since it contradicts with Lab 6 instructions that implements live updates, and pushed my Week 8 progress (All complete except ![MD][md] `AI_USAGE.md` and changes for improving Lighthouse results).
- One thing the AI got wrong and how I fixed it: Its initial hints for logic implementation, specifically the lazy-loading and layout actually broke the webapp's `/admin` and `/dashboard` which was working just fine beforehand. It suddenly gives blank page when the navigation happens, and when inspected, it turns out the browser was still using a cached index.html that points to the now-deleted old ![JS][js] JS traces, thus throwing an error. Somehow, after implementing the hints, Performance also dropped to 94. I fixed both of these problems by adding a `Cache-Control` which is `no-cache` in ![JSON][json] `firebase.json` with a `vite:preloadError` reload handler in ![React][react] `main.jsx`, plus a short intro line in ![React][react] `HomePage.jsx` so LCP paints immediately, which helps Performance to reach 100.

## Week 9
- Tool(s): Google Gemini
- What I asked for: I already had a grasp on how to solve the optional stretch task, but I wanted Gemini to validate my thoughts. I asked Gemini to first give its suggestions on how to complete the task, and explain its thought process to compare with mine.
- What I kept, changed or rejected, and why: For the small additions inside ![JS][js] `sw.js`, the suggestions are in line with my plan, so I kept them all. This includes adding ![HTML][html] `offline.html` inside service worker's `SHELL` and also adding the fallback if offline inside the `.catch()` function. However, I changed its implementation of ![HTML][html] `public/offline.html` since Gemini did it by creating another file ![CSS][css] `offline.css` to complement the designs even though they were minimal. So instead, I combined it all under the same file ![HTML][html] `public/offline.html`.
- One thing the AI got wrong and how I fixed it: [Unrelated to the optional task] When I tested on my own laptop, Start Menu and Desktop icons did not show the Tasks list, which according to both Gemini and the Lab Sheet, it would've shown. But only right-clicking the pinned app on my taskbar works, and I had to bump VERSION to `campuseats-v2` and reinstall the app for the new `Today's special` shortcut to appear.

[js]: https://cdn.simpleicons.org/javascript?size=16
[json]: https://api.iconify.design/material-icon-theme/json.svg?height=16
[react]: https://cdn.simpleicons.org/react?size=16
[css]: https://cdn.simpleicons.org/css?size=16
[html]: https://cdn.simpleicons.org/html5?size=16
[md]: https://api.iconify.design/material-icon-theme/markdown.svg?height=16
[txt]: https://api.iconify.design/material-icon-theme/document.svg?height=16