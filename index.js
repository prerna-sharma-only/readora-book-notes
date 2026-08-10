import express from "express";
import ejs from "ejs";
import pg from "pg";
import bodyParser from "body-parser";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

const db = new pg.Client({
    user: process.env.PG_USER,
    host: process.env.PG_HOST,
    database: process.env.PG_DATABASE,
    password: process.env.PG_PASSWORD,
    port: process.env.PG_PORT,
});

db.connect()
    .then(() => {
        console.log("Connected to PostgreSQL");
    })
    .catch((error) => {
        console.log("Database connection error:", error);
    });

const coverAPI = "https://covers.openlibrary.org/b/id";
const searchAPI = "https://openlibrary.org/search.json";

//middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

//home page
app.get("/", async (req, res) => {
    try {
        const result = await db.query("SELECT * FROM books_detail");
        const data = result.rows;

        res.render("home.ejs", {
            coverAPI: coverAPI,
            books: data,
        });

    } catch (error) {
        console.log("Error loading books:", error);
        res.status(500).send("Something went wrong while loading your books.");
    }
});

// page that will open containing form to add a new book
app.get("/add-book-page", (req, res) => {
    res.render("add-book.ejs");
});


// add-book route (post request)
app.post("/add-book", async (req, res) => {

    try {

        // using search API
        const result = await axios.get(
            searchAPI + `?q=${req.body.title}`
        );

        // check if book was found
        if (result.data.docs.length === 0) {
            return res.status(404).send("Book not found.");
        }

        const id = result.data.docs[0].cover_i;
        const publishYear = result.data.docs[0].first_publish_year;

        await db.query(
            "INSERT INTO books_detail(title,cover_id,author,publish_year,rating,book_date,notes) VALUES($1,$2,$3,$4,$5,$6,$7)",
            [
                req.body.title,
                id,
                req.body.author,
                publishYear,
                req.body.rating,
                req.body.dateRead,
                req.body.notes,
            ]
        );

        res.redirect("/my-shelf");

    } catch (error) {

        console.log("Error adding book:", error);

        res.status(500).send(
            "Something went wrong while adding the book."
        );
    }
});


//edit.ejs page
app.get("/edit-page/:id", async (req, res) => {
    try {
        const book = await db.query(
            "SELECT * FROM books_detail WHERE id = $1",
            [req.params.id]
        );

        if (book.rows.length === 0) {
            return res.status(404).send("Book not found.");
        }

        res.render("edit.ejs", {
            book: book.rows[0],
            id: req.params.id
        });

    } catch (error) {
        console.log("Error loading edit page:", error);

        res.status(500).send(
            "Something went wrong while loading the book."
        );
    }
});

//edit route - post
app.post("/edit-book/:id", async (req, res) => {
    try {

        const result = await db.query(
            "UPDATE books_detail SET title = $1, author = $2, rating = $3, book_date = $4, notes = $5 WHERE id = $6",
            [
                req.body.title,
                req.body.author,
                req.body.rating,
                req.body.dateRead,
                req.body.notes,
                req.params.id
            ]
        );

        if (result.rowCount === 0) {
            return res.status(404).send("Book not found.");
        }

        res.redirect("/my-shelf");

    } catch (error) {
        console.log("Error updating book:", error);

        res.status(500).send(
            "Something went wrong while updating the book."
        );
    }
});

//delete route 
app.post("/delete-book/:id", async (req, res) => {
    try {
        const result = await db.query(
            "DELETE FROM books_detail WHERE id = $1",
            [req.params.id]
        );

        if (result.rowCount === 0) {
            return res.status(404).send("Book not found.");
        }

        res.redirect("/my-shelf");

    } catch (error) {
        console.log("Error deleting book:", error);

        res.status(500).send(
            "Something went wrong while deleting the book."
        );
    }
});


//myshelf route
app.get("/my-shelf", async (req, res) => {
    try {

        const sort = req.query.sort || "newest";

        const sortOptions = {
            newest: "book_date DESC NULLS LAST",
            oldest: "book_date ASC NULLS LAST",
            highest: "rating DESC NULLS LAST",
            lowest: "rating ASC NULLS LAST",
            az: "title ASC",
            za: "title DESC"
        };

        const orderBy = sortOptions[sort] || sortOptions.newest;

        const result = await db.query(
            `SELECT * FROM books_detail ORDER BY ${orderBy}`
        );

        res.render("shelf.ejs", {
            coverAPI: coverAPI,
            books: result.rows,
            currentSort: sort
        });

    } catch (error) {

        console.log("Error loading shelf:", error);

        res.status(500).send(
            "Something went wrong while loading your shelf."
        );
    }
});

// my notes route
app.get("/my-notes", async (req, res) => {
    try {
        const result = await db.query("SELECT * FROM books_detail");

        res.render("notes.ejs", {
            coverAPI: coverAPI,
            books: result.rows,
        });

    } catch (error) {
        console.log("Error loading notes:", error);

        res.status(500).send(
            "Something went wrong while loading your notes."
        );
    }
});

// about page
app.get("/about", (req, res) => {
    res.render("about.ejs");
});

//book-detail
// book detail page
app.get("/book-detail/:id", async (req, res) => {
    try {

        const result = await db.query(
            "SELECT * FROM books_detail WHERE id = $1",
            [req.params.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).send("Book not found.");
        }

        res.render("book-detail-page.ejs", {
            book: result.rows[0],
            coverAPI: coverAPI
        });

    } catch (error) {

        console.log("Error loading book detail:", error);

        res.status(500).send(
            "Something went wrong while loading this book."
        );
    }
});



app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
