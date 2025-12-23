import React from 'react'
import type { EmployeeType } from '../types/types'

interface EmployeeListProps {
  employees: EmployeeType[]
  onEdit?: (employee: EmployeeType) => void
  onDelete?: (id: number) => void
}

const EmployeeList = ({ employees, onEdit, onDelete }: EmployeeListProps) => {
  return (
    <div className="mt-8">
      <h2 className="text-2xl font-bold mb-4">Employee List</h2>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse border border-gray-300 text-left text-sm">
          <thead className="bg-blue-500 text-white">
            <tr>
              <th className="p-3 border border-gray-300">ID</th>
              <th className="p-3 border border-gray-300">Name</th>
              <th className="p-3 border border-gray-300">Salary</th>
              <th className="p-3 border border-gray-300">City</th>
              <th className="p-3 border border-gray-300">Country</th>
              <th className="p-3 border border-gray-300">Actions</th>
            </tr>
          </thead>

          <tbody>
            {employees.length === 0 ? (
              <tr>
                <td
                  className="text-center p-4 text-gray-500 border border-gray-300"
                  colSpan={6}
                >
                  No employees found
                </td>
              </tr>
            ) : (
              employees.map((emp, idx) => (
                <tr
                  key={emp.id}
                  className={`${
                    idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'
                  } hover:bg-gray-100 transition`}
                >
                  <td className="p-3 border border-gray-300 font-semibold">
                    {emp.id}
                  </td>
                  <td className="p-3 border border-gray-300">{emp.name}</td>
                  <td className="p-3 border border-gray-300">
                    Rs. {emp.salary.toLocaleString()}
                  </td>
                  <td className="p-3 border border-gray-300">
                    {emp.address.city}
                  </td>
                  <td className="p-3 border border-gray-300">
                    {emp.address.country}
                  </td>
                  <td className="p-3 border border-gray-300">
                    <div className="flex gap-2">
                      {onEdit && (
                        <button
                          onClick={() => onEdit(emp)}
                          className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 transition"
                        >
                          Edit
                        </button>
                      )}
                      {onDelete && (
                        <button
                          onClick={() => onDelete(emp.id)}
                          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
                        >
                          Delete
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default EmployeeList
