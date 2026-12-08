# Course Reflections — React & Firebase

## Week 1 Reflection

### Answer each question in 1–3 sentences, in your own words:

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?

    Building a UI imperatively means you are writing step-by-step on how to build the UI and it focuses on the process. Meanwhile, building UI declaratively means you are only describing what the UI should look like based on the current data state, which React will automatically find the most efficient way to update the actual DOM to match what you have described.

2. Why must a component name start with a capital letter?

    Inside a tag `(<></>)`, React's JSX syntax determine what is inside it based on the first letter of the tag. For example, lowercase tags like `<div> </div>` means it's a HTML element while an uppercase like `<Button> </Button>` means it's a custom component that a developer has created.

3. What does a fragment `<>...</>` do, and why not just use a `<div>`?

    In React, all components and contents must be returned in a single parent element, and fragment does exactly that. It encapsulates all its content and send it as one, thus also making sure it does not send an extra unnecessary wrapper node to the actual DOM. Relying solely on `<div>` tags would eventually clutter the DOM tree, which actually breaks the CSS layout and possibly ruining the HTML resulting in an invalid state.

4. Name one benefit of splitting the UI into small components.

    One of the benefit would be the reusability of the components. This is especially crucial for components that usually repeats the same structure over and over again, like clickable buttons or brand/institutional logos.

## Week 6 Reflection

### Answer each question in 4-8 sentences, in your own words:

1. Explain, step by step, what happens from the moment you click Place order until the new order appears on your Orders page. Name the functions in your own code that run, and say why you never call setOrders yourself.

    When Place order is clicked, the `handleSubmit` function inside ![React][react] `CheckoutForm.jsx` will be triggered which will check for validation and if valid, calls `onPlaceOrder(values)` function. This function pass the ongoing process to the `handlePlaceOrder` in ![React][react] `CheckoutPage.jsx`, that awaits `placeOrders` from ![JS][js] `orders.js` that groups cart items by their respective `vendorId` and write one order for each individual vendor to Firestore using the `writeBatch` function. By logic, after successfully placing the order, we'd need to clear the cart again, so the `clearCart` function in ![React][react] `CartProvider.jsx` will be called and runs `navigate('orders')` to open ![React][react] `OrdersPage.jsx`. This page would then runs `useMyOrders` from ![JS][js] `useMyOrders.js` to call `subscribeToMyOrders`, whose `onSnapshot` listener would queries `studentUid == uid` and completely rergisters the new order. `setOrders` is never called on my own because Firestore is used as the true source and `onSnapshot` would automatically push every live change into the React state.

2. Why is `orders` a top-level collection, and why does each order copy vendorName and each item’s name and price instead of storing only IDs?

    `orders` is a top-level collection so that orders (from students, `'studentUid', '==', uid` in ![JS][js] `orders.js`) can be queried directly without having to scan the whole subcollections, making the Firestore Security Rules simple under only a single `/orders/{orderId}` path. Directly copying the `vendorName` and each item's `name` and `price` in `placeOrders` function inside ![JS][js] `orders.js` would help to preserve an accurate receipt history even if the vendor edits or deletes menu items later. Firestore doesn't support SQL joins, so storing those fields directly also helps ![React][react] `OrdersPage.jsx` to render in one query instead of tedious document reads for all vendors and items just to display.

3. Your personal feature: which Firestore path and fields hold its data, and which line of your code reads it? Paste that line.

    My personal feature (Daily special with countdown) stores its data in Firestore at the document path `vendors/{vendorId}/menu/{itemId}`. On each menu item that will be a special menu, the two fields are registered for them which is `special` (set as boolean `true`) and `specialEndsAt` (a Firestore Timestamp, seeded using Timestamp.fromDate(...) in ![JS][js] `vendors.js` or can be edited directly in the Firebase Console). The up and running Firestore would read values inside `subscribeToMenu` in ![JS][js] `vendors.js`, which uses `onSnapshot` to display each vendor's menu items (including those with `special` and `specialEndsAt`) to both ![React][react] `HomePage.jsx` and ![React][react] `VendorPage.jsx`. Both pages then would pick the item with `special === true` and pass its `specialEndsAt` Timestamp to ![React][react] `SpecialBanner.jsx`, which calls `specialEndsAt.toMillis()` to initiate the 1-second countdown timer run. Because `subscribeToMenu` uses `onSnapshot`, editing `specialEndsAt` in the Firebase Console pushes the new Timestamp immediately and updates the countdown live without needing to refresh the webpage or the console.

