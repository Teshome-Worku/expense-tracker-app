import '../App.css'
const Popup = ({ onClose }) => {
    return (
      <div className="popup-overlay">
        <div className="popup-content">
          <h2>Expense Added Successfully!</h2>
          <button onClick={onClose}>Close</button>
        </div>
      </div>
    );
  };
  export default Popup;