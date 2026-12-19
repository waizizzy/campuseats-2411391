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

# Week 7

## 1. Copy one rule from your firestore.rules and explain it line by line: who is allowed, and which condition stops everyone else?

One of the rules I implemented is the menu write rule:

allow write: if isAdmin()
|| (signedIn() && vendorOwner(vendorId) == request.auth.uid);

The `allow write` statement controls who can create, update or delete menu items. The `isAdmin()` condition allows administrators to manage menu items. The `signedIn()` condition checks that the user is authenticated before allowing the vendor ownership check. The `vendorOwner(vendorId) == request.auth.uid` condition ensures that the authenticated user is the owner of the shop associated with the menu item. The `||` operator means either an administrator or the shop owner can perform the operation. Therefore, ordinary students cannot modify menu items, even if they try to access Firestore directly.

## 2. For users, vendors, menu and orders: who can read and who can write each one, according to your rules?

For the `users` collection, users can read and update their own profiles, while administrators can manage user documents. Students cannot change their own role because the update rule requires their role to remain unchanged. For the `vendors` collection, everyone can read approved shops, while administrators and shop owners have additional access; only administrators can approve or delete shops. For the `menu` subcollection, anyone can read menu items, but only the shop owner or an administrator can create, update or delete them. For the `orders` collection, students can read their own orders, vendors can read orders belonging to their shops, and administrators can read all orders. Students can create their own orders, update only the pickup time while the order is still Received, and cancel their own Received orders. Vendors can update only the status of orders belonging to their shops.

## 3. Why is hiding the vendor buttons in React not enough to stop a student changing a menu price? What actually stops it?

Hiding vendor buttons in React is not enough because the user interface only controls what users can see and interact with on the screen. A student could still open the browser developer tools or use another method to send a direct request to Firestore. React's `RoleRoute` helps prevent users with the wrong role from accessing certain pages, but it does not provide actual database security. Firestore Security Rules provide the real protection because Google checks them whenever a client attempts to read or write data. In my project, the menu write rule checks whether the authenticated user is an administrator or the owner of the shop. I tested this using Rules Playground with my student account, and the attempt to change the Nasi Lemak price was denied. This confirms that the restriction is enforced by Firestore rather than just the React interface.

# Week 8 – Performance, Testing and Firebase Hosting

## 1. List your tests (at least 3). For each: what it checks, and what bug it would catch.

I created 14 automated tests across 5 test files using Vitest and React Testing Library. The `validation.test.js` tests check whether checkout information is valid, including the student's name, Mahallah and pickup time. These tests would catch cases where incomplete or invalid checkout information is accepted. The `MenuItemCard.test.jsx` tests check whether menu item details are displayed correctly, the Add to Cart button works and sold-out items cannot be added. The `ProtectedRoute.test.jsx` tests verify that guests are redirected and authenticated users can access protected routes. I also created tests for category filtering and the Counter component. All 14 tests passed successfully using `npm run test:run`.

## 2. Your deployment: the steps you ran, your live URL, and one problem you hit with its fix.

I deployed CampusEats using Firebase Hosting. First, I installed Firebase CLI, logged in using my Google account and connected my project directory to the existing Firebase project `campuseats-2411391`. I configured the public directory as `dist` and enabled the single-page application rewrite so React Router routes could work when accessed directly. I also added the Firestore rules configuration to `firebase.json` and created a deployment script that runs the production build before deploying. One issue I encountered was that Firebase asked whether it could overwrite the existing `dist/index.html`, so I selected No to preserve the Vite-generated build file. After running `npm run deploy`, both Hosting and Firestore rules were deployed successfully. My live application is available at https://campuseats-2411391.web.app/, and I verified that the application and its main features work online.

## 3. One decision from Weeks 5–8 you would make differently now, and why.

One decision I would make differently is to be more careful when applying performance optimisations to existing React hooks. During Week 8, I tried adding `useCallback` and `useMemo` to the local storage hook and cart provider. However, this caused unexpected problems with navigation and cart quantity controls. I decided to restore the original working implementations instead of forcing the changes. If I could do it again, I would use React Profiler first to identify which components actually need optimisation before changing their state management logic. This taught me that performance improvements should be based on actual measurements and should not affect the existing functionality of the application.