4. (*Optional*) Which is better for the shop, delete or soft-cancel?

    Soft-cancel is much better for the shop (`status: Cancelled`), well actually, even in real-life applications and websites, it's better to store cancellation histories because it helps the developers and marketing team to audit and track these orders. It is also helpful as a piece of evidence for any upcoming cases from both users and developers, and serve as user feedback for the developers to diagnose any recurring issues.

## Week 7 Reflection

### Answer each question in 4-8 sentences, in your own words:

1. Copy one rule from your firestore.rules (the order or the menu rule) and explain it line by line: who is allowed, and which condition stops everyone else.

    All menu items (classified as documents in Firestore) are under a vendor's `menu` subcollection (full path vendors/{vendorId}/menu/{itemId}), and each menu would include fields such as available, category, name, price, and for certain menu(s), special and specialEndsAt. The rules for menu is implemented using the ruling code `match /menu/{itemId}` that is nested under `match /vendors/{vendorId}`, applied to every menu item document. The first line `allow read: if true;` allows anyone, regardless of roles, to read (view) menu items so that the vendor pages can display all menus, with the condition that the vendor and menu items exist (`if true;`). The next line `allow write: if ...` is created to restrict creating, updating, or deleting a menu item to only certain permitted roles, which are admins and vendor owners. `isAdmin()` allows an admin (those with `role == 'admin'` in their `users/{uid}`) to seed the whole menu and also manage them. `signedIn() && vendorOwner(vendorId) == request.auth.uid` reads the parent vendor document's `ownerUid` through the field `vendorOwner(vendorId)` and allows only the vendor's owner (signed in) to edit its menu. All other roles that are not mentioned here would fail the Rules Playground, which Firestore will rejects with the message `permission-denied`.

