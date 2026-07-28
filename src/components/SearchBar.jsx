import { useState } from "react";
import { Search, X, Plus } from "lucide-react";
import suggestionService from "../services/suggestionService";

const SearchBar = ({ onAddItem }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [priceFilter, setPriceFilter] = useState("");

  const handleSearch = (query) => {
    setSearchQuery(query);

    if (query.trim().length === 0) {
      setSearchResults([]);
      setShowResults(false);
      return;
    }

    const priceRange = priceFilter ? { max: parseInt(priceFilter) } : null;
    const results = suggestionService.searchProducts(query, priceRange);
    setSearchResults(results);
    setShowResults(true);
  };

  const clearSearch = () => {
    setSearchQuery("");
    setSearchResults([]);
    setShowResults(false);
    setPriceFilter("");
  };

  const handleAddItem = (product) => {
    onAddItem(product.name, product.category, product.price);
    clearSearch();
  };

  return (
    <div className="card mb-6">
      <h2
        className="text-xl font-semibold flex items-center gap-2 mb-4"
        style={{ color: "var(--ink)" }}
      >
        <Search
          className="w-5 h-5"
          style={{ color: "var(--accent)" }}
          strokeWidth={1.75}
        />
        Search products
      </h2>

      {/* Search input */}
      <div className="relative mb-3">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="Search for products (e.g., milk, bread, apples)..."
          className="input-field pr-10"
        />
        {searchQuery && (
          <button
            onClick={clearSearch}
            className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors"
            style={{ color: "var(--ink-dim)" }}
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Price filter */}
      <div className="mb-4">
        <label
          className="block text-[13px] font-medium mb-1.5"
          style={{ color: "var(--ink-dim)" }}
        >
          Maximum price (₹)
        </label>
        <input
          type="number"
          value={priceFilter}
          onChange={(e) => {
            setPriceFilter(e.target.value);
            if (searchQuery) handleSearch(searchQuery);
          }}
          placeholder="e.g., 100"
          className="input-field"
        />
      </div>

      {/* Results */}
      {showResults && (
        <div
          className="rounded-xl overflow-hidden"
          style={{ background: "var(--surface-dim)" }}
        >
          {searchResults.length > 0 ? (
            <div
              className="max-h-64 overflow-y-auto custom-scrollbar divide-y"
              style={{ borderColor: "var(--hairline)" }}
            >
              {searchResults.map((product, index) => (
                <div
                  key={index}
                  className="p-3 flex justify-between items-center transition-colors"
                  style={{ borderColor: "var(--hairline)" }}
                >
                  <div className="flex-1 min-w-0">
                    <h4
                      className="font-medium text-[14px] truncate"
                      style={{ color: "var(--ink)" }}
                    >
                      {product.name}
                    </h4>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span
                        className="px-2 py-0.5 rounded-full text-[11px] font-medium"
                        style={{
                          background: "var(--surface)",
                          color: "var(--ink-dim)",
                        }}
                      >
                        {product.category}
                      </span>
                      <span
                        className="text-[13px] font-semibold"
                        style={{ color: "var(--ink)" }}
                      >
                        ₹{product.price}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleAddItem(product)}
                    className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 ml-3 transition-colors"
                    style={{ background: "var(--accent)" }}
                  >
                    <Plus className="w-4 h-4 text-white" strokeWidth={2.5} />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-5 text-center">
              <p className="text-[14px]" style={{ color: "var(--ink)" }}>
                No products found matching "{searchQuery}"
              </p>
              <p
                className="text-[13px] mt-1"
                style={{ color: "var(--ink-dim)" }}
              >
                Try different keywords or adjust the price filter
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
