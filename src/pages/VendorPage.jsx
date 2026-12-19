import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router";
import { useVendor } from "../hooks/useVendor.js";
import { useAuth } from "../hooks/useAuth.js";
import { useLocalStorage } from "../hooks/useLocalStorage.js";
import { filterMenuByCategory } from "../features.js";
import MenuList from "../components/MenuList.jsx";
import { Loading, ErrorMessage } from "../components/Status.jsx";

function VendorPage() {
  const { id } = useParams();
  const { user } = useAuth();

  const storageKey = user ? `ce-category-${user.uid}` : "ce-category-guest";

  const [selectedCategory, setSelectedCategory] = useLocalStorage(
    storageKey,
    "All",
    Boolean(user),
  );

  // Subscribe to the complete menu.
  const { vendor, menu, loading, error } = useVendor(id, "All");

  // Keep previously discovered categories in the dropdown.
  const [categories, setCategories] = useState(["All"]);

  useEffect(() => {
    setCategories((previous) => [
      "All",
      ...new Set(
        [
          ...previous.slice(1),
          selectedCategory,
          ...menu.map((item) => item.category),
        ].filter((category) => category && category !== "All"),
      ),
    ]);
  }, [menu, selectedCategory]);

  // Filter the menu when the selected category changes.
  const filteredMenu = useMemo(
    () => filterMenuByCategory(menu, selectedCategory),
    [menu, selectedCategory],
  );

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;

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

      <MenuList
        items={filteredMenu.map((item) => ({
          ...item,
          vendorId: vendor.id,
          vendorName: vendor.name,
          vendorOwnerUid: vendor.ownerUid ?? null,
        }))}
      />
    </section>
  );
}

export default VendorPage;
