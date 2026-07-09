function MedicineTable({ medicines }) {
    return(
     <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th>
            <th>Brand</th>
            <th>Expiry</th>
            <th>Quantity</th>
            <th>Price</th>
          </tr>
        </thead>
        <tbody>
        {medicines.map((medicine) => {
            const expiryDate = new Date(medicine.expiryDate);
            const today = new Date();

            const daysLeft = Math.ceil(
                (expiryDate - today) / (1000 * 60 * 60 * 24));
            
            let backgroundColor = "";
            if (daysLeft < 30) {
                backgroundColor = "#ffcccc";
            } else if (medicine.quantity < 10) {
                backgroundColor = "#fff3b0";
            }
            return (
                <tr key={medicine.id} style={{ backgroundColor }}>
                    <td>{medicine.fullName}</td>
                    <td>{medicine.brand}</td>
                    <td>{medicine.expiryDate}</td>
                    <td>{medicine.quantity}</td>
                    <td>{medicine.price}</td>
                </tr>
            )
        })}
        </tbody>
      </table>
    );
}
export default MedicineTable;