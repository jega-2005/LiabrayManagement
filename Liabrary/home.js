
document.addEventListener("DOMContentLoaded", () => {

    // --------------------------------
    // API CONFIGURATION
    // --------------------------------

    const API_URL = "http://localhost:8080/Api";


    // --------------------------------
    // HTML ELEMENTS
    // --------------------------------

    const showFormBtn = document.getElementById("showFormBtn");
    const cancelFormBtn = document.getElementById("cancelFormBtn");

    const addBookForm = document.getElementById("addBookForm");
    const bookForm = document.getElementById("bookForm");

    const bookGrid = document.getElementById("bookGrid");
    const featuredNoResults = document.getElementById("featuredNoResults");

    const titleInput = document.getElementById("searchTitle");
    const authorInput = document.getElementById("searchAuthor");
    const pagesInput = document.getElementById("searchPages");

    const searchBtn = document.getElementById("searchBtn");

    const searchResults = document.getElementById("searchResults");
    const searchResultGrid = document.getElementById("searchResultGrid");
    const searchNoResults = document.getElementById("searchNoResults");
    const searchCount = document.getElementById("searchCount");

    const viewAllBtn = document.getElementById("viewAllBtn");


    // --------------------------------
    // SHOW ADD BOOK FORM
    // --------------------------------

    showFormBtn.addEventListener("click", () => {

        addBookForm.style.display = "block";

        addBookForm.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });


    // --------------------------------
    // CANCEL ADD BOOK FORM
    // --------------------------------

    cancelFormBtn.addEventListener("click", () => {

        bookForm.reset();

        addBookForm.style.display = "none";

    });


    // --------------------------------
    // CREATE BOOK CARD
    // --------------------------------

    function createBookCard(book, index) {

        const card = document.createElement("div");
        card.className = "book-card";

        const cover = document.createElement("div");

        const coverClasses = [
            "cover-one",
            "cover-two",
            "cover-three",
            "cover-four"
        ];

        const icons = [
            "fa-code",
            "fa-brain",
            "fa-laptop-code",
            "fa-lightbulb"
        ];

        cover.className = `book-cover ${coverClasses[index % 4]}`;

        const icon = document.createElement("i");

        icon.className = `fa-solid ${icons[index % 4]}`;

        cover.appendChild(icon);


        const details = document.createElement("div");
        details.className = "book-details";

        const title = document.createElement("h3");
        title.textContent = book.title ?? "Untitled";

        const author = document.createElement("p");
        author.textContent = book.author ?? "Unknown Author";

        const pages = document.createElement("span");
        pages.textContent = `${book.pages} Pages`;

        details.append(title, author, pages);

        card.append(cover, details);

        return card;

    }


    // --------------------------------
    // DISPLAY BOOKS
    // --------------------------------

    function displayBooks(books, grid, noResultsElement) {

        grid.innerHTML = "";

        if (!Array.isArray(books) || books.length === 0) {

            noResultsElement.style.display = "block";

            return;

        }

        noResultsElement.style.display = "none";

        books.forEach((book, index) => {

            const card = createBookCard(book, index);

            grid.appendChild(card);

        });

    }


    // --------------------------------
    // LOAD ALL BOOKS FROM DATABASE
    // --------------------------------

    async function loadBooks() {

        try {

            const response = await fetch(`${API_URL}/books`);

            if (!response.ok) {

                throw new Error("Unable to load books");

            }

            const books = await response.json();

            displayBooks(
                books,
                bookGrid,
                featuredNoResults
            );

        } catch (error) {

            console.error("Load Books Error:", error);

            alert("Unable to connect to Spring Boot.");

        }

    }


    // --------------------------------
    // ADD BOOK TO DATABASE
    // --------------------------------

    bookForm.addEventListener("submit", async (event) => {

        event.preventDefault();


        const username = document.getElementById("username").value.trim();

        const title = document.getElementById("title").value.trim();

        const author = document.getElementById("author").value.trim();

        const pages = Number(
            document.getElementById("pages").value
        );


        // Existing user ID from PostgreSQL
        const userId = 1;


        // VALIDATION

        if (!username || !title || !author || !pages || pages <= 0) {

            alert("Please enter valid book details.");

            return;

        }


        // BOOK OBJECT

        const book = {

            title: title,

            author: author,

            pages: pages,

            user: {
                id: userId
            }

        };


        try {

            const response = await fetch(`${API_URL}/books`, {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(book)

            });


            if (!response.ok) {

                const errorText = await response.text();

                throw new Error(errorText);

            }


            alert("Book added successfully!");


            // RESET FORM

            bookForm.reset();


            // HIDE FORM

            addBookForm.style.display = "none";


            // REFRESH FEATURED BOOKS

            await loadBooks();


        } catch (error) {

            console.error("Add Book Error:", error);

            alert("Unable to add book. Check browser console.");

        }

    });


    // --------------------------------
    // SEARCH BOOKS
    // --------------------------------

    async function searchBooks() {

        const params = new URLSearchParams();


        const title = titleInput.value.trim();

        const author = authorInput.value.trim();

        const pages = pagesInput.value.trim();


        // ADD SEARCH PARAMETERS

        if (title) {
            params.append("title", title);
        }

        if (author) {
            params.append("author", author);
        }

        if (pages) {
            params.append("pages", pages);
        }


        // SHOW SEARCH RESULTS SECTION

        searchResults.style.display = "block";

        searchResultGrid.innerHTML = "";

        searchNoResults.style.display = "none";

        searchCount.textContent = "Searching...";


        try {

            let url = `${API_URL}/books`;


            // IF SEARCH INPUT EXISTS

            if (params.toString()) {

                url = `${API_URL}/books/search?${params.toString()}`;

            }


            // CALL SPRING BOOT API

            const response = await fetch(url);


            if (!response.ok) {

                throw new Error("Search failed");

            }


            // GET JSON RESPONSE

            const books = await response.json();


            // DISPLAY RESULTS BELOW SEARCH BAR

            displayBooks(
                books,
                searchResultGrid,
                searchNoResults
            );


            // UPDATE RESULT COUNT

            searchCount.textContent =
                `${books.length} book(s) found`;


        } catch (error) {

            console.error("Search Error:", error);

            searchCount.textContent = "Search failed";

            searchNoResults.textContent =
                "Unable to search books. Please try again.";

            searchNoResults.style.display = "block";

        }


        // SCROLL TO SEARCH RESULTS

        searchResults.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }


    // --------------------------------
    // SEARCH BUTTON CLICK
    // --------------------------------

    searchBtn.addEventListener("click", searchBooks);


    // --------------------------------
    // SEARCH USING ENTER KEY
    // --------------------------------

    [titleInput, authorInput, pagesInput].forEach(input => {

        input.addEventListener("keydown", (event) => {

            if (event.key === "Enter") {

                event.preventDefault();

                searchBooks();

            }

        });

    });


    // --------------------------------
    // VIEW ALL BOOKS
    // --------------------------------

    viewAllBtn.addEventListener("click", () => {

        loadBooks();

        document.getElementById("books").scrollIntoView({
            behavior: "smooth"
        });

    });


    // --------------------------------
    // LOAD BOOKS WHEN PAGE OPENS
    // --------------------------------

    loadBooks();

});
