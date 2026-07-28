import { useState, useEffect } from "react";
import {
  Trash2,
  Download,
  Upload,
  ShoppingCart,
  Mic,
  Sparkles,
  Smartphone,
} from "lucide-react";
import VoiceInput from "./components/VoiceInput";
import ShoppingList from "./components/ShoppingList";
import SmartSuggestions from "./components/SmartSuggestions";
import SearchBar from "./components/SearchBar";
import CategoryView from "./components/CategoryView";
import suggestionService from "./services/suggestionService";
import {
  getShoppingList,
  saveShoppingList,
  addToShoppingList,
  removeFromShoppingList,
  updateShoppingListItem,
  clearShoppingList,
  addToHistory,
} from "./utils/localStorage";

// Generate random price for items without a database entry
const generateRandomPrice = () =>
  Math.round((Math.random() * 40 + 5) * 100) / 100;

function App() {
  const [shoppingList, setShoppingList] = useState([]);
  const [suggestions, setSuggestions] = useState({
    frequent: [],
    due: [],
    seasonal: [],
  });
  const [notification, setNotification] = useState("");
  const [showCategoryView, setShowCategoryView] = useState(false);

  useEffect(() => {
    const list = getShoppingList();
    setShoppingList(list);
    updateSuggestions(list);
  }, []);

  const updateSuggestions = (list) => {
    setSuggestions(suggestionService.getRecommendations(list));
  };

  const showNotification = (message) => {
    setNotification(message);
    setTimeout(() => setNotification(""), 3000);
  };

  const handleVoiceCommand = (parsedCommand) => {
    switch (parsedCommand.command) {
      case "ADD":
        if (parsedCommand.itemName) {
          const products = suggestionService.searchProducts(
            parsedCommand.itemName,
          );
          const price =
            products.length > 0 ? products[0].price : generateRandomPrice();
          handleAddItem(
            parsedCommand.itemName,
            parsedCommand.category,
            price,
            parsedCommand.quantity,
          );
          showNotification(
            `Added ${parsedCommand.quantity}× ${parsedCommand.itemName}`,
          );
        } else {
          showNotification("Couldn't understand the item name");
        }
        break;

      case "REMOVE":
        if (parsedCommand.itemName) {
          handleRemoveByName(parsedCommand.itemName);
        } else {
          showNotification("Couldn't understand which item to remove");
        }
        break;

      case "CLEAR":
        handleClearList();
        break;

      case "SHOW":
        showNotification("Showing your shopping list");
        break;

      case "SEARCH":
        if (parsedCommand.itemName) {
          showNotification(`Searching for "${parsedCommand.itemName}"`);
        }
        break;

      default:
        showNotification(
          'Command not recognized — try "Add milk" or "Remove bread"',
        );
    }
  };

  const handleAddItem = (name, category, price = 0, quantity = 1) => {
    const existingItem = shoppingList.find(
      (item) => item.name.toLowerCase() === name.toLowerCase(),
    );

    if (price === 0) {
      const products = suggestionService.searchProducts(name);
      if (products.length > 0) {
        price = products[0].price;
        category = category || products[0].category;
      }
    }

    if (existingItem) {
      const updatedList = updateShoppingListItem(existingItem.id, {
        quantity: existingItem.quantity + quantity,
      });
      setShoppingList(updatedList);
      showNotification(`Updated ${name} quantity`);
    } else {
      const newItem = addToShoppingList({ name, category, price, quantity });
      const updatedList = getShoppingList();
      setShoppingList(updatedList);
      addToHistory(newItem);
      updateSuggestions(updatedList);
      showNotification(`Added ${name}`);
    }
  };

  const handleRemoveItem = (itemId) => {
    const updatedList = removeFromShoppingList(itemId);
    setShoppingList(updatedList);
    updateSuggestions(updatedList);
    showNotification("Item removed");
  };

  const handleRemoveByName = (name) => {
    const item = shoppingList.find((item) =>
      item.name.toLowerCase().includes(name.toLowerCase()),
    );

    if (item) {
      handleRemoveItem(item.id);
      showNotification(`Removed ${item.name}`);
    } else {
      showNotification(`Couldn't find "${name}" in your list`);
    }
  };

  const handleToggleComplete = (itemId) => {
    const updatedList = updateShoppingListItem(itemId, {
      completed: !shoppingList.find((item) => item.id === itemId).completed,
    });
    setShoppingList(updatedList);
  };

  const handleUpdateQuantity = (itemId, newQuantity) => {
    if (newQuantity < 1) return;
    const updatedList = updateShoppingListItem(itemId, {
      quantity: newQuantity,
    });
    setShoppingList(updatedList);
  };

  const handleClearList = () => {
    if (window.confirm("Clear your entire list? This can't be undone.")) {
      clearShoppingList();
      setShoppingList([]);
      updateSuggestions([]);
      showNotification("List cleared");
    }
  };

  const handleAddSuggestion = (name, category, price = 50) => {
    handleAddItem(name, category, price, 1);
  };

  const handleExportList = () => {
    const dataStr = JSON.stringify(shoppingList, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `shopping-list-${new Date().toISOString().split("T")[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
    showNotification("List exported");
  };

  const handleImportList = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const importedList = JSON.parse(e.target.result);
        saveShoppingList(importedList);
        setShoppingList(importedList);
        updateSuggestions(importedList);
        showNotification("List imported");
      } catch (error) {
        showNotification("Error importing list");
        console.error("Import error:", error);
      }
    };
    reader.readAsText(file);
    event.target.value = "";
  };

  return (
    <div
      className="min-h-screen py-10 px-4"
      style={{ background: "var(--surface-dim)" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="text-center mb-10 fade-in">
          <div
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-5 floating"
            style={{
              background: "var(--surface)",
              boxShadow:
                "0 1px 2px rgba(0,0,0,0.04), 0 8px 24px rgba(0,0,0,0.06)",
            }}
          >
            <ShoppingCart
              className="w-7 h-7"
              style={{ color: "var(--accent)" }}
              strokeWidth={1.75}
            />
          </div>
          <h1 className="text-5xl mb-3" style={{ color: "var(--ink)" }}>
            Voice Shopping Assistant
          </h1>
          <p className="text-lg" style={{ color: "var(--ink-dim)" }}>
            Your smart, voice-powered shopping companion
          </p>
          <div
            className="mt-5 flex justify-center gap-6 text-[13px] font-medium"
            style={{ color: "var(--ink-dim)" }}
          >
            <span className="inline-flex items-center gap-1.5">
              <Mic className="w-3.5 h-3.5" /> Voice commands
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> AI suggestions
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Smartphone className="w-3.5 h-3.5" /> Mobile ready
            </span>
          </div>
        </header>

        {/* Notification */}
        {notification && (
          <div
            className="fixed top-6 right-6 z-50 rounded-2xl px-6 py-4 fade-in max-w-sm"
            style={{
              background: "var(--surface)",
              boxShadow:
                "0 4px 8px rgba(0,0,0,0.06), 0 24px 48px rgba(0,0,0,0.10)",
              borderLeft: "3px solid var(--accent)",
            }}
          >
            <p
              className="text-[15px] font-medium"
              style={{ color: "var(--ink)" }}
            >
              {notification}
            </p>
          </div>
        )}

        {/* Main content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left column — voice, search, actions */}
          <div className="lg:col-span-1 space-y-6">
            <VoiceInput onCommandReceived={handleVoiceCommand} />
            <SearchBar onAddItem={handleAddItem} />

            <div className="card space-y-2">
              <button
                onClick={() => setShowCategoryView(!showCategoryView)}
                className="w-full btn-primary"
              >
                {showCategoryView ? "List view" : "Category view"}
              </button>

              <button
                onClick={handleExportList}
                disabled={shoppingList.length === 0}
                className="w-full btn-secondary flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Download className="w-4 h-4" />
                Export list
              </button>

              <label className="w-full btn-secondary flex items-center justify-center gap-2 cursor-pointer">
                <Upload className="w-4 h-4" />
                Import list
                <input
                  type="file"
                  accept=".json"
                  onChange={handleImportList}
                  className="hidden"
                />
              </label>

              <button
                onClick={handleClearList}
                disabled={shoppingList.length === 0}
                className="w-full rounded-full font-medium transition-all py-3 px-6 text-[15px] disabled:opacity-40 disabled:cursor-not-allowed"
                style={{
                  color: "#d70015",
                  background: "rgba(215, 0, 21, 0.08)",
                }}
              >
                <span className="inline-flex items-center justify-center gap-2">
                  <Trash2 className="w-4 h-4" />
                  Clear all
                </span>
              </button>
            </div>
          </div>

          {/* Right column — suggestions and list */}
          <div className="lg:col-span-2 space-y-6">
            <SmartSuggestions
              suggestions={suggestions}
              onAddSuggestion={handleAddSuggestion}
            />

            {showCategoryView ? (
              <CategoryView
                items={shoppingList}
                onToggleComplete={handleToggleComplete}
                onRemove={handleRemoveItem}
                onUpdateQuantity={handleUpdateQuantity}
              />
            ) : (
              <ShoppingList
                items={shoppingList}
                onToggleComplete={handleToggleComplete}
                onRemove={handleRemoveItem}
                onUpdateQuantity={handleUpdateQuantity}
              />
            )}
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center mt-12 card">
          <p
            className="text-[15px] font-medium mb-2"
            style={{ color: "var(--ink)" }}
          >
            Built with React, the Web Speech API, and a bit of NLP
          </p>
          <div
            className="flex justify-center gap-4 text-[13px]"
            style={{ color: "var(--ink-dim)" }}
          >
            <span>React</span>
            <span>•</span>
            <span>Web Speech API</span>
            <span>•</span>
            <span>Tailwind CSS</span>
            <span>•</span>
            <span>NLP</span>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
