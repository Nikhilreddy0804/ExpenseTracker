package com.example.ExpenseTracker.model;

import java.time.LocalDate;

import com.example.ExpenseTracker.dto.IncomeDTO;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.Data;

@Entity
@Data
public class Income  {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    
    private Long id;
    private String title;
    private Double amount;
    private String category;
    private LocalDate date;
    private String description;

    public IncomeDTO getIncomeDto() {
    IncomeDTO dto = new IncomeDTO();
    dto.setAmount(this.amount);
    dto.setCategory(this.category);
    dto.setDate(this.date);
    dto.setDescription(this.description);
    dto.setTitle(this.title);
    dto.setId(id);
    return dto;
}


    

}
