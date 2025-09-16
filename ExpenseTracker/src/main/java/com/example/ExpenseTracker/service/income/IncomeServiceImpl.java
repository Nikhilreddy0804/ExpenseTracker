package com.example.ExpenseTracker.service.income;

import java.util.Comparator;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;


import com.example.ExpenseTracker.dto.IncomeDTO;
import com.example.ExpenseTracker.model.Income;
import com.example.ExpenseTracker.repository.IncomeRepo;

import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class IncomeServiceImpl implements IncomeService{

    private final IncomeRepo incomeRepo;

    public Income postIncome(IncomeDTO incomeDTO){
        return saveOrUpdateIncome(new Income(), incomeDTO);
    }

     private  Income saveOrUpdateIncome(Income income,IncomeDTO incomeDTO){
    
   
         income.setCategory(incomeDTO.getCategory());
         income.setDate(incomeDTO.getDate());
         income.setDescription(incomeDTO.getDescription());
         income.setAmount(incomeDTO.getAmount());
         income.setTitle(incomeDTO.getTitle());

         return incomeRepo.save(income);

  }
  
  public List<IncomeDTO> getAllIncomes(){
    return incomeRepo.findAll().stream()
    .sorted(Comparator.comparing(Income::getDate).reversed())
    .map(Income::getIncomeDto).collect(Collectors.toList());
  }


  public Income updateIncome(Long id,IncomeDTO incomeDTO){
    Optional<Income> optionalIncome = incomeRepo.findById(id);
    if(optionalIncome.isPresent()){
      return saveOrUpdateIncome(optionalIncome.get(), incomeDTO);
    } else {
      throw new EntityNotFoundException("Income is not present with id : "+ id);
    }
  }

  public IncomeDTO getIncomeById(Long id){
    Optional<Income> optionalIncome = incomeRepo.findById(id);
    if(optionalIncome.isPresent()){
      return optionalIncome.get().getIncomeDto();
    } else {
      throw new EntityNotFoundException("Income is not present with this id : "+ id);
    }
  }

  public void deleteIncome(Long id){
    Optional<Income> optionalIncome = incomeRepo.findById(id);
    if(optionalIncome.isPresent()){
      incomeRepo.deleteById(id);
    } else {
      throw new EntityNotFoundException("Income is not present with this id : "+id);
    }
  }



}
