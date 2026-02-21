// TransactionRepository.java
package com.example.sistemabancario.repository;

import com.example.sistemabancario.entity.Transaction;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TransactionRepository extends JpaRepository<Transaction, Long> { }