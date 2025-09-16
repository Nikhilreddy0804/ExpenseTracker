package com.example.ExpenseTracker.dto;

import java.time.LocalDate;

import lombok.Data;

@Data
public class IncomeDTO {

    private Long id;
    private String title;
    private Double amount;
    private String category;
    private LocalDate date;
    private String description;

}
