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
- Cart,
