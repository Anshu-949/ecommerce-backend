package com.ecommerce.backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.ecommerce.backend.model.User;
import com.ecommerce.backend.repository.UserRepository;

@RestController
@RequestMapping("/auth")
@CrossOrigin("*")
public class AuthController {

    @Autowired
    private UserRepository repo;

    // ================= REGISTER =================
    @PostMapping("/register")
    public String register(@RequestBody User user) {

        User existing =
                repo.findByUsername(user.getUsername());

        if(existing != null) {

            return "Username already exists";
        }

        // DEFAULT ROLE
        user.setRole("USER");

        repo.save(user);

        return "Registration Successful";
    }

    // ================= LOGIN =================
    @PostMapping("/login")
    public String login(@RequestBody User user) {

        User existing =
                repo.findByUsername(user.getUsername());

        if(existing == null) {

            return "User not found";
        }

        if(!existing.getPassword()
                .equals(user.getPassword())) {

            return "Wrong password";
        }

        // RETURN ROLE
        return existing.getRole();
    }
}