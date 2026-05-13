import React, { useState } from "react";

function ExpenseForm({ onAddExpense }) {
  const [formData, setFormData] = useState({
    title: "",
    name: "",
    amount: "",
    category: "",
  });

  const inputChangeHandler = (event) => {
    const { name, value } = event.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const submitHandler = () => {
    // Validation
    if (!formData.title || !formData.name || !formData.amount || !formData.category) {
      alert("Please fill in all fields");
      return;
    }

    onAddExpense(formData);

    // Clear fields
    setFormData({ title: "", name: "", amount: "", category: "" });
  };

  return (
    <div className="expenseForm">
        
      <h2>Add Expense</h2>
      <div className="formFields">
        <label>Title<span class="asterik">*</span>:</label>
        <input name="title" value={formData.title} onChange={inputChangeHandler} />
        
        <label> Name<span class="asterik">*</span>: </label>
        <input name="name" value={formData.name} onChange={inputChangeHandler} />
        
        <label> Amount<span class="asterik">*</span>: </label>
        <input type="number" name="amount" value={formData.amount} onChange={inputChangeHandler} />
        
        <label> Category<span class="asterik">*</span>: </label>
        <select name="category" value={formData.category} onChange={inputChangeHandler}>
          <option value="">Select a category</option>
          <option value="transportation">Transportation</option>
          <option value="groceries">Groceries</option>
          <option value="clothing">Clothing</option>
          <option value="entertainment">Entertainment</option>
          <option value="other">Other</option>
        </select>
        
        <button type="button" onClick={submitHandler}>Add</button>
      </div>
    </div>
  );
}

export default ExpenseForm;