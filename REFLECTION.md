# Week 1 reflection

Answer each question in 1–3 sentences, in your own words.

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?

Imperative UI development means manually telling the browser how to create, update, and modify elements in the DOM. Declarative UI development in React means describing how the UI should look based on the current data or state, and React handles the updates.

2. Why must a component name start with a capital letter?

React uses capital letters to distinguish custom components from built-in HTML elements. For example, <Header /> is treated as a React component, while <header> is treated as a normal HTML element.

3. What does a fragment <>...</> do, and why not just use a <div>?

A fragment allows us to group multiple elements without adding an extra DOM element. It helps keep the HTML structure cleaner when we don't need an additional <div> wrapper.

4. Name one benefit of splitting the UI into small components.

Splitting the UI into smaller components makes the code easier to maintain and reuse. For example, we can create a VendorCard component and reuse it to display multiple vendors without repeating the same code.

# Week 6

## 1. Explain what happens from clicking Place Order until the new order appears on the Orders page.

When I click the Place Order button, the `handlePlaceOrder()` function in `CartPage.jsx` is called. It calls `placeOrders()` from `services/orders.js`, which groups the cart items by vendor and creates a separate order document for each vendor using a Firestore batch write. The batch is committed using `batch.commit()`, and each order includes details such as `studentUid`, `vendorName`, `items`, `total`, and `createdAt`. After a successful write, the cart is cleared and the user is redirected to the Orders page. The `useMyOrders()` hook subscribes to the user's orders through `subscribeToMyOrders()`, which uses `onSnapshot()` to listen for changes in Firestore. I never call `setOrders()` manually because the Firestore listener automatically receives updates and the hook updates the React state.

## 2. Why is orders a top-level collection, and why does each order copy vendorName and each item's name and price instead of storing only IDs?

The `orders` collection is placed at the top level because orders belong to students and should be queried independently of individual vendors. This allows the application to retrieve a student's orders using their `studentUid`, even if the orders involve different vendors. Each order stores `vendorName` so the application can display the vendor's name without needing another lookup. It also copies each item's name and price so that the order preserves the details at the time it was placed. If a vendor later changes a menu item's name or price, the existing order can still display the original information. This makes the order data easier to retrieve and display on the Orders page.

## 3. Personal feature: Which Firestore path and fields hold its data, and which line of your code reads it?

My personal feature is filtering menu items by category using a Firestore query. The menu data is stored at `vendors/{vendorId}/menu/{itemId}`, and each menu document contains a `category` field. When a user selects a category, the `subscribeToMenu()` function in `services/vendors.js` creates a query using `where('category', '==', category)`. The relevant line is:
query(menuRef, where('category', '==', category))

When the user selects `All`, the application subscribes to the complete menu collection instead. The selected category preference is also saved separately in localStorage using the user's UID, so different users can have their own preferences.

## Bugs Encountered

During development, I encountered a Vite compilation error because `db` was imported twice in `services/vendors.js`. This happened when I accidentally duplicated the Firebase import while updating the Firestore query. I fixed it by removing the duplicate import and keeping only one `db` import statement.

I also encountered an issue where the category dropdown displayed duplicate `All` options or lost previously available categories after filtering. This happened because the dropdown options were generated from the filtered menu results. I fixed it by maintaining the category options in React state and removing duplicate `All` entries using a filter condition.
