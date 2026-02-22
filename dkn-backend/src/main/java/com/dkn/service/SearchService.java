package com.dkn.service;

import com.dkn.entity.KnowledgeItem;
import com.dkn.enums.KnowledgeStatus;
import com.dkn.repository.KnowledgeItemRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SearchService {
    private final KnowledgeItemRepository knowledgeItemRepository;

    public SearchService(KnowledgeItemRepository knowledgeItemRepository) {
        this.knowledgeItemRepository = knowledgeItemRepository;
    }

    public List<KnowledgeItem> searchByKeyword(String keyword) {
        if (keyword == null || keyword.trim().isEmpty()) {
            return knowledgeItemRepository.findByStatus(KnowledgeStatus.APPROVED);
        }
        return knowledgeItemRepository.searchApprovedByKeyword(KnowledgeStatus.APPROVED, keyword.trim());
    }

    public List<KnowledgeItem> searchByTag(String tagName) {
        if (tagName == null || tagName.trim().isEmpty()) {
            return knowledgeItemRepository.findByStatus(KnowledgeStatus.APPROVED);
        }
        return knowledgeItemRepository.findByStatusAndTag(KnowledgeStatus.APPROVED, tagName.trim());
    }
}
