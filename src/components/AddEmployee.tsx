import React from "react";
import type { EmployeeType } from "../types/types";
import { useForm } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";

interface AddEmployeeProps {
  handleAddNewEmp: (newEmployee: Omit<EmployeeType, "id">) => void;
}

const AddEmployee = ({ handleAddNewEmp }: AddEmployeeProps) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Omit<EmployeeType, "id">>({
    defaultValues: {
      name: "",
      salary: 0,
      address: {
        city: "",
        country: "",
      },
    },
  });

  const onSubmit: SubmitHandler<Omit<EmployeeType, "id">> = (data) => {
    handleAddNewEmp(data);
    reset();
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">Add New Employee</h2>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-4 max-w-full text-left"
      >
        {/* Name Field */}
        <div className="flex flex-col">
          <label className="font-semibold text-gray-700 mb-1">Name</label>
          <input
            {...register("name", { required: "Employee name is required" })}
            placeholder="e.g: John Doe"
            className="border-2 border-gray-300 rounded-md p-2 focus:border-blue-500 focus:outline-none"
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
          )}
        </div>

        {/* Salary Field */}
        <div className="flex flex-col">
          <label className="font-semibold text-gray-700 mb-1">Salary</label>
          <input
            type="number"
            {...register("salary", {
              required: "Salary is required",
              min: { value: 0, message: "Salary must be a positive number" },
            })}
            placeholder="e.g: 50000"
            className="border-2 border-gray-300 rounded-md p-2 focus:border-blue-500 focus:outline-none"
          />
          {errors.salary && (
            <p className="text-red-500 text-sm mt-1">{errors.salary.message}</p>
          )}
        </div>

        {/* City Field */}
        <div className="flex flex-col">
          <label className="font-semibold text-gray-700 mb-1">City</label>
          <input
            {...register("address.city", {
              required: "City is required",
            })}
            placeholder="e.g: Lahore"
            className="border-2 border-gray-300 rounded-md p-2 focus:border-blue-500 focus:outline-none"
          />
          {errors.address?.city && (
            <p className="text-red-500 text-sm mt-1">
              {errors.address.city.message}
            </p>
          )}
        </div>

        {/* Country Field */}
        <div className="flex flex-col">
          <label className="font-semibold text-gray-700 mb-1">Country</label>
          <input
            {...register("address.country", {
              required: "Country is required",
            })}
            placeholder="e.g: Pakistan"
            className="border-2 border-gray-300 rounded-md p-2 focus:border-blue-500 focus:outline-none"
          />
          {errors.address?.country && (
            <p className="text-red-500 text-sm mt-1">
              {errors.address.country.message}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="bg-blue-500 text-white font-semibold rounded-md p-2 hover:bg-blue-600 transition mt-4"
        >
          Add Employee
        </button>
      </form>
    </div>
  );
};

export default AddEmployee;
