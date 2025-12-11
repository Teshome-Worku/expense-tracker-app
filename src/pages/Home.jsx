import { useNavigate } from "react-router-dom";

import { useContext, useEffect, useState } from "react";
import { ExpenseContext } from "../component/ExpenseContext";
const Home = () => {
    const { expenses } = useContext(ExpenseContext);
    const [recent,setRecent]=useState([]);
    const navigate=useNavigate();

const totalExpense = expenses.reduce((total, item) => total + item.amount, 0);

const highestExpense = expenses.length
  ? Math.max(...expenses.map(item => item.amount))
  : 0;

const categories = [...new Set(expenses.map(item => item.category))];
const totalCategories = categories.length;

const recentExpenses = expenses.slice(-4).reverse();
useEffect(()=>{
  setRecent(recentExpenses)
},[expenses])
const nav=()=>{
  navigate("/add");
}
    return (
        <div className="home-container">
            <h1 className="home-title">Expense Tracker Dashboard</h1>
            <div className="summary-cards">
                <div className="card">
                    <h3>Total Expenses</h3>
                    <p>{totalExpense} ETB</p>
                </div>
                <div className="card">
                    <h3>Highest Expenses</h3>
                    <p>{highestExpense} ETB</p>
                </div>
                <div className="card">
                    <h3>Total Categories</h3>
                    <p>{totalCategories}</p>
                </div>
            </div>
            <div className="recent-expenses">
                <h2>Recent Expenses</h2>
                {recent.length===0?(
                  <p className="empty">no expenses added yet.</p>)
                  :(
                    <ul >
                    {recentExpenses.map((item, index) => (
                      <li key={index} style={{
                        fontSize:"16px",
                        color:"#006bff",
                        listStyle:""

                      }}>
                        { item.description} - ETB {item.amount}
                      </li>
                    ))}
                  </ul>
                
                )}
            </div>
            <div className="btn">
              <button className="add-btn" onClick={nav}>Add New Expense</button>


            </div>

        </div>
    )
  };
  export default Home;
  