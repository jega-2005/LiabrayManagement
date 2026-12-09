package com.Project.LiabraryManagemant.controller;

import java.util.List;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.Project.LiabraryManagemant.entity.Books;
import com.Project.LiabraryManagemant.entity.User;
import com.Project.LiabraryManagemant.sevice.BookImplService;
import com.Project.LiabraryManagemant.sevice.ImplService;

@RestController
@RequestMapping("/Api")
@CrossOrigin("*")
public class UserController {
	
	private ImplService service;
	private BookImplService ser;
	
	public UserController(ImplService service,BookImplService ser) {
		
		this.service=service;
		this.ser=ser;	
		}
	
	@PostMapping
	public User saveController(@RequestBody User Us) {
		
		return service.saveUser(Us);
	}
	
	@GetMapping
	public List<User> getAll() {
		return service.getAllUsers();
	}

	@GetMapping("/{id}")
	public User getId(@PathVariable Long id) {
		return service.getById(id);

	}

	@DeleteMapping("/{id}")
	public String DeleteId(@PathVariable Long id) {
		
		User user=service.findById(id);
		
		if(user!=null){
			
			service.deleteById(id);
			return "Deleted Successfully......!";
			
		}
		else {
			return "Data Not Found......!";
		}
	}

	@PutMapping("/{id}")
	public User update(@PathVariable Long id, @RequestBody User us) {
		return service.update(id, us);

	}

	@DeleteMapping
	public String deleteAll() {
		service.deleteAll();
		return "All Users Deleted Successfully...!";
	}



}
