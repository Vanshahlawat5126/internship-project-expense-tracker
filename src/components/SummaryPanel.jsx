import React from "react";

function SummaryPanel({ expenses }) {
  // Grouping logic
  const categoryTotals = expenses.reduce((acc, expense) => {
    const category = expense.category;
    const amount = parseFloat(expense.amount || 0);
    acc[category] = (acc[category] || 0) + amount;
    return acc;
  }, {});

  const categories = Object.entries(categoryTotals);

  return (
    <div className="summaryPanel">
      <h3>Spending Summary</h3>
      <div >
        {categories.length === 0 ? (
          <p>No expenses recorded yet.</p>
        ) : (
          categories.map(([category, total]) => (
            <div key={category} className="category">
              <div className="category-name">
                {category}
              </div>
              <div className="category-amount">
                ${total.toFixed(2)}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default SummaryPanel;