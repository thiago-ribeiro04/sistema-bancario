// UserRepository.java
package com.example.sistemabancario.repository;

import com.example.sistemabancario.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User, Long> {
    User findByEmail(String email);
}