const books = [
  { title: "The Hobbit", author: "J.R.R. Tolkien", genre: "Fantasy", rating: 5, img: "public/images/hobbit.jpg" },
  { title: "Sherlock Holmes", author: "Arthur Conan Doyle", genre: "Mystery", rating: 4.8, img: "public/images/sherlock.jpg" },
  { title: "Little Women", author: "Louisa May Alcott", genre: "Fiction", rating: 4.5, img: "public/images/littlewomen.jpg" },
  { title: "Notebook", author: "Nicholas Sparks", genre: "Romance", rating: 4.3, img: "public/images/notebook.jpg" },
  { title: "The Martian", author: "Andy Weir", genre: "Science Fiction", rating: 4.2, img: "public/images/martian.jpg" },
  { title: "A Short History of Nearly Everything", author: "Bill Bryson", genre: "Non-fiction", rating: 4, img: "public/images/billsbook.jpg" },
  { title: "Three Comrades", author: "Erich Maria Remarque", genre: "Fiction", rating: 3.8, img: "public/images/threecomrades.jpg" },
  { title: "IT", author: "Stephen King", genre: "Horror", rating: 3.5, img: "public/images/IT.jpg" }
];

const booksContainer = document.getElementById("booksContainer");
const genreFilter = document.getElementById("genreFilter");
const sortRating = document.getElementById("sortRating");

function displayBooks(list) {
  if (!booksContainer) return;
  booksContainer.innerHTML = "";

  list.forEach(book => {
    const badgeClass =
      book.rating >= 5 ? "gold" :
      book.rating >= 4.8 ? "silver" :
      book.rating >= 4.5 ? "bronze" :
      book.rating >= 4.3 ? "place4" :
      book.rating >= 4.2 ? "place5" : "";

    const bookCard = document.createElement("article");
    bookCard.classList.add("book-card");
    bookCard.innerHTML = `
      <div class="badge ${badgeClass}">★ ${book.rating}</div>
      <img src="${book.img}" alt="${book.title}">
      <h3>${book.title}</h3>
      <p>${book.author}</p>
      <button class="read-btn">Read</button>
    `;
    booksContainer.appendChild(bookCard);
  });
}

function filterAndSort() {
  if (!genreFilter || !sortRating) return;

  let filtered = genreFilter.value === "all"
    ? books
    : books.filter(b => b.genre === genreFilter.value);

  filtered.sort((a, b) =>
    sortRating.value === "desc" ? b.rating - a.rating : a.rating - b.rating
  );

  displayBooks(filtered);
}

if (booksContainer) {
  displayBooks(books);
  if (genreFilter) genreFilter.addEventListener("change", filterAndSort);
  if (sortRating) sortRating.addEventListener("change", filterAndSort);
}
