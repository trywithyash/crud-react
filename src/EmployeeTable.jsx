import React, { useState, useEffect } from "react";
import { Container, Table, Button } from "react-bootstrap";
import EmployeeForm from "./EmployeeForm";

const EmployeeTable = () => {
  const [employees, setEmployees] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  useEffect(() => {
    fetch("http://localhost:3000/employees")
      .then((response) => response.json())
      .then((data) => setEmployees(data))
      .catch((error) => console.error("Error fetching data:", error));
  }, []);

  const fetchEmployees = () => {
    fetch("http://localhost:3000/employees")
      .then((response) => response.json())
      .then((data) => setEmployees(data))
      .catch((error) => console.error("Error fetching data:", error));
  };

  const handleDeleteEmployee = (id) => {
    fetch(`http://localhost:3000/employees/${id}`, {
      method: "DELETE",
    })
      .then(() => {
        fetchEmployees();
      })
      .catch((error) => console.error("Error deleting employee:", error));
  };

  const handleUpdateEmployee = (updatedEmployee) => {
    fetch(`http://localhost:3000/employees/${updatedEmployee.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedEmployee),
    })
      .then(() => {
        fetchEmployees(); 
        setShowForm(false);
        setEditingEmployee(null);
      })
      .catch((error) => console.error("Error updating employee:", error));
  };

  const handleAddEmployee = (newEmployee) => {
    fetch("http://localhost:3000/employees", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newEmployee),
    })
      .then((response) => response.json())
      .then(() => {
        fetchEmployees();
        setShowForm(false);
      })
      .catch((error) => console.error("Error adding employee:", error));
  };
  const handleEditEmployee = (employee) => {
    setEditingEmployee(employee);
    setShowForm(true);
  };
  return (
    <>
      <Container className="mt-5">
        <h1 className="text-center mb-4">Employee Management</h1>
        <div className="d-flex justify-content-end mb-3">
          <Button onClick={() => setShowForm(true)}>Add New Employee</Button>
        </div>
        {showForm ? (
          <EmployeeForm
            onAddEmployee={handleAddEmployee}
            onUpdateEmployee={handleUpdateEmployee}
            onCancel={() => {
              setShowForm(false);
              setEditingEmployee(null);
            }}
            editingEmployee={editingEmployee}
          />
        ) : (
          <Table striped bordered hover responsive>
            <thead>
              <tr>
                <th>EmpId</th>
                <th>Name</th>
                <th>Email</th>
                <th>Position</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((employee) => (
                <tr key={employee.id}>
                  <td>{employee.EmpId}</td>
                  <td>{employee.name}</td>
                  <td>{employee.email}</td>
                  <td>{employee.position}</td>
                  <td>
                    <Button
                      variant="info"
                      className="me-2"
                      onClick={() => {
                        handleEditEmployee(employee);
                      }}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="danger"
                      onClick={() => handleDeleteEmployee(employee.id)}
                    >
                      Delete
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
        ;
      </Container>
    </>
  );
};

export default EmployeeTable;
