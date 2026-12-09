package com.Project.LiabraryManagemant.sevice;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.Project.LiabraryManagemant.DTO.UserLogin;
import com.Project.LiabraryManagemant.entity.User;
import com.Project.LiabraryManagemant.repository.UserRepository;

@Service
public class Login implements LoginForm {

    @Autowired
    private UserRepository repo;
    

    @Override
    public boolean login(String email, String password) {

        User us = repo.findByEmail(email).orElse(null);

        if (us == null) {
            return false;
        }

        return password.equals(us.getPassword());
    }
}