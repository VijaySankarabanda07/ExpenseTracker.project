package com.vijay.expensetracker.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.vijay.expensetracker.model.ExpenseTracker;
import com.vijay.expensetracker.repo.ExpenseTrackerRepo;

//Implementing Business logics in Service Layer 
@Service
public class ExpenseTrackerServiceImpl implements ExpenseTrackerService {

	@Autowired
	ExpenseTrackerRepo expenseTrackerRepo;

	@Override
	public ExpenseTracker createExpense(ExpenseTracker expenseTracker) {
		return expenseTrackerRepo.save(expenseTracker);// Insertion
	}

	@Override
	public List<ExpenseTracker> getAllExpenses() {
		return expenseTrackerRepo.findAll();// Reading all the rows
	}

	@Override
	public ExpenseTracker getExpense(Long expenseId) {
		return expenseTrackerRepo.findById(expenseId)
				.orElseThrow(() -> new ResponseStatusException(
						HttpStatus.NOT_FOUND, "Expense not found with ID: " + expenseId));// Read the Expense Based on ID
	}

	@Override
	public List<ExpenseTracker> getExpense(String category) {
		return expenseTrackerRepo.findByCategory(category);
	}

	@Override
	public ExpenseTracker updateExpense(ExpenseTracker expenseTracker, Long expenseId) {

		ExpenseTracker dbExpenseTracker = getExpense(expenseId);

		dbExpenseTracker.setAmount(expenseTracker.getAmount());
		dbExpenseTracker.setCategory(expenseTracker.getCategory());
		dbExpenseTracker.setDescription(expenseTracker.getDescription());
		dbExpenseTracker.setExpenseDate(expenseTracker.getExpenseDate());
		dbExpenseTracker.setLocation(expenseTracker.getLocation());
		dbExpenseTracker.setMerchantName(expenseTracker.getMerchantName());
		dbExpenseTracker.setPaymentMode(expenseTracker.getPaymentMode());
		dbExpenseTracker.setTitle(expenseTracker.getTitle());

		return expenseTrackerRepo.save(dbExpenseTracker);
	}

	@Override
	public void deleteExpense(Long expenseId) {
		expenseTrackerRepo.deleteById(expenseId);
	}

}
