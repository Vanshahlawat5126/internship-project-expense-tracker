import React from "react";
import { useState, useEffect } from "react";

function CurrencyConverter({ onCurrencyChange, selectedCurrency }) {
    const [rates, setRates] = useState({});

    useEffect(() => {
        async function fetchRates() {
            try {
                const response = await fetch("https://api.exchangerate-api.com/v4/latest/USD");
                if (!response.ok) throw new Error("Failed to fetch");
                const data = await response.json();

                // Save the rates to state!
                setRates(data.rates || data.conversion_rates);
            } catch (error) {
                console.error("Error:", error);
            }
        }
        fetchRates();
    }, []);

    const options = Object.keys(rates).map((currency) => (
        <option key={currency} value={currency}>
            {currency}
        </option>
    ));
    return (
        <div className="currency-selector">
            <label>Change Currency:</label>
            <select value={selectedCurrency}
                onChange={(e) => onCurrencyChange(e.target.value)}>
                {options.length > 0 ? options : <option>Loading...</option>}
            </select>


        </div>
    );
}

export default CurrencyConverter;
