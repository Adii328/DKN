package com.dkn.repository;

import com.dkn.entity.KnowledgeItem;
import com.dkn.enums.KnowledgeStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface KnowledgeItemRepository extends JpaRepository<KnowledgeItem, Long> {
    List<KnowledgeItem> findByStatus(KnowledgeStatus status);
    
    @Query("SELECT k FROM KnowledgeItem k WHERE k.status = :status AND " +
           "(LOWER(k.title) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(k.description) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(k.content) LIKE LOWER(CONCAT('%', :keyword, '%')))")
    List<KnowledgeItem> searchApprovedByKeyword(@Param("status") KnowledgeStatus status, 
                                                 @Param("keyword") String keyword);
    
    @Query("SELECT k FROM KnowledgeItem k JOIN k.tags t WHERE k.status = :status AND LOWER(t.name) = LOWER(:tagName)")
    List<KnowledgeItem> findByStatusAndTag(@Param("status") KnowledgeStatus status, 
                                           @Param("tagName") String tagName);
}
