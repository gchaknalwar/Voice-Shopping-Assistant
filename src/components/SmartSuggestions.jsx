import {
  Lightbulb,
  Plus,
  TrendingUp,
  Calendar,
  AlertCircle,
} from "lucide-react";
import suggestionService from "../services/suggestionService";

const SmartSuggestions = ({ suggestions, onAddSuggestion }) => {
  const handleAddWithPrice = (itemName, category) => {
    const products = suggestionService.searchProducts(itemName);
    const price = products.length > 0 ? products[0].price : 50;
    onAddSuggestion(itemName, category, price);
  };

  if (
    !suggestions ||
    ((!suggestions.frequent || suggestions.frequent.length === 0) &&
      (!suggestions.due || suggestions.due.length === 0) &&
      (!suggestions.seasonal || suggestions.seasonal.length === 0))
  ) {
    return null;
  }

  const Row = ({ name, subtitle, onAdd }) => (
    <div
      className="rounded-xl p-3 flex justify-between items-center transition-colors"
      style={{ background: "var(--surface-dim)" }}
    >
      <div className="min-w-0">
        <p
          className="text-[14px] font-medium truncate"
          style={{ color: "var(--ink)" }}
        >
          {name}
        </p>
        <p className="text-[12px]" style={{ color: "var(--ink-dim)" }}>
          {subtitle}
        </p>
      </div>
      <button
        onClick={onAdd}
        className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 ml-3 transition-colors"
        style={{ background: "var(--accent)" }}
      >
        <Plus className="w-3.5 h-3.5 text-white" strokeWidth={2.5} />
      </button>
    </div>
  );

  return (
    <div className="card mb-6">
      <h2
        className="text-xl font-semibold flex items-center gap-2 mb-5"
        style={{ color: "var(--ink)" }}
      >
        <Lightbulb
          className="w-5 h-5"
          style={{ color: "var(--accent)" }}
          strokeWidth={1.75}
        />
        Smart suggestions
      </h2>

      {suggestions.frequent && suggestions.frequent.length > 0 && (
        <div className="mb-5">
          <h3
            className="text-[12px] font-semibold uppercase tracking-wide flex items-center gap-1.5 mb-2.5"
            style={{ color: "var(--ink-dim)" }}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            Frequently bought
          </h3>
          <div className="space-y-2">
            {suggestions.frequent.map((item, index) => (
              <Row
                key={index}
                name={item.name}
                subtitle={`Bought ${item.count} times`}
                onAdd={() => onAddSuggestion(item.name, item.category)}
              />
            ))}
          </div>
        </div>
      )}

      {suggestions.due && suggestions.due.length > 0 && (
        <div className="mb-5">
          <h3
            className="text-[12px] font-semibold uppercase tracking-wide flex items-center gap-1.5 mb-2.5"
            style={{ color: "var(--ink-dim)" }}
          >
            <AlertCircle className="w-3.5 h-3.5" />
            Running low?
          </h3>
          <div className="space-y-2">
            {suggestions.due.map((item, index) => (
              <Row
                key={index}
                name={item.name}
                subtitle="Not bought recently"
                onAdd={() => onAddSuggestion(item.name, item.category)}
              />
            ))}
          </div>
        </div>
      )}

      {suggestions.seasonal && suggestions.seasonal.length > 0 && (
        <div>
          <h3
            className="text-[12px] font-semibold uppercase tracking-wide flex items-center gap-1.5 mb-2.5"
            style={{ color: "var(--ink-dim)" }}
          >
            <Calendar className="w-3.5 h-3.5" />
            Seasonal items
          </h3>
          <div className="space-y-2">
            {suggestions.seasonal.map((item, index) => (
              <Row
                key={index}
                name={item.name}
                subtitle={item.reason}
                onAdd={() => onAddSuggestion(item.name, "Produce")}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SmartSuggestions;
