
package com.Project.LiabraryManagemant.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.Project.LiabraryManagemant.entity.Books;
import com.Project.LiabraryManagemant.sevice.BookService;

@RestController
@RequestMapping("/Api/books")
@CrossOrigin("*")
public class BookController {

    private final BookService service;

    public BookController(BookService service) {
        this.service = service;
    }

    @PostMapping
    public Books saveBook(@RequestBody Books book) {
        return service.saveBook(book);
    }

    @GetMapping
    public List<Books> getAllBooks() {
        return service.getAllBooks();
    }

    @GetMapping("/{id}")
    public Books getBookById(@PathVariable Long id) {
        return service.getBookById(id);
    }

    @DeleteMapping("/{id}")
    public String deleteBook(@PathVariable Long id) {
        service.deleteBook(id);
        return "Book deleted successfully!";
    }

    @GetMapping("/search")
    public List<Books> searchBooks(
            @RequestParam(required = false) String title,
            @RequestParam(required = false) String author,
            @RequestParam(required = false) Integer pages) {

        return service.searchBooks(title, author, pages);
    }
}
