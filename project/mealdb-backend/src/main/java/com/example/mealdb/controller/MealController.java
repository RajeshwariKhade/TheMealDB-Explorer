package com.example.mealdb.controller;

import com.example.mealdb.service.MealService;
import jakarta.validation.constraints.NotBlank;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:3000")
public class MealController {

    private final MealService service;

    public MealController(MealService service) {
        this.service = service;
    }

    // GET all categories
    @GetMapping("/categories")
    public Map categories() {
        return service.getCategories();
    }

    // Search meals
    @GetMapping("/search")
    public Map search(@RequestParam @NotBlank String name) {
        return service.searchMeals(name);
    }

    // Get meals by category
    @GetMapping("/category/{category}")
    public Map category(@PathVariable String category) {
        return service.getByCategory(category);
    }

    // Random meal
    @GetMapping("/random")
    public Map random() {
        return service.randomMeal();
    }

    // Meal details
    @GetMapping("/meal/{id}")
    public Map mealDetails(@PathVariable String id) {
        return service.getMealById(id);
    }
}
