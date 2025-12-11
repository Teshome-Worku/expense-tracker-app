import { useContext, useState, useEffect } from "react";
import { ExpenseContext } from "../component/ExpenseContext";
import { useParams, useNavigate } from "react-router-dom";
import UpdatePopup from "./UpdatePopup";

const EditExpense = () => {
  const { expenses, editExpense } = useContext(ExpenseContext);
  const { id } = useParams();
  const navigate = useNavigate();

  const expense = expenses.find((exp) => exp.id === id);

  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");

  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");
  const[updatePopup,setUpdatePopup]=useState(false)

  useEffect(() => {
    if (expense) {
      setDescription(expense.description);
      
      setAmount(expense.amount);
      setCategory(expense.category);

      setDate(expense.date);
    }
  }, [expense]);

  const handleUpdate = () => {
    editExpense({
      id,
      description,
      amount,
      category,
     
      date,
    });
    setUpdatePopup(true);

    
  };
  const closePopup=()=>{
    setUpdatePopup(false);
    navigate("/view");
  }

  return (
    <div  className="view-container">
      <h2>Edit Expense</h2>
      <p>Description</p>
      <input
        style={styles.input}
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Expense description"
      />
      <p>Amount</p>

      <input
        style={styles.input}
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        type="number"
        placeholder="Amount"
      />
      <p>Category</p>

       <select 
        value={category} 
        style={styles.input}
        onChange={(e)=>setCategory(e.target.value)}>
        <option value={category}>{category}</option>
        <option value="Food">Food</option>
        <option value="Transport">Transport</option>
        <option value="Shopping">Shopping</option>
        <option value="Bills">Bills</option>


       </select>

      <p>Date</p>
      <input
        style={styles.input}
        value={date}
        onChange={(e) => setDate(e.target.value)}
        type="date"
      />

      <button style={styles.save} onClick={handleUpdate}>
        Update
      </button>
      {updatePopup&& <UpdatePopup onClose={closePopup}/>}
    </div>
  );
};

export default EditExpense;

const styles = {
  
  input: {
    width: "95%",
    marginBottom: "20px",
    padding: "8px",
    borderRadius: "8px",
    border:"1px solid #999",
    marginRight:"10%",
  },
  save: {
    background: "#28a745",
    color: "#fff",
    padding: "10px 15px",
    borderRadius: "8px",
    cursor: "pointer",
    border:"none",
  },
};
