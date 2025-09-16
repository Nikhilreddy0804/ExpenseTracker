package com.example.ExpenseTracker.service.income;

import java.util.List;

import com.example.ExpenseTracker.dto.IncomeDTO;
import com.example.ExpenseTracker.model.Income;

public interface IncomeService {


    Income postIncome(IncomeDTO incomeDTO);

    List<IncomeDTO> getAllIncomes();

    Income updateIncome(Long id,IncomeDTO incomeDTO);

    IncomeDTO getIncomeById(Long id);

    void deleteIncome(Long id);

}
