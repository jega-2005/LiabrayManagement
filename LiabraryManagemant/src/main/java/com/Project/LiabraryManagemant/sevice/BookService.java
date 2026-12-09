
package com.Project.LiabraryManagemant.sevice;

import java.util.List;
import com.Project.LiabraryManagemant.entity.Books;

public interface BookService {

    Books saveBook(Books book);

    List<Books> getAllBooks();

    Books getBookById(Long id);

    void deleteBook(Long id);
    
    List<Books> searchBooks(String title, String author, Integer pages);
}
