import React from "react";

function LeaveForm({
  employee,
  setEmployee,
  leaveType,
  setLeaveType,
  addLeave
}) {
  return (
    <form onSubmit={addLeave}>
      <input
        type="text"
        placeholder="Employee Name"
        value={employee}
        onChange={(e) => setEmployee(e.target.value)}
        required
      />

      <select
        value={leaveType}
        onChange={(e) => setLeaveType(e.target.value)}
        required
      >
        <option value="">Select Leave Type</option>
        <option>Sick Leave</option>
        <option>Casual Leave</option>
        <option>Annual Leave</option>
      </select>

      <button type="submit">Apply Leave</button>
    </form>
  );
}

export default LeaveForm;