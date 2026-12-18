package com.vijay.expensetracker.controller;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.vijay.expensetracker.model.ExpenseTracker;
import com.vijay.expensetracker.service.ExpenseTrackerService;

//Creating Mapping 
//http://localhost:9999/expense/getExpenses
@RestController
@RequestMapping("/expense")
@CrossOrigin(origins = "*")
public class ExpenseController {
	@Autowired
	ExpenseTrackerService expenseTrackerService;

	@PutMapping("/update/{expenseId}")
	ExpenseTracker updateExpense(@PathVariable Long expenseId, @RequestBody ExpenseTracker expenseTracker) {
		return expenseTrackerService.updateExpense(expenseTracker, expenseId);
	}

	@DeleteMapping("/del/{expenseId}")
	String deleteExpense(@PathVariable Long expenseId) {
		expenseTrackerService.deleteExpense(expenseId);
		return "Expense with ID " + expenseId + "Deleted Successfully ";
	}

	@GetMapping("/getexpenses")
	List<ExpenseTracker> getAllExpenses() {
		return expenseTrackerService.getAllExpenses();
	}

	// http://localhost:9999/expense/getExpense/5
	@GetMapping("/getexpense/{expenseId}")
	ExpenseTracker getExpense(@PathVariable Long expenseId) {
		return expenseTrackerService.getExpense(expenseId);
	}

	// http://localhost:9999/expense/cat/getExpense/5
	@GetMapping("/getExpense/cat/{category}")
	List<ExpenseTracker> getExpense(@PathVariable String category) {
		return expenseTrackerService.getExpense(category);
	}

	@GetMapping("/hello")
	String hello123() {
		return "Spring Boot is more SImple than core Java";
	}

	@PostMapping("/create")
	ExpenseTracker createExpense(@RequestBody ExpenseTracker expenseTracker) {
		return expenseTrackerService.createExpense(expenseTracker);
	}

}
