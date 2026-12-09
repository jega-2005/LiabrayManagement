package com.Project.LiabraryManagemant.sevice;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.Project.LiabraryManagemant.entity.User;
import com.Project.LiabraryManagemant.repository.UserRepository;

@Service
public class ImplService implements UserService{
	
	private UserRepository repo;
	
	public ImplService(UserRepository repo) {
		
		this.repo=repo;
		
	}

	@Override
	public User saveUser(User us) {
		return repo.save(us);
	}
	
	@Override
	public List<User> getAllUsers() {

		return repo.findAll();
	}

	@Override
	public User getById(Long id) {
		// TODO Auto-generated method stub
		return repo.findById(id).orElse(null);
	}

	@Override
	public void deleteById(Long id) {
		// TODO Auto-generated method stub
		repo.deleteById(id);
	}

	@Override
	public User findById(Long id) {
		// TODO Auto-generated method stub
		return repo.findById(id).orElse(null);
	}

	@Override
	public void deleteAll() {
		// TODO Auto-generated method stub
		repo.deleteAll();
	}

	@Override
	public User update(Long id, User us) {
		
		User u=repo.findById(id).orElse(null);
		
		if(u!=null) {
			u.setFirstName(us.getFirstName());
			u.setLastName(us.getLastName());
			u.setEmail(us.getEmail());
			u.setPassword(us.getPassword());
		}
	
		return repo.save(u);
	}


}
