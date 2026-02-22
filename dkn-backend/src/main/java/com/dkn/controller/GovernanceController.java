package com.dkn.controller;

import com.dkn.dto.ReviewRequest;
import com.dkn.entity.KnowledgeItem;
import com.dkn.entity.Review;
import com.dkn.enums.Role;
import com.dkn.service.GovernanceService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/governance")
public class GovernanceController {
    private final GovernanceService governanceService;

    public GovernanceController(GovernanceService governanceService) {
        this.governanceService = governanceService;
    }

    @GetMapping("/pending")
    public ResponseEntity<List<KnowledgeItem>> getPendingItems(
            @RequestHeader("X-User-Role") String role) {
        if (!"CHAMPION".equals(role) && !"ADMIN".equals(role)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }
        List<KnowledgeItem> items = governanceService.getPendingItems();
        return ResponseEntity.ok(items);
    }

    @PostMapping("/review/{id}")
    public ResponseEntity<Review> reviewKnowledgeItem(
            @PathVariable Long id,
            @Valid @RequestBody ReviewRequest request,
            @RequestHeader("X-User-Id") Long reviewerId,
            @RequestHeader("X-User-Role") String role) {
        if (!"CHAMPION".equals(role) && !"ADMIN".equals(role)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }
        Review review = governanceService.reviewKnowledgeItem(id, request, reviewerId);
        return ResponseEntity.ok(review);
    }
}
