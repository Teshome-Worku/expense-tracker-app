import { useState, useContext } from "react";
import { ExpenseContext } from "../component/ExpenseContext";
import "../App.css";
import Popup from "../component/Popup";
import { useNavigate } from "react-router-dom";

const AddExpense = () => {
  const { addExpense } = useContext(ExpenseContext);
  const navigate=useNavigate();

  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [errors, setErrors] = useState({
    description: "",
    amount: "",
    category: "",
    date: "",
  });

  const validateField = (name, value) => {
    switch (name) {
      case "description":
        if (!value || value.trim() === "") return "Description is required.";
        if (value.trim().length < 3) return "Description must be at least 3 characters.";
        return "";
      case "amount":
        if (value === "" || value === null) return "Amount is required.";
        if (Number(value) <= 0 || Number.isNaN(Number(value)))
          return "Enter a valid positive amount.";
        return "";
      case "category":
        if (!value) return "Please select a category.";
        return "";
      case "date":
        if (!value) return "Please pick a date.";
        return "";
      default:
        return "";
    }
  };

  const validateAll = () => {
    const newErrors = {
      description: validateField("description", description),
      amount: validateField("amount", amount),
      category: validateField("category", category),
      date: validateField("date", date),
    };
    setErrors(newErrors);
    // form is valid when every error string is empty
    return Object.values(newErrors).every((err) => err === "");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateAll()) return; // stop submit when invalid

    const newExpense = {
      id: crypto.randomUUID(),
      description: description.trim(),
      amount: Number(amount),
      category,
      date,
    };

    addExpense(newExpense);
    setShowPopup(true);
  };

  const closePopup = () => {
    setShowPopup(false);
    setDescription("");
    setAmount("");
    setCategory("");
    setDate("");
    setErrors({
      description: "",
      amount: "",
      category: "",
      date: "",
    });
    navigate("/view");
  };
  const keyPressed=(e)=>{
    if(e.key==='Enter'){
      handleSubmit();

    }

  }

  const handleBlur = (field) => {
    setErrors((prev) => ({ ...prev, [field]: validateField(field, eval(field)) }));
  };

  const isFormFilled = description.trim().length >= 3 && Number(amount) > 0 && category && date;

  return (
    <div className="add-expense-container">
      <h2>Add Expense</h2>

      <form className="expense-form" onSubmit={handleSubmit} noValidate onKeyDown={keyPressed}>
        <label>Description</label>
        <input
          type="text"
          placeholder="Enter description...lunch,water bills,fruits ..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          onBlur={() => setErrors((p) => ({ ...p, description: validateField("description", description) }))}
        />
        {errors.description && <p style={{ color: "red" }}>{errors.description}</p>}

        <label>Amount</label>
        <input
          type="number"
          placeholder="Enter amount..."
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          onBlur={() => setErrors((p) => ({ ...p, amount: validateField("amount", amount) }))}
          min="1"
          step="10"
        />
        {errors.amount && <p style={{ color: "red" }}>{errors.amount}</p>}

        <label>Category</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          onBlur={() => setErrors((p) => ({ ...p, category: validateField("category", category) }))}
        >
          <option value="">Select Category</option>
          <option value="Food">Food</option>
          <option value="Transport">Transport</option>
          <option value="Shopping">Shopping</option>
          <option value="Bills">Bills</option>
        </select>
        {errors.category && <p style={{ color: "red" }}>{errors.category}</p>}

        <label>Date</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          onBlur={() => setErrors((p) => ({ ...p, date: validateField("date", date) }))}
        />
        {errors.date && <p style={{ color: "red" }}>{errors.date}</p>}

        <button type="submit" disabled={!isFormFilled}>
          Add Expense
        </button>
      </form>

      {showPopup && <Popup onClose={closePopup} />}
    </div>
  );
};
export default AddExpense;
// ...existing code...