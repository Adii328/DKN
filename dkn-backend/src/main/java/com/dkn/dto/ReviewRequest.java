package com.dkn.dto;

import jakarta.validation.constraints.NotBlank;

public class ReviewRequest {
    @NotBlank(message = "Decision is required")
    private String decision; // "APPROVED" or "REJECTED"

    private String comment;

    public String getDecision() { return decision; }
    public void setDecision(String decision) { this.decision = decision; }
    public String getComment() { return comment; }
    public void setComment(String comment) { this.comment = comment; }
}
