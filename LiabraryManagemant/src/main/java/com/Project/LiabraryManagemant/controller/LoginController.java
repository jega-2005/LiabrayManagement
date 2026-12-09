package com.Project.LiabraryManagemant.controller;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.Project.LiabraryManagemant.DTO.UserLogin;
import com.Project.LiabraryManagemant.sevice.Login;

@RestController
@RequestMapping("/users")
@CrossOrigin(origins = "http://127.0.0.1:5500")
public class LoginController {

    @Autowired
    private Login log;

    @PostMapping("/login")
    public String login(@RequestBody UserLogin login) {

        String email = login.getEmail();
        String password = login.getPassword();

        boolean status = log.login(email, password);

        if (status) {
            return "Login Successful";
        }

        return "Invalid Email or Password";
    }
}