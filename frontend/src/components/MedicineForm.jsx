import { useState } from "react";

function MedicineForm({ onAdd }) {
  const [medicine, setMedicine] = useState({
    fullName: "",
    notes: "",
    expiryDate: "",
    quantity: "",
    price: "",
    brand: "",
  });

  const handleChange = (e) => {
    setMedicine({
      ...medicine,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(medicine);

    setMedicine({
      fullName: "",
      notes: "",
      expiryDate: "",
      quantity: "",
      price: "",
      brand: "",
    });
  };

  return (
   <div className="form-card">
  <h2>Add Medicine</h2>

  <form onSubmit={handleSubmit}>
    <div className="form-grid">

      <input
        type="text"
        name="fullName"
        placeholder="Medicine Name"
        value={medicine.fullName}
        onChange={handleChange}
      />

      <input
        type="text"
        name="brand"
        placeholder="Brand"
        value={medicine.brand}
        onChange={handleChange}
      />

      <input
        type="date"
        name="expiryDate"
        value={medicine.expiryDate}
        onChange={handleChange}
      />

      <input
        type="number"
        name="quantity"
        placeholder="Quantity"
        value={medicine.quantity}
        onChange={handleChange}
      />

      <input
        type="number"
        step="0.01"
        name="price"
        placeholder="Price"
        value={medicine.price}
        onChange={handleChange}
      />

      <textarea
        className="notes-field"
        name="notes"
        placeholder="Notes"
        rows="3"
        value={medicine.notes}
        onChange={handleChange}
      />

      <button className="add-btn" type="submit">
        Add Medicine
      </button>

    </div>
  </form>
</div>
  );
}

export default MedicineForm;