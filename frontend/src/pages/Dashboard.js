import React, { useEffect, useState } from "react";
import EmployerDashboard from "./EmployerDashboard";
import JobSeekerDashboard from "./JobSeekerDashboard";

function Dashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);
  }, []);

  if (!user) {
    return (
      <div style={{ textAlign: "center", padding: "100px" }}>
        <h2>Please login to view your dashboard.</h2>
      </div>
    );
  }

  // ✅ Role-based dashboard rendering
  if (user.role === "employer") {
    return <EmployerDashboard />;
  } else if (user.role === "jobseeker") {
    return <JobSeekerDashboard />;
  } else {
    return (
      <div style={{ textAlign: "center", padding: "100px" }}>
        <h2>Invalid role. Please contact admin.</h2>
      </div>
    );
  }
}

export default Dashboard;
