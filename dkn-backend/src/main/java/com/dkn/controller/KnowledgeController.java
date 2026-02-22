package com.dkn.controller;

import com.dkn.dto.KnowledgeCreateRequest;
import com.dkn.entity.KnowledgeItem;
import com.dkn.enums.Role;
import com.dkn.service.KnowledgeService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/knowledge")
public class KnowledgeController {
    private final KnowledgeService knowledgeService;

    public KnowledgeController(KnowledgeService knowledgeService) {
        this.knowledgeService = knowledgeService;
    }

    @PostMapping
    public ResponseEntity<KnowledgeItem> createKnowledgeItem(
            @Valid @RequestBody KnowledgeCreateRequest request,
            @RequestHeader("X-User-Id") Long userId) {
        KnowledgeItem item = knowledgeService.createKnowledgeItem(request, userId);
        return ResponseEntity.status(HttpStatus.CREATED).body(item);
    }

    @GetMapping
    public ResponseEntity<List<KnowledgeItem>> getKnowledgeItems(
            @RequestHeader(value = "X-User-Role", required = false) String role) {
        List<KnowledgeItem> items;
        if ("ADMIN".equals(role) || "CHAMPION".equals(role)) {
            items = knowledgeService.getAllKnowledgeItems();
        } else {
            items = knowledgeService.getApprovedKnowledgeItems();
        }
        return ResponseEntity.ok(items);
    }

    @GetMapping("/{id}")
    public ResponseEntity<KnowledgeItem> getKnowledgeItemById(@PathVariable Long id) {
        KnowledgeItem item = knowledgeService.getKnowledgeItemById(id);
        return ResponseEntity.ok(item);
    }
}
