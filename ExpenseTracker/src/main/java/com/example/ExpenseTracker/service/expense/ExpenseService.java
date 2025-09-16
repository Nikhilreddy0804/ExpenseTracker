package com.example.ExpenseTracker.service.expense;

import java.util.List;

import com.example.ExpenseTracker.dto.ExpenseDTO;
import com.example.ExpenseTracker.model.Expense;

public interface ExpenseService {

    Expense postExpense(ExpenseDTO dto);
    List<Expense> getAllExpenses();
    Expense getExpenseById(Long id);
    Expense updateExpense(Long id,ExpenseDTO expenseDTO);
    void deleteExpense(Long id);

}

