// UserController.java
package com.example.sistemabancario.controller;

import com.example.sistemabancario.dto.LoginRequest;
import com.example.sistemabancario.dto.RegisterRequest;
import com.example.sistemabancario.entity.User;
import com.example.sistemabancario.security.JwtUtil;
import com.example.sistemabancario.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/users")
public class UserController {

    @Autowired
    private UserService userService;

    @Autowired
    private JwtUtil jwtUtil;

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest req) {
        User user = new User();
        user.setEmail(req.getEmail());
        user.setPassword(req.getPassword());
        userService.register(user);
        return ResponseEntity.ok("Cadastro realizado com sucesso!");
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest req) {
        User user = userService.login(req.getEmail(), req.getPassword());
        if(user != null) {
            String token = jwtUtil.generateToken(user.getEmail(), user.getRole());
            Map<String, String> resp = new HashMap<>();
            resp.put("token", token);
            return ResponseEntity.ok(resp);
        }
        return ResponseEntity.status(401).body("Email ou senha inválidos");
    }
}