package com.Project.LiabraryManagemant.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.Project.LiabraryManagemant.entity.User;

public interface UserRepository extends JpaRepository<User,Long>{
	  Optional<User> findByEmail(String email);

}
