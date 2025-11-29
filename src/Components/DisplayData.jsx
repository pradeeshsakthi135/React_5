import React from "react";

function DisplayData({ data }) {
  return (
    <div style={{ marginTop: 40 }}>
      <h2>Submitted Data</h2>

      <h3>Institution Details</h3>
      <p><b>Name:</b> {data.name}</p>
      <p><b>Address:</b> {data.address}</p>
      <p><b>Mobile:</b> {data.mobile}</p>

      <h3>Review Section</h3>
      <p>Syllabus Upgraded: {data.syllabusUpgraded}</p>
      <p>Recent Technologies: {data.recentTechnologies}</p>
      <p>Practical Session: {data.practicalSession}</p>
      <p>Class Infrastructure: {data.classInfrastructure}</p>

      <h3>Reviewer Details</h3>
      <p>Name: {data.reviewerName}</p>
      <p>Mobile: {data.reviewerMobile}</p>
      <p>Address: {data.reviewerAddress}</p>
    </div>
  );
}

export default DisplayData;
