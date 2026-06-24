import React, { useState } from "react";
import LeaveForm from "./components/LeaveForm";
import LeaveList from "./components/LeaveList";
import FilterEmployee from "./components/FilterEmployee";
import "./App.css";

function App() {
  const [employee, setEmployee] = useState("");
  const [leaveType, setLeaveType] = useState("");
  const [search, setSearch] = useState("");

  const [leaves, setLeaves] = useState([
    {
      employee: "John",
      leaveType: "Sick Leave",
      status: "Approved",
    },
    {
      employee: "Mary",
      leaveType: "Casual Leave",
      status: "Pending",
    },
  ]);

  const addLeave = (e) => {
    e.preventDefault();

    const newLeave = {
      employee,
      leaveType,
      status: "Pending",
    };

    setLeaves([...leaves, newLeave]);

    setEmployee("");
    setLeaveType("");
  };

  const filteredLeaves = leaves.filter((leave) =>
    leave.employee.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>HR Employee Leave Management Tool</h1>

      <LeaveForm
        employee={employee}
        setEmployee={setEmployee}
        leaveType={leaveType}
        setLeaveType={setLeaveType}
        addLeave={addLeave}
      />

      <br />

      <FilterEmployee
        search={search}
        setSearch={setSearch}
      />

      <h2>Leave History</h2>

      <LeaveList leaves={filteredLeaves} />
    </div>
  );
}

export default App;