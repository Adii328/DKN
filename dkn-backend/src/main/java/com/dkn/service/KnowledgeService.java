package com.dkn.service;

import com.dkn.dto.KnowledgeCreateRequest;
import com.dkn.entity.KnowledgeItem;
import com.dkn.entity.Tag;
import com.dkn.entity.User;
import com.dkn.enums.KnowledgeStatus;
import com.dkn.exception.NotFoundException;
import com.dkn.repository.KnowledgeItemRepository;
import com.dkn.repository.TagRepository;
import com.dkn.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Service
public class KnowledgeService {
    private final KnowledgeItemRepository knowledgeItemRepository;
    private final UserRepository userRepository;
    private final TagRepository tagRepository;
    private final AuditLogService auditLogService;

    public KnowledgeService(KnowledgeItemRepository knowledgeItemRepository, UserRepository userRepository,
                            TagRepository tagRepository, AuditLogService auditLogService) {
        this.knowledgeItemRepository = knowledgeItemRepository;
        this.userRepository = userRepository;
        this.tagRepository = tagRepository;
        this.auditLogService = auditLogService;
    }

    @Transactional
    public KnowledgeItem createKnowledgeItem(KnowledgeCreateRequest request, Long authorId) {
        User author = userRepository.findById(authorId)
            .orElseThrow(() -> new NotFoundException("User not found"));

        KnowledgeItem item = new KnowledgeItem();
        item.setTitle(request.getTitle());
        item.setDescription(request.getDescription());
        item.setContent(request.getContent());
        item.setAuthor(author);
        item.setStatus(KnowledgeStatus.PENDING_REVIEW);

        // Handle tags
        Set<Tag> tags = new HashSet<>();
        if (request.getTags() != null) {
            for (String tagName : request.getTags()) {
                if (tagName != null && !tagName.trim().isEmpty()) {
                    Tag tag = tagRepository.findByName(tagName.trim())
                        .orElseGet(() -> {
                            Tag newTag = new Tag();
                            newTag.setName(tagName.trim());
                            return tagRepository.save(newTag);
                        });
                    tags.add(tag);
                }
            }
        }
        item.setTags(tags);

        KnowledgeItem saved = knowledgeItemRepository.save(item);

        auditLogService.logAction(
            author.getEmail(),
            "UPLOAD_KNOWLEDGE",
            "KNOWLEDGE_ITEM",
            saved.getId(),
            "Created knowledge item: " + saved.getTitle()
        );

        return saved;
    }

    public List<KnowledgeItem> getApprovedKnowledgeItems() {
        return knowledgeItemRepository.findByStatus(KnowledgeStatus.APPROVED);
    }

    public List<KnowledgeItem> getAllKnowledgeItems() {
        return knowledgeItemRepository.findAll();
    }

    public KnowledgeItem getKnowledgeItemById(Long id) {
        return knowledgeItemRepository.findById(id)
            .orElseThrow(() -> new NotFoundException("Knowledge item not found"));
    }
}
