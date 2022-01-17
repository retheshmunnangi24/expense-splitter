package com.rethesh.expensesplitter.controller;

import com.rethesh.expensesplitter.model.Expense;
import com.rethesh.expensesplitter.model.Group;
import com.rethesh.expensesplitter.service.SplitterService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
@RequiredArgsConstructor
public class SplitterController {

    private final SplitterService service;

    @GetMapping("/groups")
    public List<Group> getGroups() { return service.getAllGroups(); }

    @GetMapping("/groups/{id}")
    public ResponseEntity<Group> getGroup(@PathVariable Long id) {
        return ResponseEntity.ok(service.getGroup(id));
    }

    @PostMapping("/groups")
    public ResponseEntity<Group> createGroup(@Valid @RequestBody Group group) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.createGroup(group));
    }

    @DeleteMapping("/groups/{id}")
    public ResponseEntity<Void> deleteGroup(@PathVariable Long id) {
        service.deleteGroup(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/groups/{groupId}/expenses")
    public List<Expense> getExpenses(@PathVariable Long groupId) {
        return service.getGroupExpenses(groupId);
    }

    @PostMapping("/expenses")
    public ResponseEntity<Expense> addExpense(@Valid @RequestBody Expense expense) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.addExpense(expense));
    }

    @DeleteMapping("/expenses/{id}")
    public ResponseEntity<Void> deleteExpense(@PathVariable Long id) {
        service.deleteExpense(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/groups/{groupId}/balances")
    public ResponseEntity<Map<String, BigDecimal>> getBalances(@PathVariable Long groupId) {
        return ResponseEntity.ok(service.calculateBalances(groupId));
    }
}
