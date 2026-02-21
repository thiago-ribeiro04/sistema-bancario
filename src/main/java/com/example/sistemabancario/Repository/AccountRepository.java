// AccountRepository.java
package com.example.sistemabancario.repository;

import com.example.sistemabancario.entity.Account;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AccountRepository extends JpaRepository<Account, Long> { }