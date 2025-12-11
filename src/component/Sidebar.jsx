import { useState } from "react";
import { NavLink } from "react-router-dom";
import NavbarStyle from './NavbarStyle'

const Sidebar = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button className="hamburger" onClick={() => setOpen(!open)} style={open ? { left: "140px",color:"white", } : {color:"black",transition:"transform 0.3s ease",transform:"translateX(0)"}}>
       {open?"X":"☰"} 
      </button>

      <div className={`sidebar ${open ? "open" : ""}`}>
        <h2>Expense Tracker</h2>

        <NavLink to="/" onClick={() => setOpen(false)} style={NavbarStyle}>🏠 Home</NavLink>
        <NavLink to="/add" onClick={() => setOpen(false)}  style={NavbarStyle}>➕ Add Expense</NavLink>
        <NavLink to="/view" onClick={() => setOpen(false)}  style={NavbarStyle}>📄 View Expenses</NavLink>
        <NavLink to="/chart" onClick={() => setOpen(false)}  style={NavbarStyle}>📊 View Charts</NavLink>
      </div>
    </>
  );
};

export default Sidebar;
