import React, { useEffect, useState } from "react";
import { Form, Button } from "react-bootstrap";

const EmployeeForm = ({ onAddEmployee, onUpdateEmployee,onCancel ,editingEmployee}) => {
  const [empId, setEmpId] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [position, setPosition] = useState("");

   useEffect(() => {
    if (editingEmployee) {
      setEmpId(editingEmployee.EmpId);
      setName(editingEmployee.name);
      setEmail(editingEmployee.email);
      setPosition(editingEmployee.position);
    } else {
      setEmpId("");
      setName("");
      setEmail("");
      setPosition("");
    }
  }, [editingEmployee]);
  const handleSubmit = (e) => {
    e.preventDefault();
    const employeeData = { EmpId:empId, name, email, position };
      if (editingEmployee) {
      onUpdateEmployee({ ...employeeData, id: editingEmployee.id });
    } else {
      onAddEmployee(employeeData);
    }

  };
  return (
    <>
      <div className="mt-4">
        <h3>Add new Employee</h3>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>EmpId</Form.Label>
            <Form.Control
              type="text"
              value={empId}
              onChange={(e) => setEmpId(e.target.value)}
            ></Form.Control>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Name</Form.Label>
            <Form.Control
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
            ></Form.Control>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Position</Form.Label>
            <Form.Control
              type="text"
              value={position}
              onChange={(e) => setPosition(e.target.value)}
              required
            />
          </Form.Group>
          <Button variant="primary" type="submit" className="me-2">
             {editingEmployee ? "Update" : "Submit"}
          </Button>
          <Button variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
        </Form>
      </div>
    </>
  );
};

export default EmployeeForm;
