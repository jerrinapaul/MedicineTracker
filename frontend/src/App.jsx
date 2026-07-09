import { useEffect, useState } from "react";
import { getAllMedicines, addMedicine } from "./services/medicineApi";
import MedicineForm from "./components/MedicineForm";
import MedicineTable from "./components/MedicineTable";
import "./App.css";

function App() {
  const [medicines, setMedicines] = useState([]);
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    loadMedicines();
  }, []);

  const loadMedicines = async () => {
    try {
      const data = await getAllMedicines();
      setMedicines(data);
    } catch (error) {
      console.error("Error loading medicines:", error);
    }
  };

  const handleMedicine = async(newMedicine) => {
  await addMedicine(newMedicine);
  loadMedicines();
  }
  const filteredMedicines = medicines.filter((medicine) =>
    medicine.fullName.toLowerCase().includes(searchText.toLowerCase())
  );
  return (
    <div style ={{ padding: "20px" }}>
     <h1 className="app-title">Medicine Tracker</h1>
      <div style={{ marginBottom: "20px" }}>
        <input
            type="text"
            placeholder="Search medicine..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            style={{
                width: "300px",
                padding: "10px",
                fontSize: "16px"
            }}
        />
      </div>
      <MedicineForm onAdd={handleMedicine} />
      <MedicineTable medicines={filteredMedicines} />
    </div>
  );
}

export default App;