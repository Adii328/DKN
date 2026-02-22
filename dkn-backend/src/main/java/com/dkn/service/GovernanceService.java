package com.dkn.service;

import com.dkn.dto.ReviewRequest;
import com.dkn.entity.KnowledgeItem;
import com.dkn.entity.Review;
import com.dkn.entity.User;
import com.dkn.enums.KnowledgeStatus;
import com.dkn.exception.NotFoundException;
import com.dkn.repository.KnowledgeItemRepository;
import com.dkn.repository.ReviewRepository;
import com.dkn.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class GovernanceService {
    private final KnowledgeItemRepository knowledgeItemRepository;
    private final ReviewRepository reviewRepository;
    private final UserRepository userRepository;
    private final AuditLogService auditLogService;

    public GovernanceService(KnowledgeItemRepository knowledgeItemRepository, ReviewRepository reviewRepository,
                             UserRepository userRepository, AuditLogService auditLogService) {
        this.knowledgeItemRepository = knowledgeItemRepository;
        this.reviewRepository = reviewRepository;
        this.userRepository = userRepository;
        this.auditLogService = auditLogService;
    }

    public List<KnowledgeItem> getPendingItems() {
        return knowledgeItemRepository.findByStatus(KnowledgeStatus.PENDING_REVIEW);
    }

    @Transactional
    public Review reviewKnowledgeItem(Long itemId, ReviewRequest request, Long reviewerId) {
        KnowledgeItem item = knowledgeItemRepository.findById(itemId)
            .orElseThrow(() -> new NotFoundException("Knowledge item not found"));

        if (item.getStatus() != KnowledgeStatus.PENDING_REVIEW) {
            throw new IllegalArgumentException("Item is not pending review");
        }

        User reviewer = userRepository.findById(reviewerId)
            .orElseThrow(() -> new NotFoundException("Reviewer not found"));

        // Update status
        if ("APPROVED".equalsIgnoreCase(request.getDecision())) {
            item.setStatus(KnowledgeStatus.APPROVED);
        } else if ("REJECTED".equalsIgnoreCase(request.getDecision())) {
            item.setStatus(KnowledgeStatus.REJECTED);
        } else {
            throw new IllegalArgumentException("Decision must be APPROVED or REJECTED");
        }

        knowledgeItemRepository.save(item);

        // Create review record
        Review review = new Review();
        review.setKnowledgeItem(item);
        review.setReviewer(reviewer);
        review.setDecision(request.getDecision().toUpperCase());
        review.setComment(request.getComment());
        Review savedReview = reviewRepository.save(review);

        auditLogService.logAction(
            reviewer.getEmail(),
            request.getDecision().toUpperCase(),
            "KNOWLEDGE_ITEM",
            item.getId(),
            "Reviewed knowledge item: " + item.getTitle() + ". Comment: " + (request.getComment() != null ? request.getComment() : "No comment")
        );

        return savedReview;
    }
}
