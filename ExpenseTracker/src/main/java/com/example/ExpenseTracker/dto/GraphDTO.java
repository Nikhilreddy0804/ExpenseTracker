package com.example.ExpenseTracker.dto;

import java.util.List;

import com.example.ExpenseTracker.model.Expense;
import com.example.ExpenseTracker.model.Income;

import lombok.Data;

@Data
public class GraphDTO {

    private List<Income> incomeList;
    private List<Expense> expenseList;

}
