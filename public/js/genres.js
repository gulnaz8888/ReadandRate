const books = [
  { title: "The Hobbit", author: "J.R.R. Tolkien", img: "public/images/hobbit.jpg", desc: "The Hobbit is a fantasy classic full of adventure and magic.", genre: "Fantasy", link: "hobbit.html" },
  { title: "Sherlock Holmes", author: "Arthur Conan Doyle", img: "public/images/sherlock.jpg", desc: "Sherlock Holmes offers thrilling detective stories full of suspense.", genre: "Mystery", link: "sherlock.html" },
  { title: "Little Women", author: "Louisa May Alcott", img: "public/images/littlewomen.jpg", desc: "Little Women is a story about the March sisters navigating life’s challenges.", genre: "Fiction", link: "littlewomen.html" },
  { title: "Notebook", author: "Nicholas Sparks", img: "public/images/notebook.jpg", desc: "Notebook is a story about the enduring power of love.", genre: "Romance", link: "notebook.html" },
  { title: "The Martian", author: "Andy Weir", img: "public/images/martian.jpg", desc: "The Martian is a gripping science fiction story of survival on Mars.", genre: "Science Fiction", link: "themartian.html" },
  { title: "A Short History of Nearly Everything", author: "Bill Bryson", img: "public/images/billsbook.jpg", desc: "A Short History of Nearly Everything explores science in an accessible and entertaining way.", genre: "Non-fiction", link: "shorthistory.html" },
  { title: "Three Comrades", author: "Erich Maria Remarque", img: "public/images/threecomrades.jpg", desc: "Three Comrades tells a moving story of friendship, love, and loss in post-war Germany.", genre: "Fiction", link: "threecomrades.html" },
  { title: "IT", author: "Stephen King", img: "public/images/IT.jpg", desc: "IT is a chilling horror novel about fear, friendship, and an ancient evil lurking in Derry.", genre: "Horror", link: "it.html" }
];

document.addEventListener("DOMContentLoaded", () => {

  const container = document.getElementById("booksGrid");
  const genreFilter = document.getElementById("genreFilter");
  const searchInput = document.querySelector('.navbar input[type="search"]');
  const bookmarkIcon = document.querySelector('.floating-bookmark');

  function renderBooks(filter = "All", query = "") {
    if(!container) return;
    container.innerHTML = "";

    books
      .filter(book => (filter === "All" || book.genre === filter) &&
                      (book.title.toLowerCase().includes(query) || book.author.toLowerCase().includes(query)))
      .forEach(book => {
        const article = document.createElement("article");
        article.classList.add("heavy-rounded");
        article.innerHTML = `
          <h3><a href="${book.link}">${book.title}</a></h3>
          <figure>
            <a href="${book.link}"><img src="${book.img}" alt="${book.title}" width="150"></a>
            <figcaption>${book.author}</figcaption>
          </figure>
          <p><em>${book.title}</em> ${book.desc}</p>
          <a href="${book.genre.toLowerCase().replace(" ", "")}.html" class="genre-tag">${book.genre}</a>
          <button class="add-bookmark-btn" data-title="${book.title}">Add to Bookmark</button>
        `;
        container.appendChild(article);
      });

    attachBookmarkHandlers();
  }

  function addBookmark(title) {
    if(bookmarkIcon) {
      bookmarkIcon.classList.add('active');
      setTimeout(() => bookmarkIcon.classList.remove('active'), 800);
    }

    let saved = JSON.parse(localStorage.getItem('bookmarks')) || [];
    if(!saved.includes(title)) {
      saved.push(title);
      localStorage.setItem('bookmarks', JSON.stringify(saved));
    }

    const toast = document.createElement('div');
    toast.className = 'bookmark-toast';
    toast.textContent = `"${title}" added to bookmarks!`;
    document.body.appendChild(toast);
    $(toast).fadeIn(300).delay(1200).fadeOut(500, function(){ this.remove(); });
  }

  function attachBookmarkHandlers() {
    document.querySelectorAll('.add-bookmark-btn').forEach(btn => {
      btn.removeEventListener('click', btn._bookmarkHandler);
      btn._bookmarkHandler = function() { addBookmark(this.dataset.title); };
      btn.addEventListener('click', btn._bookmarkHandler);
    });
  }

  if(genreFilter) {
    genreFilter.addEventListener("change", e => renderBooks(e.target.value, searchInput ? searchInput.value.toLowerCase() : ""));
  }

  document.querySelectorAll('#genreAccordion button[data-genre]').forEach(btn => {
    btn.addEventListener('click', function() {
      renderBooks(this.dataset.genre, searchInput ? searchInput.value.toLowerCase() : "");
      if(genreFilter) genreFilter.value = this.dataset.genre;
    });
  });

  if(searchInput) {
    searchInput.addEventListener('input', e => renderBooks(genreFilter ? genreFilter.value : "All", e.target.value.toLowerCase()));
  }

  if(bookmarkIcon) {
    bookmarkIcon.addEventListener('click', () => {
      let saved = JSON.parse(localStorage.getItem('bookmarks')) || [];
      alert(saved.length === 0 ? "You have no bookmarks yet 📖" : "📚 Your Bookmarks:\n- " + saved.join("\n- "));
    });
  }

  renderBooks();
});
