import '../App.css'
const UpdatePopup = ({ onClose }) => {
    return (
      <div className="popup-overlay">
        <div className="popup-content1">
          <h2>Expense Updated Successfully!</h2>
          <button onClick={onClose}>Close</button>
        </div>
      </div>
    );
  };
  export default UpdatePopup;