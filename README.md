<table style="border: none; width: 100%;">
<tr style="border: none;">

<td width="34%" align="center">

<img src="/public/images/readora-shelf.png" width="300" alt="Book Shelf"/>

</td>

<td style="border: none; width: 55%; vertical-align: middle;" width="66%">

# READORA    

> <img src="https://readme-typing-svg.demolab.com?font=Playfair+Display&size=26&duration=3000&pause=2000&color=7B2038&center=false&vCenter=true&width=600&lines=Books+worth+remembering."
  alt="READORA">

<p>
  <font color="#8B5E3C">
    <i>A quiet archive for the books you've read, the thoughts you've kept, and the ideas worth returning to.</i>
  </font>
</p>

<p>
  <strong>Read. Reflect. Remember.</strong>
</p> 


<img src="https://img.icons8.com/ios/100/7B2038/open-book.png" alt="book" width="40" height="40" />    

<a href="https://github.com/prerna-sharma-only/readora-book-notes">
<img src="https://img.shields.io/badge/GitHub%20Repository-7B2038?style=for-the-badge&logo=github&logoColor=white"
    alt="GitHub Repository">
</a>  
<a href="https://readora-book-notes.onrender.com/">
<img src="https://img.shields.io/badge/Live%20Link-7B2038?style=for-the-badge&logo=Project&logoColor=white"
    alt="Project">
</a> 




</td>

</tr>
</table>

<hr>


---

## <img src="https://img.icons8.com/ios/20/7B2038/open-book.png" alt="book" /> The idea behind Readora

> *Some books end. Their ideas don't.*

Readora is a personal reading journal for the books worth
remembering ~ bringing together your reading history, ratings,
notes, and reflections in one quiet collection.


**Read. Reflect. Remember.**

---

## <img src="https://img.icons8.com/ios/20/7B2038/open-book.png" alt="book" /> What Readora Does

Readora allows you to maintain a personal collection of books and keep
the experience around each book in one place.

| Feature | Description |
|---|---|
| Book Shelf | Browse and manage your personal reading collection |
| Add Book | Add books along with their details and personal notes |
| Book Details | Give every book its own dedicated page |
| Reading Notes | Keep personal thoughts attached to individual books |
| Ratings | Record how each book stayed with you |
| Reading Date | Keep track of when you read a book |
| Sorting | Organize books by title, rating, or reading date |
| Open Library | Fetch book information and cover images automatically |

---

## <img src="https://img.icons8.com/ios/20/7B2038/open-book.png" alt="book" /> Tech Stack

Readora uses a simple full-stack architecture focused on server-side
rendering and API-driven book information.

| Technology | Role |
|---|---|
| Node.js | Application runtime |
| Express.js | Server, routing, and application logic |
| EJS | Server-side page rendering |
| PostgreSQL | Persistent book and journal data |
| Open Library | Book search, metadata, and cover images |
| Axios | Communication with external APIs |
| CSS | Custom editorial interface |

---

## <img src="https://img.icons8.com/ios/20/7B2038/open-book.png" alt="book" /> Architecture

The application follows a straightforward request flow:

```text
Browser
   │
   ▼
Express.js
   │
   ├──────────────► PostgreSQL
   │
   └──────────────► Open Library API
                         │
                         ▼
                    Book Metadata
                         │
                         ▼
                        EJS
                         │
                         ▼
                      Browser
```

Express handles application routing and server-side logic, PostgreSQL
stores the reading journal, and Axios communicates with the Open Library
API whenever external book information is required.

EJS then brings the data together into the final pages.

---

## <img src="https://img.icons8.com/ios/20/7B2038/open-book.png" alt="book" /> Reading Room

A glimpse into the Readora experience.

<!-- <p align="center"> -->
  <!-- <img src="./screenshots/home.png" width="48%" alt="Readora Home">
  <img src="./screenshots/shelf.png" width="48%" alt="Readora Shelf">
</p> -->

<!-- <p align="center">
  <img src="./screenshots/add-book.png" width="48%" alt="Add Book"> -->
  <!-- <img src="./screenshots/book-detail.png" width="48%" alt="Book Details">
</p> -->

