function updateTaskCounter() {
  const counter = document.getElementById("taskCounter");
  const list = document.getElementById("taskList");
  const empty = document.getElementById("emptyState");
  if (!counter || !list || !empty) return;

  const count = list.children.length;
  counter.textContent = count === 1 ? "1 task" : `${count} tasks`;
  empty.style.display = count === 0 ? "block" : "none";
}

document.addEventListener("DOMContentLoaded", () => {
  if (window.jQuery) {
    $("#heroTextBtn").on("click", function () {
      $(".hero-banner .lead").html("Read smart. Rate fair. Find better.");
    });

    $("#heroColorBtn").on("click", function () {
      const $h1 = $(".hero-banner h1");
      $h1.addClass("hero-solid").css({ color: "#fff", letterSpacing: "0.5px" });
      $h1.find("span").removeClass("text-success").css({ color: "inherit" });
    });

    $(".hero-banner h1 span").css({ color: "inherit" });

    $("#promoHide").on("click", function () {
      $("#promoBar").slideUp();
    });

    $("#promoShow").on("click", function () {
      $("#promoBar").slideDown();
    });

    $("#promoLink").on("click", function (e) {
      e.preventDefault();
      window.location.href = this.href;
    });

    $(".top-rated-section .book-card img").hover(
      function () {
        $(this).stop(true, true).fadeTo(150, 0.85);
      },
      function () {
        $(this).stop(true, true).fadeTo(150, 1);
      }
    );

    $("#toggleGenresLink").on("click", function () {
      const $cta = $(".genres-section a.btn.btn-dark");
      if ($cta.length === 0) return;
      const current = $cta.attr("href");
      if (current === "genres.html") {
        $cta
          .attr("href", "top.html")
          .html('<i class="fas fa-arrow-right me-2"></i>See All Top');
      } else {
        $cta
          .attr("href", "genres.html")
          .html('<i class="fas fa-arrow-right me-2"></i>See All Genres');
      }
    });

    const pulse = () =>
      $(".books-count-badge")
        .stop(true, true)
        .animate({ opacity: 0.6, paddingLeft: "+=6" }, 120)
        .animate({ opacity: 1, paddingLeft: "-=6" }, 120);

    $("#sortRatingAsc, #sortRatingDesc, #sortProgressAsc, #sortProgressDesc")
      .on("click", pulse);
  }

  const sortRatingAsc = document.getElementById("sortRatingAsc");
  const sortRatingDesc = document.getElementById("sortRatingDesc");
  const sortProgressAsc = document.getElementById("sortProgressAsc");
  const sortProgressDesc = document.getElementById("sortProgressDesc");
  const originalBooksList = document.getElementById("originalBooksList");
  const sortedBooksList = document.getElementById("sortedBooksList");
  const bookSortError = document.getElementById("bookSortError");

  let booksData = null;

  if (originalBooksList && sortedBooksList) {
    booksData = [
      { name: "The Hobbit",        rating: 4.9, progress: 95, author: "J.R.R. Tolkien",     genre: "Fantasy" },
      { name: "Sherlock Holmes",   rating: 4.8, progress: 92, author: "Arthur Conan Doyle", genre: "Mystery" },
      { name: "Harry Potter",      rating: 4.8, progress: 98, author: "J.K. Rowling",       genre: "Fantasy" },
      { name: "The Book Thief",    rating: 4.7, progress: 78, author: "Markus Zusak",       genre: "Historical" },
      { name: "Little Women",      rating: 4.6, progress: 88, author: "Louisa May Alcott",  genre: "Fiction" },
      { name: "The Little Women",  rating: 4.5, progress: 85, author: "Louisa May Alcott",  genre: "Fiction" },
      { name: "IT",                rating: 4.4, progress: 55, author: "Stephen King",       genre: "Horror" },
      { name: "Notebook",          rating: 4.3, progress: 65, author: "Nicholas Sparks",    genre: "Romance" },
      { name: "The Martian",       rating: 4.3, progress: 70, author: "Andy Weir",          genre: "Sci-Fi" },
      { name: "The Silent Forest", rating: 4.2, progress: 45, author: "Jane Doe",           genre: "Mystery" },
      { name: "Dreamcatcher",      rating: 4.1, progress: 35, author: "Stephen King",       genre: "Horror" },
      { name: "Three Comrades",    rating: 4.0, progress: 40, author: "Erich M. Remarque",  genre: "Fiction" }
    ].map((b, i) => ({ ...b, _i: i }));

    const stars = (r) => {
      const full = Math.floor(r);
      const half = r % 1 >= 0.5;
      return "★".repeat(full) + (half ? "½" : "") + "☆".repeat(5 - full - (half ? 1 : 0));
    };

    const pColor = (p) =>
      p >= 90 ? "#28a745" :
      p >= 70 ? "#20c997" :
      p >= 50 ? "#ffc107" :
      p >= 30 ? "#fd7e14" : "#dc3545";

    const pText = (p) =>
      p >= 90 ? "Completed" :
      p >= 70 ? "Almost done" :
      p >= 50 ? "In progress" :
      p >= 30 ? "Started" : "Just began";

    function renderOriginal() {
      originalBooksList.innerHTML = "";
      booksData.forEach((book) => {
        const col = document.createElement("div");
        col.className = "col-lg-3 col-md-4 col-6";
        col.innerHTML = `
          <div class="book-mini-card text-center p-3 rounded">
            <div class="book-emoji mb-2 fs-4">📚</div>
            <h6 class="book-title-small mb-1">${book.name}</h6>
            <small class="text-muted d-block mb-1">${book.author}</small>
            <div class="rating-small text-warning mb-1">${stars(book.rating)}</div>
            <div class="progress" style="height:6px;">
              <div class="progress-bar" style="width:${book.progress}%; background:${pColor(book.progress)}"></div>
            </div>
            <small class="text-muted">${book.progress}%</small>
          </div>`;
        originalBooksList.appendChild(col);
      });
    }

    function renderSorted(list, sortBy, order) {
      sortedBooksList.innerHTML = "";
      list.forEach((book, idx) => {
        const item = document.createElement("div");
        item.className =
          "list-group-item d-flex justify-content-between align-items-center book-item";
        item.innerHTML = `
          <div class="flex-grow-1">
            <div class="d-flex justify-content-between align-items-start mb-2">
              <div>
                <strong class="book-title">${book.name}</strong><br>
                <small class="text-muted author">by ${book.author}</small>
                <span class="badge bg-secondary ms-2">${book.genre}</span>
              </div>
              <span class="badge bg-primary rounded-pill rank-badge">#${idx + 1}</span>
            </div>
            <div class="row align-items-center">
              <div class="col-md-6">
                <small class="text-muted"><strong>Rating:</strong>
                  <span class="rating-stars">${stars(book.rating)}</span> (${book.rating})
                </small>
              </div>
              <div class="col-md-6">
                <small class="text-muted"><strong>Progress:</strong>
                  ${book.progress}% - <em>${pText(book.progress)}</em>
                </small>
              </div>
            </div>
            <div class="progress mt-2" style="height:8px;">
              <div class="progress-bar" style="width:${book.progress}%; background:${pColor(book.progress)}"></div>
            </div>
          </div>`;
        sortedBooksList.appendChild(item);
      });

      if (bookSortError) {
        const by = sortBy === "rating" ? "Rating" : "Reading Progress";
        const ord = order === "asc" ? "Lowest first" : "Highest first";
        bookSortError.textContent = `Sorted by ${by} (${ord})`;
      }
    }

    function sortBooks(sortBy, order) {
      const list = [...booksData].sort((a, b) => {
        const diff = sortBy === "rating" ? a.rating - b.rating : a.progress - b.progress;
        if (diff !== 0) return order === "asc" ? diff : -diff;
        return a._i - b._i;
      });
      renderSorted(list, sortBy, order);
    }

    renderOriginal();
    sortBooks("rating", "desc");

    sortRatingAsc  && sortRatingAsc.addEventListener("click", () => sortBooks("rating", "asc"));
    sortRatingDesc && sortRatingDesc.addEventListener("click", () => sortBooks("rating", "desc"));
    sortProgressAsc&& sortProgressAsc.addEventListener("click", () => sortBooks("progress", "asc"));
    sortProgressDesc&& sortProgressDesc.addEventListener("click", () => sortBooks("progress", "desc"));
  }


  const moodSelect = document.getElementById("moodSelect");
  const moodMessage = document.getElementById("moodMessage");
  if (moodSelect && moodMessage) {
    moodSelect.addEventListener("change", function () {
      const mood = this.value;
      let suggestion;

      switch (mood) {
        case "adventure":
          suggestion = "You're in the mood for something epic — try an adventure or fantasy book!";
          break;
        case "romantic":
          suggestion = "Feeling soft? Try a romance novel.";
          break;
        case "curious":
          suggestion = "Curious? Mystery or sci-fi might work.";
          break;
        case "chill":
          suggestion = "Wanna relax? Light fiction or poetry.";
          break;
        default:
          suggestion = "Choose your mood to get a recommendation.";
      }

      moodMessage.textContent = suggestion;
    });
  }


  document.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("mouseover", () => card.classList.add("hovered"));
    card.addEventListener("mouseout", () => card.classList.remove("hovered"));
  });
  
  
  const searchForm = document.querySelector('form[role="search"]');
  const searchInput = searchForm ? searchForm.querySelector('input[type="search"]') : null;

  if (searchForm && searchInput) {
    const booksIndex = [
      { title: "The Hobbit", page: "genres.html" },
      { title: "Sherlock Holmes", page: "genres.html" },
      { title: "Little Women", page: "genres.html" },
      { title: "Notebook", page: "genres.html" },
      { title: "The Martian", page: "genres.html" },
      { title: "A Short History of Nearly Everything", page: "genres.html" },
      { title: "Three Comrades", page: "genres.html" },
      { title: "IT", page: "genres.html" },

      { title: "The Little Women", page: "top.html" },
      { title: "The Silent Forest", page: "top.html" },
      { title: "Sherlock Holmes (Top Rated)", page: "top.html" },
      { title: "The Book Thief", page: "top.html" },
      { title: "Dreamcatcher", page: "top.html" }
    ];

    const resultsBox = document.createElement("div");
    resultsBox.className = "global-search-results";
    const wrapper = searchForm.parentNode;
    if (wrapper && wrapper.style) {
      wrapper.style.position = "relative";
    }
    wrapper.appendChild(resultsBox);

    function showResults(list) {
      resultsBox.innerHTML = "";
      if (!list.length) {
        const div = document.createElement("div");
        div.className = "no-results";
        div.textContent = "No books found";
        resultsBox.appendChild(div);
        resultsBox.style.display = "block";
        return;
      }

      list.slice(0, 6).forEach((book) => {
        const link = document.createElement("a");
        link.href = book.page;
        link.textContent = book.title;
        resultsBox.appendChild(link);
      });

      resultsBox.style.display = "block";
    }

    function searchBooks(query) {
      const q = query.trim().toLowerCase();
      if (!q) {
        resultsBox.style.display = "none";
        return [];
      }
      const matches = booksIndex.filter((b) =>
        b.title.toLowerCase().includes(q)
      );
      showResults(matches);
      return matches;
    }

    searchInput.addEventListener("input", (e) => {
      searchBooks(e.target.value);
    });

    searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const matches = searchBooks(searchInput.value);
      if (matches.length > 0) {
        window.location.href = matches[0].page;
      }
    });

    document.addEventListener("click", (e) => {
      if (!resultsBox.contains(e.target) && !searchForm.contains(e.target)) {
        resultsBox.style.display = "none";
      }
    });
  }


  const bookSelect = document.getElementById("bookSelect");
  const taskInput = document.getElementById("taskInput");
  const addTaskBtn = document.getElementById("addTaskBtn");
  const taskList = document.getElementById("taskList");
  const taskError = document.getElementById("taskError");

  if (bookSelect && taskInput && addTaskBtn && taskList) {
    const todoBooks = [
      "The Hobbit",
      "Sherlock Holmes",
      "Little Women",
      "The Little Women",
      "The Book Thief",
      "Dreamcatcher",
      "The Silent Forest",
      "Notebook",
      "The Martian",
      "Three Comrades",
      "IT"
    ];

    // заполняем селект
    todoBooks.forEach(title => {
      const opt = document.createElement("option");
      opt.value = title;
      opt.textContent = title;
      bookSelect.appendChild(opt);
    });

    function showError(message) {
      if (!taskError) return;
      taskError.textContent = message;
      taskError.style.display = "block";
      setTimeout(() => {
        taskError.style.display = "none";
      }, 2500);
    }

    function createTask(text) {
      const li = document.createElement("li");
      li.className = "list-group-item d-flex justify-content-between align-items-center";

      li.innerHTML = `
        <span class="todo-text">${text}</span>
        <div>
          <button class="btn btn-success btn-sm me-2 todo-complete">✔</button>
          <button class="btn btn-danger btn-sm todo-delete">✖</button>
        </div>
      `;

      const textEl = li.querySelector(".todo-text");
      const completeBtn = li.querySelector(".todo-complete");
      const deleteBtn = li.querySelector(".todo-delete");

      completeBtn.addEventListener("click", () => {
        textEl.classList.toggle("text-decoration-line-through");
        textEl.classList.toggle("text-muted");
        updateTaskCounter();
      });

      deleteBtn.addEventListener("click", () => {
        li.remove();
        updateTaskCounter();
      });

      taskList.appendChild(li);
      updateTaskCounter();
    }

    function handleAddTask() {
      const fromSelect = bookSelect.value.trim();
      const fromInput = taskInput.value.trim();
      const text = fromInput || fromSelect;

      if (!text) {
        showError("Please select a book or type a task first.");
        return;
      }

      createTask(text);

      if (fromInput) taskInput.value = "";
      if (fromSelect) bookSelect.value = "";
    }

    addTaskBtn.addEventListener("click", handleAddTask);

    taskInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        handleAddTask();
      }
    });
    updateTaskCounter();
  }
});