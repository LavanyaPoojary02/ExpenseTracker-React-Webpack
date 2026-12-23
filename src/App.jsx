useState
import React, { useState } from "react";
function App(){
    const [name, setName] = useState("");
    const [amount, setAmount] = useState("");
    const [category, setCategory] = useState("");
    const [expenses, setExpenses] = useState([]);
    function addExpense(){
         if (name===""){
            return alert("Please Fill all fields");
         }
        if (amount===""){
            return alert("Please Fill all amount");
         } 
         if (category===""){
            return alert("Please Fill all fields");
         }
        const newExpense = {
    id: Date.now(),
    name: name,
    amount: Number(amount),
    category: category
};
setExpenses([...expenses, newExpense]); 
setName("");
setAmount("");
setCategory("");
    }
    return<div className="container">
        <h1>Expense Tracker</h1>
        <input
           type="text"
           placeholder="Expense Name"
           value={name}
           onChange={(e) => setName(e.target.value)}
         />
        <input
           type="number"
           placeholder="Amount"
           value={amount}
           onChange={(e) => setAmount(e.target.value)}
        />
        <select
        value={category}
        onChange={(e)=>setCategory(e.target.value)}
        >
    <option value="">Select Category</option>
    <option>Food</option>
    <option>Travel</option>
    <option>Shopping</option>
    <option>Other</option>
</select>

<button onClick={addExpense}>Add Expense</button>
{expenses.map((expense) => (
    <div key={expense.id}>
        <p>
            {expense.name} - ₹{expense.amount} - {expense.category}
        </p>

        <button onClick={() => {
            setExpenses(expenses.filter((item) => item.id !== expense.id));
        }}>
            Delete
        </button>
    </div>
))}
    </div>
}export default App;