<!-- <p align="center">
  <img src="./screenshots/notes.png" width="48%" alt="Reading Notes"> -->
  <!-- <img src="./screenshots/about.png" width="48%" alt="About Readora">
</p> -->

---

## <img src="https://img.icons8.com/ios/20/7B2038/open-book.png" alt="book" /> The Reading Experience

Readora was intentionally designed to feel less like a conventional
dashboard and more like a **personal editorial journal**.

The visual language is built around:

- Serif-led typography
- Warm, paper-inspired surfaces
- Deep wine accents
- Generous whitespace
- Quiet borders and dividers
- Editorial layouts
- Responsive pages

The intention is simple:

> The interface should feel at home beside a bookshelf.

Every page is designed to keep the content at the center rather than
overloading the experience with unnecessary interface elements.

---

## <img src="https://img.icons8.com/ios/20/7B2038/open-book.png" alt="book" /> Project Structure

```text
readora-book-notes/
│
├── public/
│   ├── images/
│   └── styles/
│
├── views/
│   ├── partials/
│   ├── home.ejs
│   ├── shelf.ejs
│   ├── add-book.ejs
│   ├── book-detail.ejs
│   ├── notes.ejs
│   └── about.ejs
│
├── index.js
├── package.json
├── package-lock.json
└── README.md
```

---

## <img src="https://img.icons8.com/ios/20/7B2038/open-book.png" alt="book" /> Data & API Integration

Readora combines locally stored journal data with information retrieved
from the Open Library API.

### PostgreSQL

PostgreSQL is responsible for storing the user's reading collection,
including information such as:

- Book title
- Author
- Rating
- Reading date
- Personal notes
- Book-related metadata

### Open Library

When adding books, Readora can communicate with Open Library to retrieve
book information and cover artwork.

Axios is used to handle these external API requests.

This makes the application a practical example of combining a relational
database with a third-party REST API in a Node.js application.

---

## <img src="https://img.icons8.com/ios/20/7B2038/open-book.png" alt="book" /> Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- PostgreSQL
- Git

### Clone the Repository

```bash
git clone https://github.com/prerna-sharma-only/readora-book-notes.git
cd readora-book-notes
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env` file in the project root:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=your_database_name
DB_USER=your_database_user
DB_PASSWORD=your_database_password
```

Use your own PostgreSQL credentials and database configuration.

### Start the Application

```bash
node index.js
```

Then open:

```text
http://localhost:3000
```

---

## <img src="https://img.icons8.com/ios/20/7B2038/open-book.png" alt="book" /> What I Learned

Building Readora brought several parts of full-stack development together
in a single project.

The project helped me work with:

- Express.js routing
- EJS server-side rendering
- PostgreSQL database operations
- REST API integration
- Axios requests
- API response handling
- Dynamic page rendering
- CRUD-style application flows
- Environment variables
- Responsive frontend design
- Organizing a full-stack Node.js project

More importantly, it gave me an opportunity to build something around a
real use case rather than treating each technology as an isolated exercise. 


---

## <img src="https://img.icons8.com/ios/20/7B2038/open-book.png" alt="book" /> Future Direction

Readora can continue evolving as the reading journal grows.

Some possible additions include:

- Reading status
- Favorite books
- Search and filtering
- Reading goals
- Personal reading statistics
- Improved book discovery
- Better note organization
- User authentication
- Multiple reading shelves

The goal is to keep the experience personal rather than turning it into
an unnecessarily complex platform.

---


## <img src="https://img.icons8.com/ios/20/7B2038/open-book.png" alt="book" /> Behind Readora

<p><sub>The creator behind the project.</sub></p>

<table>

<tr>

<td>

### Prerna Sharma 👩🏻‍💻

Full Stack Developer 

Building clean, responsive and user-focused web applications while exploring modern backend technologies and REST APIs.

<br>

<a href="https://github.com/prerna-sharma-only">
<img src="https://img.shields.io/badge/GitHub-7B2038?style=for-the-badge&logo=github&logoColor=white"/>
</a>

<a href="https://www.linkedin.com/in/prerna-sharma-10425a360/">
<img src="https://img.shields.io/badge/LinkedIn-7B2038?style=for-the-badge&logo=linkedin&logoColor=white"/>
</a>

</td>

</tr>

</table>

---
