import React, { useContext } from "react";
import { FinanceContext } from "../context/FinanceContext";

function RoleSwitcher() {
  const { role, setRole } = useContext(FinanceContext);

  return (
    <div className="role-switcher">
      <label htmlFor="role-select">Role</label>
      <select id="role-select" value={role} onChange={(e) => setRole(e.target.value)}>
        <option value="viewer">Viewer</option>
        <option value="admin">Admin</option>
      </select>
    </div>
  );
}

export default RoleSwitcher;