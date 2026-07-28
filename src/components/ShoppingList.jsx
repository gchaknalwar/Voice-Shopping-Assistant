import { Check, Trash2, ShoppingCart, Plus, Minus } from "lucide-react";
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

const ShoppingList = ({
  items,
  onToggleComplete,
  onRemove,
  onUpdateQuantity,
}) => {
  const getTotalItems = () =>
    items.reduce((sum, item) => sum + item.quantity, 0);
  const getTotalPrice = () =>
    items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (items.length === 0) {
    return (
      <div className="card text-center py-16 fade-in">
        <div
          className="floating mb-5 inline-flex items-center justify-center w-16 h-16 rounded-2xl"
          style={{ background: "var(--surface-dim)" }}
        >
          <ShoppingCart
            className="w-7 h-7"
            style={{ color: "var(--ink-dim)" }}
            strokeWidth={1.5}
          />
        </div>
        <h3
          className="text-xl font-semibold mb-2"
          style={{ color: "var(--ink)" }}
        >
          Your cart is empty
        </h3>
        <p className="text-[15px]" style={{ color: "var(--ink-dim)" }}>
          Use voice commands or search to add items
        </p>
        <div
          className="mt-5 inline-block rounded-xl px-5 py-2.5"
          style={{ background: "var(--surface-dim)" }}
        >
          <p className="text-[13px]" style={{ color: "var(--ink-dim)" }}>
            Try saying "Add milk" or "Buy 2 apples"
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      {/* Header */}
      <div
        className="flex justify-between items-center mb-5 pb-4"
        style={{ borderBottom: "1px solid var(--hairline)" }}
      >
        <div>
          <h2
            className="text-xl font-semibold flex items-center gap-2"
            style={{ color: "var(--ink)" }}
          >
            <ShoppingCart
              className="w-5 h-5"
              style={{ color: "var(--accent)" }}
              strokeWidth={1.75}
            />
            Shopping list
          </h2>
          <p className="text-[13px] mt-1" style={{ color: "var(--ink-dim)" }}>
            {getTotalItems()} items · ₹{getTotalPrice().toFixed(2)}
          </p>
        </div>
      </div>

      {/* Items */}
      <div className="space-y-2 max-h-96 overflow-y-auto pr-1 custom-scrollbar">
        {items.map((item) => {
          const Icon = getCategoryIcon(item.category);
          return (
            <div
              key={item.id}
              className="rounded-xl p-3.5 transition-opacity"
              style={{
                background: "var(--surface-dim)",
                opacity: item.completed ? 0.55 : 1,
              }}
            >
              <div className="flex items-center justify-between gap-3">
                {/* Item info */}
                <div className="flex items-center flex-1 min-w-0">
                  <button
                    onClick={() => onToggleComplete(item.id)}
                    className="w-6 h-6 rounded-full flex items-center justify-center mr-3 shrink-0 transition-colors"
                    style={{
                      border: `1.5px solid ${item.completed ? "var(--accent)" : "var(--hairline)"}`,
                      background: item.completed
                        ? "var(--accent)"
                        : "transparent",
                    }}
                  >
                    {item.completed && (
                      <Check
                        className="w-3.5 h-3.5 text-white"
                        strokeWidth={2.5}
                      />
                    )}
                  </button>

                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center mr-3 shrink-0"
                    style={{ background: "var(--surface)" }}
                  >
                    <Icon
                      className="w-4 h-4"
                      style={{ color: "var(--ink-dim)" }}
                      strokeWidth={1.75}
                    />
                  </div>

                  <div className="min-w-0">
                    <h3
                      className="font-medium text-[15px] truncate"
                      style={{
                        color: "var(--ink)",
                        textDecoration: item.completed
                          ? "line-through"
                          : "none",
                      }}
                    >
                      {item.name}
                    </h3>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span
                        className="text-[11px] font-medium"
                        style={{ color: "var(--ink-dim)" }}
                      >
                        {item.category}
                      </span>
                      <span
                        className="text-[12px] font-semibold"
                        style={{ color: "var(--ink)" }}
                      >
                        ₹{(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Quantity + delete */}
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                    disabled={item.quantity <= 1}
                    className="w-7 h-7 rounded-full flex items-center justify-center transition-colors disabled:opacity-30"
                    style={{ background: "var(--surface)" }}
                  >
                    <Minus
                      className="w-3.5 h-3.5"
                      style={{ color: "var(--ink)" }}
                      strokeWidth={2}
                    />
                  </button>

                  <span
                    className="w-6 text-center text-[14px] font-semibold"
                    style={{ color: "var(--ink)" }}
                  >
                    {item.quantity}
                  </span>

                  <button
                    onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                    className="w-7 h-7 rounded-full flex items-center justify-center transition-colors"
                    style={{ background: "var(--surface)" }}
                  >
                    <Plus
                      className="w-3.5 h-3.5"
                      style={{ color: "var(--ink)" }}
                      strokeWidth={2}
                    />
                  </button>

                  <button
                    onClick={() => onRemove(item.id)}
                    className="w-7 h-7 rounded-full flex items-center justify-center transition-colors ml-1"
                    style={{ background: "rgba(215, 0, 21, 0.08)" }}
                  >
                    <Trash2
                      className="w-3.5 h-3.5"
                      style={{ color: "#d70015" }}
                      strokeWidth={2}
                    />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary */}
      <div
        className="mt-5 pt-4"
        style={{ borderTop: "1px solid var(--hairline)" }}
      >
        <div className="flex justify-between items-center">
          <span
            className="text-[15px] font-medium"
            style={{ color: "var(--ink)" }}
          >
            Total
          </span>
          <span
            className="text-2xl font-semibold"
            style={{ color: "var(--ink)" }}
          >
            ₹{getTotalPrice().toFixed(2)}
          </span>
        </div>
        <div className="text-[13px] mt-1" style={{ color: "var(--ink-dim)" }}>
          {items.filter((i) => i.completed).length} of {items.length} completed
        </div>
      </div>
    </div>
  );
};

export default ShoppingList;
