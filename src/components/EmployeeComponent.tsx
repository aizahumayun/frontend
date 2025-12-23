import React, { useEffect, useState } from "react";
import type { EmployeeType } from "../types/types";
import AddEmployee from "./AddEmployee";
import EmployeeList from "./EmployeeList";

const EmployeeComponent = () => {
  const [employees, setEmployees] = useState<EmployeeType[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [editingEmployee, setEditingEmployee] = useState<EmployeeType | null>(null);

  const API_URL = "http://localhost:3000/employees";

  // Fetch all employees
  const fetchEmployees = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error("Failed to fetch employees");
      const data: EmployeeType[] = await response.json();
      setEmployees(data);
    } catch (err) {
      const errorMsg = (err as Error)?.message || "Failed to load employees";
      setError(errorMsg);
      console.error(errorMsg, err);
    } finally {
      setLoading(false);
    }
  };

  // Initial fetch
  useEffect(() => {
    fetchEmployees();
  }, []);

  // Create new employee
  const handleAddNewEmp = async (newEmployee: Omit<EmployeeType, "id">) => {
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newEmployee),
      });
      
      const responseData = await response.json();
      
      if (!response.ok) {
        const errorMessage = responseData.error || "Failed to add employee";
        throw new Error(errorMessage);
      }
      
      const createdEmployee: EmployeeType = responseData;
      setEmployees((prev) => [...prev, createdEmployee]);
      setError(null);
    } catch (err) {
      const errorMsg = (err as Error).message || "Failed to load employees";
      setError(errorMsg);
      console.error("Error adding employee:", errorMsg, err);
    }
  };

  // Delete employee
  const handleDeleteEmp = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) return;
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) throw new Error("Failed to delete employee");
      setEmployees((prev) => prev.filter((emp) => emp.id !== id));
      setError(null);
    } catch (err) {
      const errorMsg = (err as Error)?.message ||"Failed to delete employee";
      setError(errorMsg);
      console.error(errorMsg, err);
    }
  };

  // Edit employee - open modal
  const handleEditEmp = (employee: EmployeeType) => {
    setEditingEmployee({ ...employee });
    setError(null);
  };

  // Save edited employee
  const handleEditSave = async (updatedEmployee: EmployeeType) => {
    try {
      const response = await fetch(`${API_URL}/${updatedEmployee.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: updatedEmployee.name,
          salary: updatedEmployee.salary,
          address: updatedEmployee.address,
        }),
      });

      const responseData = await response.json();

      if (!response.ok) {
        const errorMessage = responseData.error || "Failed to update employee";
        throw new Error(errorMessage);
      }

      setEmployees((prev) =>
        prev.map((emp) => (emp.id === updatedEmployee.id ? responseData : emp))
      );
      setEditingEmployee(null);
      setError(null);
    } catch (err) {
      const errorMsg = (err as Error)?.message || "Failed to update employee";
      setError(errorMsg);
      console.error("Error updating employee:", errorMsg, err);
    }
  };

  // Cancel edit
  const handleEditCancel = () => {
    setEditingEmployee(null);
    setError(null);
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <h1 className="text-4xl font-bold text-center mb-2 text-gray-800">
          Employee CRUD System
        </h1>
        <p className="text-center text-gray-600 mb-8">
          Manage your employee database with ease
        </p>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
            <p className="font-semibold">Error:</p>
            <p>{error}</p>
            <button
              onClick={() => setError(null)}
              className="mt-2 text-sm underline hover:no-underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="text-center p-8">
            <p className="text-gray-600 text-lg">Loading employees...</p>
          </div>
        )}

        {/* Main Content */}
        {!loading && (
          <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Add Employee Form */}
        <div className="lg:w-1/3">
          <div className="bg-white p-6 rounded-lg shadow-md sticky top-8">
            <AddEmployee handleAddNewEmp={handleAddNewEmp} />
          </div>
        </div>

        {/* Employee List */}
        <div className="lg:w-2/3">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <EmployeeList
              employees={employees}
              onEdit={handleEditEmp}
              onDelete={handleDeleteEmp}
            />
          </div>
        </div>

      </div>
        )}

        {/* Refresh Button */}
        <div className="mt-8 text-center">
          <button
            onClick={fetchEmployees}
            disabled={loading}
            className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition disabled:bg-gray-400"
          >
            {loading ? "Refreshing..." : "Refresh Data"}
          </button>
        </div>

        {/* Employee Count */}
        <div className="mt-6 text-center text-gray-600">
          <p>Total Employees: <span className="font-bold text-lg">{employees.length}</span></p>
        </div>

        {/* Edit Modal */}
        {editingEmployee && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
              <h2 className="text-2xl font-bold mb-4">Edit Employee</h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleEditSave(editingEmployee);
                }}
                className="flex flex-col gap-4"
              >
                {/* Name Field */}
                <div className="flex flex-col">
                  <label className="font-semibold text-gray-700 mb-1">Name</label>
                  <input
                    type="text"
                    value={editingEmployee.name}
                    onChange={(e) =>
                      setEditingEmployee({ ...editingEmployee, name: e.target.value })
                    }
                    className="border-2 border-gray-300 rounded-md p-2 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                {/* Salary Field */}
                <div className="flex flex-col">
                  <label className="font-semibold text-gray-700 mb-1">Salary</label>
                  <input
                    type="number"
                    value={editingEmployee.salary}
                    onChange={(e) =>
                      setEditingEmployee({ ...editingEmployee, salary: Number(e.target.value) })
                    }
                    className="border-2 border-gray-300 rounded-md p-2 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                {/* City Field */}
                <div className="flex flex-col">
                  <label className="font-semibold text-gray-700 mb-1">City</label>
                  <input
                    type="text"
                    value={editingEmployee.address.city}
                    onChange={(e) =>
                      setEditingEmployee({
                        ...editingEmployee,
                        address: { ...editingEmployee.address, city: e.target.value },
                      })
                    }
                    className="border-2 border-gray-300 rounded-md p-2 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                {/* Country Field */}
                <div className="flex flex-col">
                  <label className="font-semibold text-gray-700 mb-1">Country</label>
                  <input
                    type="text"
                    value={editingEmployee.address.country}
                    onChange={(e) =>
                      setEditingEmployee({
                        ...editingEmployee,
                        address: { ...editingEmployee.address, country: e.target.value },
                      })
                    }
                    className="border-2 border-gray-300 rounded-md p-2 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                {/* Buttons */}
                <div className="flex gap-2 mt-4">
                  <button
                    type="submit"
                    className="flex-1 bg-blue-500 text-white font-semibold rounded-md p-2 hover:bg-blue-600 transition"
                  >
                    Save Changes
                  </button>
                  <button
                    type="button"
                    onClick={handleEditCancel}
                    className="flex-1 bg-gray-400 text-white font-semibold rounded-md p-2 hover:bg-gray-500 transition"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmployeeComponent;
