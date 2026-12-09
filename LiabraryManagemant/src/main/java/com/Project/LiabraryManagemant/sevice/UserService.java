package com.Project.LiabraryManagemant.sevice;

import java.util.List;

import com.Project.LiabraryManagemant.entity.User;


public interface UserService {
	
	User saveUser(User us);
	
	List<User> getAllUsers();

	User getById(Long id);

	void deleteById(Long id);

	User update(Long id, User us);

	User findById(Long id);

	void deleteAll();

}
