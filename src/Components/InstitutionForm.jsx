import React, { useState } from "react";

function InstitutionForm({ onSubmit }) {
  const [data, setData] = useState({
    name: "",
    address: "",
    mobile: "",
    syllabusUpgraded: "no",
    recentTechnologies: "no",
    practicalSession: "no",
    classInfrastructure: "",
    reviewerName: "",
    reviewerMobile: "",
    reviewerAddress: ""
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(data);
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: 20 }}>
      <h2>Institution Details</h2>
      <input name="name" placeholder="Institution Name" onChange={handleChange} /><br /><br />
      <input name="address" placeholder="Address" onChange={handleChange} /><br /><br />
      <input name="mobile" placeholder="Mobile Number" onChange={handleChange} /><br /><br />

      <h2>Review Section</h2>

      <label>Syllabus Upgraded: </label>
      <select name="syllabusUpgraded" onChange={handleChange}>
        <option value="yes">Yes</option>
        <option value="no">No</option>
      </select><br /><br />

      <label>Recent Technologies: </label>
      <select name="recentTechnologies" onChange={handleChange}>
        <option value="yes">Yes</option>
        <option value="no">No</option>
      </select><br /><br />

      <label>Practical Session: </label>
      <select name="practicalSession" onChange={handleChange}>
        <option value="yes">Yes</option>
        <option value="no">No</option>
      </select><br /><br />

      <textarea
        name="classInfrastructure"
        placeholder="Class Infrastructure Review"
        onChange={handleChange}
      /><br /><br />

      <h2>Reviewer Information</h2>
      <input name="reviewerName" placeholder="Your Name" onChange={handleChange} /><br /><br />
      <input name="reviewerMobile" placeholder="Your Mobile" onChange={handleChange} /><br /><br />
      <input name="reviewerAddress" placeholder="Your Address" onChange={handleChange} /><br /><br />

      <button type="submit">Submit</button>
    </form>
  );
}

export default InstitutionForm;
