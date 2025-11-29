import React, { useState } from "react";
import InstitutionForm from "./Components/InstitutionForm";
import DisplayData from "./Components/InstitutionForm";

function App() {
  const [formData, setFormData] = useState(null);

  return (
    <div style={{ padding: 20 }}>
      <h1>Education Institution Review</h1>
      <InstitutionForm onSubmit={(data) => setFormData(data)} />

      {formData && <DisplayData data={formData} />}
    </div>
  );
}

export default App;
