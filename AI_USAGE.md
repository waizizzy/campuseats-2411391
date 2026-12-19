# Week 1 reflection

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?

Imperative UI means we manually tell the browser how to change the UI using DOM code. Declarative UI in React means we describe what the UI should look like, and React updates it when the data changes.

2. Why must a component name start with a capital letter?

A React component must start with a capital letter so React can recognize it as a custom component instead of a normal HTML element.

3. What does a fragment <>...</> do, and why not just use a `<div>`?

A fragment allows us to group multiple elements without adding an extra DOM element. It keeps the HTML structure cleaner than using an unnecessary `<div>`.

4. Name one benefit of splitting the UI into small components.

Splitting the UI into small components makes the code easier to read, maintain, reuse, and debug.

## Week 3 — Forms, Lifted State and Effects

- **Tools used:** ChatGPT and VS Code.
- **What I asked:** I asked for help converting vendor data into JSON, fetching it with `useEffect`, implementing a cart with quantity controls, creating a checkout form with validation, and adding a category filter.
- **What I kept or changed:** I used the suggestions as a guide and adapted the code to my existing CampusEats project. I kept the vendor cards and menu layout, added quantity-based cart lines, implemented checkout validation, and added category buttons that filter the menu.
- **One thing the AI got wrong:** The initial `CartItem.jsx` code used CSS class names that did not match the supplied `index.css`. I corrected the class names to match the starter stylesheet.

## Week 4 – React Router, Context API and Custom Hooks

### AI Assistance

AI assistance was used to help understand and implement the Week 4 requirements in the CampusEats React application.

The assistance included:

1. **Custom Hooks:** Understanding and implementing `useLocalStorage`, `useVendors`, and `useCart`.
2. **Context API:** Implementing `CartContext` and `CartProvider` to manage shared cart and order states.
3. **React Router:** Configuring routes for the homepage, vendor pages, cart, orders, and not-found page.
4. **Component Refactoring:** Updating existing components to use Context API and React Router.
5. **Personal Feature:** Implementing category filtering using `useSearchParams` so the selected category is stored in the URL and remains selected after refreshing the page.
6. **Debugging:** Identifying and resolving import path and component integration issues.

### Testing and Verification

The application was tested manually to verify:

- Cart data persists after refreshing the page.
- Adding the same item increases its quantity.
- Checkout creates an order and clears the cart.
- Order history displays successfully.
- All routes display the expected pages.
- Category filtering works through URL query parameters.

All listed functionality was manually tested and worked as expected.

## Week 5 – Firebase Authentication and Personalised Category Preference

### AI Assistance

- **Tools used:** ChatGPT, VS Code, Firebase Console, browser developer tools, and PowerShell.
- **What I asked:** I asked for guidance on integrating Firebase Authentication, understanding the supplied Week 5 starter project, implementing my assigned personal feature (remembering each user's preferred category), transferring the completed Week 5 application into my original Git repository, and debugging application errors.
- **What I kept or changed:**
  1. Integrated the lecturer's Week 5 starter files into my original CampusEats repository while preserving my Git history and existing documentation.
  2. Used Firebase Authentication with email/password and Google sign-in, including registration, login, and logout.
  3. Implemented per-user category preferences using the existing `useLocalStorage` custom hook.
  4. Used the localStorage key format `ce-category-<uid>` to store each signed-in user's preferred category.
  5. Ensured guests start with the `All` category and their selections are not saved.
  6. Updated `VendorPage.jsx` to filter menu items based on the selected category.
  7. Fixed an Orders page error caused by older order records using a different property name. Updated the display logic to support both `order.lines` and `order.items`.

### Testing and Verification

The application was manually tested to verify:

- Users can register, log in, and log out.
- Google sign-in is available.
- Guests are redirected to the login page when accessing protected routes.
- User A's preferred category remains selected after refreshing the page.
- Guests start with the `All` category.
- User B has a separate category preference from User A.
- Switching between accounts preserves each user's saved category.

## Week 6 – Cloud Firestore: CRUD and Real-Time Data

### Tools used

- ChatGPT for guidance, debugging, code explanations and documentation.
- Firebase Console for creating the Firestore database, seeding data and testing real-time updates.
- Visual Studio Code for implementing and testing the React application.
- Git and GitHub for version control.

### What I asked

- How to migrate vendor and menu data from JSON into Cloud Firestore.
- How to implement real-time subscriptions using `onSnapshot()`.
- How to store customer orders in Firestore using batch writes.
- How to implement pickup time updates and order cancellation.
- How to filter menu items using Firestore queries based on category.
- How to debug compilation errors and maintain category dropdown options.

### What I kept or changed

- Used the suggested Firestore service functions for vendor subscriptions, menu subscriptions, seeding and order management.
- Implemented Firestore queries using `where()` to filter menu items by category.
- Maintained the existing per-user category preference using localStorage and the user's UID.
- Modified the category dropdown logic to preserve previously discovered categories and prevent duplicate "All" options.
- Tested the application using two browser sessions and verified that Firestore changes appeared without refreshing.

### One thing the AI got wrong

The AI initially provided category dropdown logic that caused previously available categories to disappear when a filter was selected. It also produced a version that could add duplicate "All" options. I tested the implementation, identified the problems and worked with the AI to correct the logic. I learned that filtered query results should not be the only source of dropdown options.

## Week 8 – Performance, Testing and Firebase Hosting

### AI Assistance

- **Tools used:** ChatGPT, Visual Studio Code, Firebase Console, Firebase CLI, PowerShell and Vitest.
- **What I asked:** I asked for guidance on implementing React performance improvements, setting up automated tests using Vitest and React Testing Library, configuring Firebase Hosting, preparing the deployment configuration and debugging issues during development.
- **What I kept or changed:**
  1. Used `React.memo` for the `MenuItemCard` component to reduce unnecessary re-rendering.
  2. Used `React.lazy` and `Suspense` to lazy-load the AdminPage, DashboardPage and SeedPage components.
  3. Created automated tests for checkout validation, menu item interactions, protected routes, category filtering and the Counter component.
  4. Configured Vitest with the `jsdom` environment and React Testing Library.
  5. Added a deployment script in `package.json` to build and deploy the application using Firebase CLI.
  6. Configured Firebase Hosting to use the `dist` directory and enabled SPA URL rewriting.
  7. Deployed both the React application and Firestore security rules to my Firebase project.
  8. Updated `README.md` with the live application URL and project information.

### Testing and Verification

The application was tested to verify:

- All 14 automated tests passed across 5 test files.
- The production build completed successfully.
- AdminPage, DashboardPage and SeedPage were generated as separate JavaScript chunks.
- Firebase Hosting deployment completed successfully.
- Firestore security rules compiled and deployed successfully.
- The live application loaded correctly and its main features worked.
- React Router routes could be accessed directly through the deployed website.

### One thing the AI got wrong

The AI initially suggested modifying `useLocalStorage.js` and `CartProvider.jsx` with additional `useCallback` and `useMemo` optimisations. However, these changes caused unexpected navigation and cart quantity issues in the application. I investigated the problem and restored the original working implementations. This taught me that optimisation suggestions should be tested carefully and should not be applied without checking their impact on the existing application.
