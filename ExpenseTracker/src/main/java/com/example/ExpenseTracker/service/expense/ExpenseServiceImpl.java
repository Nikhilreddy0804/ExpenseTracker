package com.example.ExpenseTracker.service.expense;


import java.util.Comparator;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.example.ExpenseTracker.dto.ExpenseDTO;
import com.example.ExpenseTracker.model.Expense;
import com.example.ExpenseTracker.repository.ExpenseRepo;

import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ExpenseServiceImpl implements ExpenseService{
  private final ExpenseRepo ExpenseRepo;
  public Expense postExpense(ExpenseDTO expenseDTO){
    return saveOrUpdateExpense(new Expense(), expenseDTO);
  }
  private  Expense saveOrUpdateExpense(Expense expense,ExpenseDTO expenseDTO){
    
   
    expense.setAmount(expenseDTO.getAmount());
    expense.setCategory(expenseDTO.getCategory());
    expense.setDate(expenseDTO.getDate());
    expense.setDescription(expenseDTO.getDescription());
    expense.setTitle(expenseDTO.getTitle());

    return ExpenseRepo.save(expense);

  } 
  public List<Expense> getAllExpenses(){
    return ExpenseRepo.findAll().stream()
    .sorted(Comparator.comparing(Expense::getDate).reversed())
    .collect(Collectors.toList());
  }

  public Expense getExpenseById(Long id){
    Optional<Expense> optionalexpense=ExpenseRepo.findById(id);
    if(optionalexpense.isPresent()){
      return optionalexpense.get();
    } else {
      throw new EntityNotFoundException("Expense is not present with id"+id);
    }
  }

  public Expense updateExpense(Long id,ExpenseDTO expenseDTO){
    Optional<Expense> optionalExpense=ExpenseRepo.findById(id);
    if(optionalExpense.isPresent()){
      return saveOrUpdateExpense(optionalExpense.get(), expenseDTO);
    } else {
      throw new EntityNotFoundException("Expense is not present with this id "+id);
    }
  }

  public void deleteExpense(Long id){
    Optional<Expense> optionalexpense= ExpenseRepo.findById(id);
    if(optionalexpense.isPresent()){
      ExpenseRepo.deleteById(id);
    } else {
      throw new EntityNotFoundException("Expense is not present with id"+id);
    }
  }


}

