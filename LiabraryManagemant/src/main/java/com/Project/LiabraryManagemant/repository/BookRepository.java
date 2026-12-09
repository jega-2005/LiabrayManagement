
package com.Project.LiabraryManagemant.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.Project.LiabraryManagemant.entity.Books;

public interface BookRepository extends JpaRepository<Books, Long> {

    List<Books> findByTitleContainingIgnoreCase(String title);

    List<Books> findByAuthorContainingIgnoreCase(String author);

    List<Books> findByPages(Integer pages);
}
