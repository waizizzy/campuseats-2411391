import { Link, useParams } from "react-router";
import { useVendors } from "../hooks/useVendors.js";
import { useAuth } from "../hooks/useAuth.js";
import { useLocalStorage } from "../hooks/useLocalStorage.js";
import MenuList from "../components/MenuList.jsx";
import { Loading, ErrorMessage } from "../components/Status.jsx";

// The :id part of /vendor/:id arrives through useParams().
function VendorPage() {
  const { id } = useParams();
  const { vendors, loading, error, reload } = useVendors();
  const { user } = useAuth();

  // Each signed-in user gets their own saved category.
  // Guests use All and do not save their selection.
  const storageKey = user ? `ce-category-${user.uid}` : "ce-category-guest";

  const [selectedCategory, setSelectedCategory] = useLocalStorage(
    storageKey,
    "All",
    Boolean(user),
  );

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} onRetry={reload} />;

  const vendor = vendors.find((v) => v.id === id);

  if (!vendor) {
    return (
      <section>
        <h2 className="section-title">Vendor not found</h2>
        <p className="muted">
          There is no vendor called “{id}”. <Link to="/">Back to vendors</Link>
        </p>
      </section>
    );
  }

  // Get categories from all vendors so the preference remains available
  // even when switching between vendors.
  const categories = [
    "All",
    ...new Set(vendors.flatMap((v) => v.menu.map((item) => item.category))),
  ];

  // Display only items matching the selected category.
  const filteredMenu =
    selectedCategory === "All"
      ? vendor.menu
      : vendor.menu.filter((item) => item.category === selectedCategory);

  return (
    <section>
      <p>
        <Link to="/">← All vendors</Link>
      </p>
      <h2 className="section-title">{vendor.name}</h2>
      <p className="muted">
        {vendor.location} · {vendor.openHours}
      </p>

      <div className="category-filter">
        <label htmlFor="category">Filter by category: </label>
        <select
          id="category"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <MenuList items={filteredMenu} />
    </section>
  );
}

export default VendorPage;
