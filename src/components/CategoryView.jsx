import {
  Milk,
  Carrot,
  Beef,
  Wheat,
  CupSoda,
  Popcorn,
  SprayCan,
  Snowflake,
  Package,
  ShoppingBag,
} from "lucide-react";
import { CATEGORIES } from "../utils/constants";

const CATEGORY_ICONS = {
  Dairy: Milk,
  Produce: Carrot,
  "Meat & Seafood": Beef,
  Bakery: Wheat,
  Beverages: CupSoda,
  Snacks: Popcorn,
  "Personal Care": SprayCan,
  Household: SprayCan,
  "Frozen Foods": Snowflake,
  Pantry: Package,
  Other: ShoppingBag,
};

const getCategoryIcon = (category) => CATEGORY_ICONS[category] || ShoppingBag;

const CategoryView = ({ items }) => {
  const groupByCategory = () => {
    const grouped = {};
    items.forEach((item) => {
      const category = item.category || CATEGORIES.OTHER;
      if (!grouped[category]) grouped[category] = [];
      grouped[category].push(item);
    });
    return grouped;
  };

  const categorizedItems = groupByCategory();
  const categories = Object.keys(categorizedItems).sort();

  if (categories.length === 0) {
    return null;
  }

  return (
    <div className="card mb-6">
      <h2
        className="text-xl font-semibold flex items-center gap-2 mb-5"
        style={{ color: "var(--ink)" }}
      >
        <Package
          className="w-5 h-5"
          style={{ color: "var(--accent)" }}
          strokeWidth={1.75}
        />
        Items by category
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {categories.map((category) => {
          const categoryItems = categorizedItems[category];
          const Icon = getCategoryIcon(category);
          const totalItems = categoryItems.reduce(
            (sum, item) => sum + item.quantity,
            0,
          );
          const totalPrice = categoryItems.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0,
          );

          return (
            <div
              key={category}
              className="rounded-xl p-4 transition-colors"
              style={{ background: "var(--surface-dim)" }}
            >
              {/* Category header */}
              <div
                className="flex items-center justify-between mb-3 pb-3"
                style={{ borderBottom: "1px solid var(--hairline)" }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: "var(--surface)" }}
                  >
                    <Icon
                      className="w-4.5 h-4.5"
                      style={{ color: "var(--accent)" }}
                      strokeWidth={1.75}
                    />
                  </div>
                  <div>
                    <h3
                      className="font-semibold text-[15px]"
                      style={{ color: "var(--ink)" }}
                    >
                      {category}
                    </h3>
                    <p
                      className="text-[12px]"
                      style={{ color: "var(--ink-dim)" }}
                    >
                      {totalItems} items · ₹{totalPrice.toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Category items */}
              <div className="space-y-1.5">
                {categoryItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between items-center py-2 px-3 rounded-lg transition-colors"
                    style={{ background: "var(--surface)" }}
                  >
                    <p
                      className="text-[14px] font-medium truncate"
                      style={{
                        color: item.completed ? "var(--ink-dim)" : "var(--ink)",
                        textDecoration: item.completed
                          ? "line-through"
                          : "none",
                      }}
                    >
                      {item.name}
                    </p>
                    <div className="text-right ml-2 shrink-0">
                      <p
                        className="text-[11px]"
                        style={{ color: "var(--ink-dim)" }}
                      >
                        Qty {item.quantity}
                      </p>
                      <p
                        className="text-[12px] font-semibold"
                        style={{ color: "var(--ink)" }}
                      >
                        ₹{(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryView;
