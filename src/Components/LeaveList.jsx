import React from "react";

function LeaveList({ leaves }) {
  return (
    <table border="1">
      <thead>
        <tr>
          <th>Employee</th>
          <th>Leave Type</th>
          <th>Status</th>
        </tr>
      </thead>

      <tbody>
        {leaves.map((leave, index) => (
          <tr key={index}>
            <td>{leave.employee}</td>
            <td>{leave.leaveType}</td>
            <td>{leave.status}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default LeaveList;