2. For users, vendors, menu and orders: who can read and who can write each one, according to your rules?

    For `users`, only they themselves and the admins can read a profile. A user can create their own document but restricted to the role `student` (they cannot register as vendor owners/admins) and update it if `role` stays unchanged, while admins can change user roles or even delete them. For `vendors`, anyone an read approved vendors (approved by admins), while unapproved ones can only be read by their respective owners (before approval, they're still enrolled as students, not vendor owners), but admins can both read and update that request for approval. Creating a vendor is allowed for admins or students who applies to open a vendor, though as mentioned earlier, they would need approval from the admins. Updating a vendor is allowed for admins and approved vendor owners, though deleting a vendor is strictly limited to admins. For `menu`, anyone can read all approved menu items, while creating, updating, or deleting menu items are only allowed for admins and vendor owners. `orders` on the other hand are readable by the ordering student `studentUid`, the responsible vendor owner, and admins. Any signed-in students can create an order for themselves, change their `pickupTime`, and they have the option to cancel that order with the condition that the status of the order is 'Received' (other status disables cancellation) and cancellations are requested not more than 5 minutes after the orders are placed. Vendor owners can progress an order's status in sequence of Received -> Preparing -> Ready -> Collected.

3. Why is hiding the vendor buttons in React not enough to stop a student changing a menu price? What actually stops it?

    Hiding vendor buttons (Dashboard link) for students, specifically in ![React][react] `Header.jsx`, is not enough. It only removes the button from the screen, they can still access it by using `localhost:5173/dashboard` on their webpage link. To prevent this we implemented guarding of that case with ![React][react] `RoleRoute.jsx`, but even that only runs inside student's browser. They can still open the browser console (using `F12` or right click `Inspect`) and call `updateDoc` directly on Firestore. So to completely prevent them from accessing the feature is to actually set rules in the Firestore itself, because that's where all the aforementioned cases end up at. This can be done using Firestore Security Rules (`firestore.rules`), which runs directly on Firebase's servers before any data is tampered with. Now when a student tries to update a menu item, Firestore will check the relevant rule (supposedly `match /menu/{itemId}`), verifies `request.auth.uid`, rejects the write with `permission-denied`.

## Week 8 Reflection

### Answer each question in 4-8 sentences, in your own words:

1. List your tests (at least 3). For each: what it checks, and what bug it would catch.

    So far in this project, it has four test files that incorporates twelve passing tests in total, which are responsible to cover most of the logics and ![React][react] React components that are crucial for testing. The naming convention for each file follows the exact file that they are testing (e.g. ![JS][js] `validation.js` is tested by ![JS][js] `validation.test.js`). Firstly, in ![JS][js] `validation.test.js`, we have three testing components that test `validateCheckout` function from ![JS][js] `validation.js`, it checks order validity, empty fields, and pickup time outside operating hours respectively. The second file is ![React][react] `MenuItemCard.test.jsx` which also have three test units responsible for checking the logics inside ![React][react] `MenuItemCard.jsx`. The three checks specified name and two decimal price formatting, `Add to cart` button function (`onAdd` calls), and also disabling the `Sold out` button for sold out or unavailable items. There's also ![React][react] `ProtectedRoute.test.jsx` which have two tests that mock `useAuth` to confirm that guests are redirected to the login page while signed-in users reach the orders page as usual, catching all possible route-guard bypasses or broken navigation. Lastly, ![JS][js] `features.test.js` uses `vi.useFakeTimers()` to test `getSpecialCountdown` in ![JS][js] `features.js` for 2 h 5 min remaining, under 1 min, an already-ended special, and a Firestore-style Timestamp, catching zero-padding mistakes, negative countdowns, or broken `toMillis()` handling.

2. Your deployment: the steps you ran, your live URL, and one problem you hit (e.g. 404 on refresh) with its fix.

    To deploy CampusEats, I first logged into the ![Firebase][firebase] Firebase CLI using the command line `firebase login`, and I also did an account confirmation by viewing my own project lists. After confirmation, I then ran the command `firebase init hosting`, using `dist` folder as my public directory without overwriting the existing `dist/index.html` file and configured as a single-page app. I also added `"firestore": { "rules": "firestore.rules" }` to ![JSON][json] `firebase.json` and `"deploy": "npm run build && firebase deploy"` to ![JSON][json] `package.json`. My live app's URL is https://campuseats-2417045.web.app/ with its correct role-based directories like /orders, /cart, /admin, /dashboard, and much more. When I ran `npm run deploy` (related to both `npm run build && firebase deploy`), I actually got an error message saying `Error: Error reading rules file firestore.rules`. This happened because apparently I need to store a local `firestore.rules` alongside the already configured rules in the ![Firebase][firebase] Firebase Console web UI ([Firebase Console](https://console.firebase.google.com/)). After copying `firestore.rules` into CampusEats's local project folder, the issue is then solved and the command ran smoothly as it should have.

3. One decision from Weeks 5–8 you would make differently now, and why.

    One decision I would have made differently is that I would have stored `firestore.rules` in local since the beginning of the ![Firebase][firebase] Firebase phase of this project (Week-5) instead of only editing the rules in the ![Firebase][firebase] Firebase Console web UI. Besides the fact that it gave me the only problem that I had during CampusEats deployment, it's actually really tedious to switch windows to track the `firestore.rules` while building CampusEats's coding logic, and vice versa, especially at critical and pivotal moments where I tampered with it a lot during Week-6 until Week-8. There's even this moment where the `todos-only` rules was still there from the Lab 7: Part A code-along, and it gave me some troubles back then as well when I was implementing some CampusEats features. It's also really hard to code, including tracking and debugging errors when writing the code in the console since it's not as complete and comfortable as Visual Studio Code's coding space.

[js]: https://cdn.simpleicons.org/javascript?size=16
[react]: https://cdn.simpleicons.org/react?size=16
[json]: https://api.iconify.design/material-icon-theme/json.svg?height=16
[firebase]: https://cdn.simpleicons.org/firebase?size=16