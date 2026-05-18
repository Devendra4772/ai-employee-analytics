const express = require('express');
const router = express.Router();
const { 
  createEmployee, 
  getEmployees, 
  searchEmployees, 
  updateEmployee, 
  deleteEmployee 
} = require('../controllers/employeeController');
const auth = require('../middleware/authMiddleware');

// Note: Routes are protected with auth middleware where needed

// @route   GET api/employees/search
// @desc    Search employees by department
// @access  Private
router.get('/search', auth, searchEmployees);

// @route   GET api/employees
// @desc    Get all employees
// @access  Private
router.get('/', auth, getEmployees);

// @route   POST api/employees
// @desc    Create an employee
// @access  Private
router.post('/', auth, createEmployee);

// @route   PUT api/employees/:id
// @desc    Update an employee
// @access  Private
router.put('/:id', auth, updateEmployee);

// @route   DELETE api/employees/:id
// @desc    Delete an employee
// @access  Private
router.delete('/:id', auth, deleteEmployee);

module.exports = router;
