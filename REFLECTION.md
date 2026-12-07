***

# Week 1 reflection

### Answer each question in 1–3 sentences, in your own words:

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?

    > Building a UI imperatively means you are writing step-by-step on how to build the UI and it focuses on the process. Meanwhile, building UI declaratively means you are only describing what the UI should look like based on the current data state, which React will automatically find the most efficient way to update the actual DOM to match what you have described.

2. Why must a component name start with a capital letter?

    > Inside a tag `(<></>)`, React's JSX syntax determine what is inside it based on the first letter of the tag. For example, lowercase tags like `<div> </div>` means it's a HTML element while an uppercase like `<Button> </Button>` means it's a custom component that a developer has created.

3. What does a fragment `<>...</>` do, and why not just use a `<div>`?

    > In React, all components and contents must be returned in a single parent element, and fragment does exactly that. It encapsulates all its content and send it as one, thus also making sure it does not send an extra unnecessary wrapper node to the actual DOM. Relying solely on `<div>` tags would eventually clutter the DOM tree, which actually breaks the CSS layout and possibly ruining the HTML resulting in an invalid state.

4. Name one benefit of splitting the UI into small components.

    > One of the benefit would be the reusability of the components. This is especially crucial for components that usually repeats the same structure over and over again, like clickable buttons or brand/institutional logos.

---

# Week 6 reflection

### Answer each question in 4-8 sentences, in your own words:

1. Explain, step by step, what happens from the moment you click Place order until the new order appears on your Orders page. Name the functions in your own code that run, and say why you never call setOrders yourself.

    > When Place order is clicked, the `handleSubmit` function inside ![React][react] `CheckoutForm.jsx` will be triggered which will check for validation and if valid, calls `onPlaceOrder(values)` function. This function pass the ongoing process to the `handlePlaceOrder` in ![React][react] `CheckoutPage.jsx`, that awaits `placeOrders` from ![JS][js] `orders.js` that groups cart items by their respective `vendorId` and write one order for each individual vendor to Firestore using the `writeBatch` function. By logic, after successfully placing the order, we'd need to clear the cart again, so the `clearCart` function in ![React][react] `CartProvider.jsx` will be called and runs `navigate('orders')` to open ![React][react] `OrdersPage.jsx`. This page would then runs `useMyOrders` from ![JS][js] `useMyOrders.js` to call `subscribeToMyOrders`, whose `onSnapshot` listener would queries `studentUid == uid` and completely rergisters the new order. `setOrders` is never called on my own because Firestore is used as the true source and `onSnapshot` would automatically push every live change into the React state.

2. Why is `orders` a top-level collection, and why does each order copy vendorName and each item’s name and price instead of storing only IDs?

    > `orders` is a top-level collection so that orders (from students, `'studentUid', '==', uid` in ![JS][js] `orders.js`) can be queried directly without having to scan the whole subcollections, making the Firestore Security Rules simple under only a single `/orders/{orderId}` path. Directly copying the `vendorName` and each item's `name` and `price` in `placeOrders` function inside ![JS][js] `orders.js` would help to preserve an accurate receipt history even if the vendor edits or deletes menu items later. Firestore doesn't support SQL joins, so storing those fields directly also helps ![React][react] `OrdersPage.jsx` to render in one query instead of tedious document reads for all vendors and items just to display.

3. Your personal feature: which Firestore path and fields hold its data, and which line of your code reads it? Paste that line.

    > My personal feature (Daily special with countdown) stores its data in Firestore at the document path `vendors/{vendorId}/menu/{itemId}`. On each menu item that will be a special menu, the two fields are registered for them which is `special` (set as boolean `true`) and `specialEndsAt` (a Firestore Timestamp, seeded using Timestamp.fromDate(...) in ![JS][js] `vendors.js` or can be edited directly in the Firebase Console). The up and running Firestore would read values inside `subscribeToMenu` in ![JS][js] `vendors.js`, which uses `onSnapshot` to display each vendor's menu items (including those with `special` and `specialEndsAt`) to both ![React][react] `HomePage.jsx` and ![React][react] `VendorPage.jsx`. Both pages then would pick the item with `special === true` and pass its `specialEndsAt` Timestamp to ![React][react] `SpecialBanner.jsx`.jsx, which calls `specialEndsAt.toMillis()` to initiate the 1-second countdown timer run. Because `subscribeToMenu` uses `onSnapshot`, editing `specialEndsAt` in the Firebase Console pushes the new Timestamp immediately and updates the countdown live without needing to refresh the webpage or the console.

4. (*Optional*) Which is better for the shop, delete or soft-cancel?

    > Soft-cancel is much better for the shop (`status: Cancelled`), well actually, even in real-life applications and websites, it's better to store cancellation histories because it helps the developers and marketing team to audit and track these orders. It is also helpful as a piece of evidence for any upcoming cases from both users and developers, and serve as user feedback for the developers to diagnose any recurring issues.

[js]: https://cdn.simpleicons.org/javascript?size=16
[react]: https://cdn.simpleicons.org/react?size=16