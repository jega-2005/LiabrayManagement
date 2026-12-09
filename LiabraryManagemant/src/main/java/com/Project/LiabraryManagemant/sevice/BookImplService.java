
package com.Project.LiabraryManagemant.sevice;

import java.util.List;

import org.springframework.stereotype.Service;

import com.Project.LiabraryManagemant.entity.Books;
import com.Project.LiabraryManagemant.repository.BookRepository;

@Service
public class BookImplService implements BookService {

    private final BookRepository repo;

    public BookImplService(BookRepository repo) {
        this.repo = repo;
    }

    @Override
    public Books saveBook(Books book) {
        return repo.save(book);
    }

    @Override
    public List<Books> getAllBooks() {
        return repo.findAll();
    }

    @Override
    public Books getBookById(Long id) {
        return repo.findById(id).orElse(null);
    }

    @Override
    public void deleteBook(Long id) {
        repo.deleteById(id);
    }
    

@Override
public List<Books> searchBooks(String title, String author, Integer pages) {

    if (title != null && !title.isBlank()) {
        return repo.findByTitleContainingIgnoreCase(title);
    }

    if (author != null && !author.isBlank()) {
        return repo.findByAuthorContainingIgnoreCase(author);
    }

    if (pages != null) {
        return repo.findByPages(pages);
    }

    return repo.findAll();
}

}
