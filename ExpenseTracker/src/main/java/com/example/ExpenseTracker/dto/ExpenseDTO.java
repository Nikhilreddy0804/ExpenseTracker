package com.example.ExpenseTracker.dto;

import java.time.LocalDate;

import lombok.Data;

@Data
public class ExpenseDTO {

    private Long id;
    private String name;
    private String description;
    private String category;
    private String title;
    private LocalDate date;
    private Double amount;

}
