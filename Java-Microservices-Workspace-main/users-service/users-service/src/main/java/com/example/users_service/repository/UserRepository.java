package com.example.users_service.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.users_service.model.MyUser;

public interface UserRepository extends JpaRepository<MyUser, Long> {


    MyUser findByUsernameAndPassword(String username, String password);
}
