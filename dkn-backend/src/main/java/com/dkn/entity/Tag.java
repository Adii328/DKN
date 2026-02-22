package com.dkn.entity;

import jakarta.persistence.*;

import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "tags")
public class Tag {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String name;

    @ManyToMany(mappedBy = "tags")
    private Set<KnowledgeItem> knowledgeItems = new HashSet<>();

    public Tag() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public Set<KnowledgeItem> getKnowledgeItems() { return knowledgeItems; }
    public void setKnowledgeItems(Set<KnowledgeItem> knowledgeItems) { this.knowledgeItems = knowledgeItems; }
}
