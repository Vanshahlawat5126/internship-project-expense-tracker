import React from "react";

function ExpenseList({ expenses, onDeleteExpense }) {
  const totalAmount = expenses.reduce(
    (total, expense) => total + parseFloat(expense.amount || 0),
    0
  );

  return (
    <div className="expenseList">
      <h2>Expense List</h2>
      <ol>
        {expenses.map((expense, index) => (
          <li key={index} style={{ marginBottom: "10px" }}>
            {expense.name} ({expense.title}) - ${expense.amount} - {expense.category}
            <button 
              onClick={() => onDeleteExpense(index)} 
              style={{ marginLeft: "10px", color: "red" }}
            >
              Delete
            </button>
          </li>
        ))}
      </ol>
      <div className="totalExpenditure" style={ (expenses.length > 0) ? { marginTop: "20px", fontWeight: "bold" } : { display: "none" } }>
      <h3>Total Expenditure: ${totalAmount.toFixed(2)}</h3>
      </div>
    </div>
  );
}

export default ExpenseList;