package com.rethesh.expensesplitter.service;

import com.rethesh.expensesplitter.model.Expense;
import com.rethesh.expensesplitter.model.Group;
import com.rethesh.expensesplitter.repository.ExpenseRepository;
import com.rethesh.expensesplitter.repository.GroupRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.*;

@Service
@RequiredArgsConstructor
public class SplitterService {

    private final GroupRepository groupRepository;
    private final ExpenseRepository expenseRepository;

    public List<Group> getAllGroups() { return groupRepository.findAll(); }

    public Group getGroup(Long id) {
        return groupRepository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Group not found: " + id));
    }

    public Group createGroup(Group group) { return groupRepository.save(group); }

    public void deleteGroup(Long id) { groupRepository.deleteById(id); }

    public List<Expense> getGroupExpenses(Long groupId) {
        return expenseRepository.findByGroupId(groupId);
    }

    public Expense addExpense(Expense expense) { return expenseRepository.save(expense); }

    public void deleteExpense(Long id) { expenseRepository.deleteById(id); }

    public Map<String, BigDecimal> calculateBalances(Long groupId) {
        List<Expense> expenses = expenseRepository.findByGroupId(groupId);
        Map<String, BigDecimal> balances = new HashMap<>();

        for (Expense expense : expenses) {
            int splitCount = expense.getSplitAmong().size();
            if (splitCount == 0) continue;

            BigDecimal share = expense.getAmount().divide(BigDecimal.valueOf(splitCount), 2, RoundingMode.HALF_UP);

            // Payer receives money back from others
            balances.merge(expense.getPaidBy(), expense.getAmount(), BigDecimal::add);

            // Each person owes their share
            for (String member : expense.getSplitAmong()) {
                balances.merge(member, share.negate(), BigDecimal::add);
            }
        }

        balances.replaceAll((k, v) -> v.setScale(2, RoundingMode.HALF_UP));
        return balances;
    }
}
