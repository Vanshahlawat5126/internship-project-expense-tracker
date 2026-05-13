import React, { useState, useEffect } from "react";
import "./App.css";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import SummaryPanel from "./components/SummaryPanel";
import CurrencyConverter from "./components/CurrencyConverter";

function App() {
  // 1. State for Expenses (with LocalStorage)
  const [expenses, setExpenses] = useState(() => {
    const storedExpenses = localStorage.getItem("expenses");
    return storedExpenses ? JSON.parse(storedExpenses) : [];
  });

  // 2. State for Currency Logic
  const [currency, setCurrency] = useState("USD"); // Selected currency (e.g., "INR")
  const [allRates, setAllRates] = useState({});    // The full object from API

  const API_URL = "https://v6.exchangerate-api.com/v6/fb476da5fcc5cc2bfa89a903/latest/USD";

  // Fetch all rates once on mount
  useEffect(() => {
    async function fetchExchangeRates() {
      try {
        const response = await fetch(API_URL);
        const data = await response.json();
        if (data.result === "success") {
          setAllRates(data.conversion_rates);
        }
      } catch (error) {
        console.error("Error fetching rates:", error);
      }
    }
    fetchExchangeRates();
  }, []);

  // Sync Expenses with Local Storage
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  // Handlers
  const addExpenseHandler = (newExpense) => {
    setExpenses((prevExpenses) => [newExpense, ...prevExpenses]);
  };

  const deleteExpenseHandler = (index) => {
    setExpenses((prevExpenses) => prevExpenses.filter((_, i) => i !== index));
  };

  // 3. Conversion Logic
  // We get the specific rate for the selected currency (default to 1 if not loaded)
  const currentRate = allRates[currency] || 1;

  // Transform expenses for display components
  const convertedExpenses = expenses.map(exp => ({
    ...exp,
    amount: exp.amount * currentRate
  }));

  return (
    <div className="App" style={{ padding: "20px", fontFamily: "sans-serif", maxWidth: "800px", margin: "0 auto" }}>
      <h1>Expense Tracker</h1>
      
      {/* Dropdown to change currency */}
      <CurrencyConverter 
        allRates={allRates} 
        selectedCurrency={currency} 
        onCurrencyChange={setCurrency} 
      />

      <ExpenseForm onAddExpense={addExpenseHandler} />
      
      <hr />
      
      {/* Pass the CONVERTED expenses to these components */}
      <SummaryPanel expenses={convertedExpenses} currencySymbol={currency} />
      
      <hr />
      
      <ExpenseList 
        expenses={convertedExpenses} 
        onDeleteExpense={deleteExpenseHandler} 
        currencySymbol={currency}
      />
    </div>
  );
}

export default App;