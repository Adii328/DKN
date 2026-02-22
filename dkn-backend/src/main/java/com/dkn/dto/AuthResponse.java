package com.dkn.dto;

import com.dkn.enums.Role;

public class AuthResponse {
    private Long id;
    private String email;
    private String name;
    private Role role;
    private String message;

    public AuthResponse() {}

    public AuthResponse(Long id, String email, String name, Role role, String message) {
        this.id = id;
        this.email = email;
        this.name = name;
        this.role = role;
        this.message = message;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public Role getRole() { return role; }
    public void setRole(Role role) { this.role = role; }
    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }
}
