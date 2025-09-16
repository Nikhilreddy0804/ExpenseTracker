package com.example.ExpenseTracker.service.stats;

import java.time.LocalDate;
import java.util.Optional;
import java.util.OptionalDouble;
import java.util.List;
import org.springframework.stereotype.Service;

import com.example.ExpenseTracker.dto.GraphDTO;
import com.example.ExpenseTracker.dto.StatsDTO;
import com.example.ExpenseTracker.model.Expense;
import com.example.ExpenseTracker.model.Income;
import com.example.ExpenseTracker.repository.ExpenseRepo;
import com.example.ExpenseTracker.repository.IncomeRepo;

import lombok.RequiredArgsConstructor;

@RequiredArgsConstructor
@Service
public class StatsServiceImpl implements StatsService {

    private final IncomeRepo incomeRepo;
    private final ExpenseRepo expenseRepo;

    public GraphDTO getChartData(){
        LocalDate endDate=LocalDate.now();
        LocalDate startDate = endDate.minusDays(27);

        GraphDTO graphDTO = new GraphDTO();

        graphDTO.setExpenseList(expenseRepo.findByDateBetween(startDate, endDate));
        graphDTO.setIncomeList(incomeRepo.findByDateBetween(startDate, endDate));

        return graphDTO;

    }

    public StatsDTO getStats(){
        Double totalIncome=incomeRepo.sumAllAmounts();
        Double totalExpense = expenseRepo.sumAllAmounts();

        Optional<Income> optionalIncome = incomeRepo.findFirstByOrderByDateDesc();
        Optional<Expense> optionalExpense = expenseRepo.findFirstByOrderByDateDesc();

        StatsDTO statsDTO = new StatsDTO();
        statsDTO.setExpense(totalExpense);
        statsDTO.setIncome(totalIncome);

        optionalExpense.ifPresent(statsDTO::setLatestExpense);
        optionalIncome.ifPresent(statsDTO::setLatestIncome);

        statsDTO.setBalance(totalIncome-totalExpense);
        
        List<Income> incomeList = incomeRepo.findAll();
        List<Expense> expenseList = expenseRepo.findAll();

        OptionalDouble minIncome = incomeList.stream().mapToDouble(Income::getAmount).min();
        OptionalDouble maxIncome = incomeList.stream().mapToDouble(Income::getAmount).max();

        OptionalDouble minExpense = expenseList.stream().mapToDouble(Expense::getAmount).min();
        OptionalDouble maxExpense = expenseList.stream().mapToDouble(Expense::getAmount).max();

        statsDTO.setMaxExpense(maxExpense.isPresent() ? maxExpense.getAsDouble():null);
        statsDTO.setMinExpense(minExpense.isPresent() ? minExpense.getAsDouble():null);

        statsDTO.setMaxIncome(maxIncome.isPresent() ? maxIncome.getAsDouble():null);
        statsDTO.setMinIncome(minIncome.isPresent() ? minIncome.getAsDouble():null);


        return statsDTO;
    }




}
