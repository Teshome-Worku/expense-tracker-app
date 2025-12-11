import { useContext ,useState} from "react";
import { ExpenseContext } from "../component/ExpenseContext";
import { useNavigate } from "react-router-dom";
import "../App.css";
import DeletePopup from "./DeletePopup";


const ViewExpense = () => {
  const { expenses ,deleteExpense } = useContext(ExpenseContext);
  const [deletePopup,setDeletePopup]=useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const navigate = useNavigate();
  const nav=()=>{
    navigate("/add");
  }
  const Cancel=()=>{
    setDeletePopup(false);

  }
  const confirmDelete = () =>{
    if (selectedId) {
      deleteExpense(selectedId);
    }
    setDeletePopup(false);
    setSelectedId(null);
  }

  return (
    <div className="view-container">
      <h2>All Expenses</h2>

      {expenses.length === 0 ? (
        <p className="empty">No expenses added yet.</p>
      ) : (
        
        <div className="expense-list">
          <div className="header">
          <p className="lead"><strong>Description</strong></p>
          <p className="lead"><strong>Amount</strong></p>
          <p className="lead"><strong>Category</strong></p>
          <p className="lead"><strong>Date</strong></p>
        
        </div>
          
          {expenses.map((item) => (
            <div className="expense-card" key={item.id}>
              
              <p className="exp-description">{item.description}</p>
              <p className="exp-amount">{item.amount} ETB</p>
              <p className="exp-category">{item.category}</p>
              <p className="exp-date">{item.date}</p>
              <div style={styles.btnGroup}>
                <button
                  className="edit-btn"
                  style={styles.edit}
                  onClick={() => navigate(`/edit/${item.id}`)}
                >
                  Edit
                </button>

                <button
                className="del-btn"
                  style={styles.delete}
                  onClick={() =>{
                    setSelectedId(item.id);
                    setDeletePopup(true);
                  } }
                >
                  Delete
                </button>
            </div>
            </div>
          ))}
          {deletePopup&&<DeletePopup onConfirm={confirmDelete} onCancel={Cancel}/>}
        </div>
      )}
      {/* <div className="btn-view">
        <button className="add-btn" onClick={nav}>Add New Expense</button>
      </div> */}
    </div>
  );
};

export default ViewExpense;
const styles = {
  btnGroup: {
    display: "flex",
    justifyContent:"flex-end",
    gap: "10px",
  },
  edit: {
    background: "#007bff",
    color: "#fff",
    padding: "6px 12px",
    borderRadius: "5px",
    cursor: "pointer",
    border:"none"

  },
 
  delete: {
    background: "#e63946",
    color: "#fff",
    padding: "6px 12px",
    borderRadius: "5px",
    cursor: "pointer",
    border:"none"

  },
};
