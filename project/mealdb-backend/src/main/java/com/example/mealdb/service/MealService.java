package com.example.mealdb.service;

import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.Map;

@Service
public class MealService {

    private final RestTemplate restTemplate = new RestTemplate();
    private static final String API = "https://www.themealdb.com/api/json/v1/1/";

    @Cacheable("categories")
    public Map getCategories() {
        return restTemplate.getForObject(API + "categories.php", Map.class);
    }

    @Cacheable(value = "search", key = "#name")
    public Map searchMeals(String name) {
        return restTemplate.getForObject(API + "search.php?s=" + name, Map.class);
    }

    @Cacheable(value = "category", key = "#category")
    public Map getByCategory(String category) {
        return restTemplate.getForObject(API + "filter.php?c=" + category, Map.class);
    }

    @Cacheable("random")
    public Map randomMeal() {
        return restTemplate.getForObject(API + "random.php", Map.class);
    }

    @Cacheable(value = "meal", key = "#id")
    public Map getMealById(String id) {
        return restTemplate.getForObject(API + "lookup.php?i=" + id, Map.class);
    }
}
