package com.dkn.service;

import com.dkn.dto.AuthResponse;
import com.dkn.dto.LoginRequest;
import com.dkn.dto.RegisterRequest;
import com.dkn.entity.User;
import com.dkn.exception.NotFoundException;
import com.dkn.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;

@Service
public class AuthService {
    private final UserRepository userRepository;
    private final AuditLogService auditLogService;

    public AuthService(UserRepository userRepository, AuditLogService auditLogService) {
        this.userRepository = userRepository;
        this.auditLogService = auditLogService;
    }

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new IllegalArgumentException("Email already exists");
        }

        User user = new User();
        user.setEmail(request.getEmail());
        user.setName(request.getName());
        user.setPassword(hashPassword(request.getPassword()));
        user.setRole(request.getRole() != null ? request.getRole() : com.dkn.enums.Role.CONSULTANT);

        User savedUser = userRepository.save(user);
        
        auditLogService.logAction(
            savedUser.getEmail(),
            "REGISTER",
            "USER",
            savedUser.getId(),
            "User registered with role: " + savedUser.getRole()
        );

        return new AuthResponse(
            savedUser.getId(),
            savedUser.getEmail(),
            savedUser.getName(),
            savedUser.getRole(),
            "Registration successful"
        );
    }

    public AuthResponse login(LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
            .orElseThrow(() -> new NotFoundException("Invalid email or password"));

        String hashedPassword = hashPassword(request.getPassword());
        if (!user.getPassword().equals(hashedPassword)) {
            throw new IllegalArgumentException("Invalid email or password");
        }

        auditLogService.logAction(
            user.getEmail(),
            "LOGIN",
            "USER",
            user.getId(),
            "User logged in"
        );

        return new AuthResponse(
            user.getId(),
            user.getEmail(),
            user.getName(),
            user.getRole(),
            "Login successful"
        );
    }

    private String hashPassword(String password) {
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] hash = digest.digest(password.getBytes(StandardCharsets.UTF_8));
            StringBuilder hexString = new StringBuilder();
            for (byte b : hash) {
                String hex = Integer.toHexString(0xff & b);
                if (hex.length() == 1) {
                    hexString.append('0');
                }
                hexString.append(hex);
            }
            return hexString.toString();
        } catch (NoSuchAlgorithmException e) {
            throw new RuntimeException("Error hashing password", e);
        }
    }
}
