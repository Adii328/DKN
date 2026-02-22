package com.dkn.controller;

import com.dkn.entity.KnowledgeItem;
import com.dkn.service.SearchService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/search")
public class SearchController {
    private final SearchService searchService;

    public SearchController(SearchService searchService) {
        this.searchService = searchService;
    }

    @GetMapping
    public ResponseEntity<List<KnowledgeItem>> search(
            @RequestParam(value = "q", required = false) String keyword,
            @RequestParam(value = "tag", required = false) String tag) {
        List<KnowledgeItem> results;
        
        if (tag != null && !tag.trim().isEmpty()) {
            results = searchService.searchByTag(tag);
        } else if (keyword != null && !keyword.trim().isEmpty()) {
            results = searchService.searchByKeyword(keyword);
        } else {
            results = searchService.searchByKeyword("");
        }
        
        return ResponseEntity.ok(results);
    }
}
