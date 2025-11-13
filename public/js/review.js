document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("reviewForm");
    const errorMsg = document.getElementById("errorMsg");
    const successMsg = document.getElementById("successMsg");

    // Создаём контейнер для отзывов, если его нет
    let reviewsContainer = document.getElementById("reviewsContainer");
    if (!reviewsContainer) {
        reviewsContainer = document.createElement("div");
        reviewsContainer.id = "reviewsContainer";
        reviewsContainer.classList.add("mt-4");
        form.parentNode.appendChild(reviewsContainer);
    }

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const submittedReviews = [];  // Массив для уникальных отзывов

        form.addEventListener("submit", (e) => {
            e.preventDefault();

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const bookTitle = document.getElementById("bookTitle").value.trim();
            const review = document.getElementById("review").value.trim();
            const rating = document.getElementById("rating").value;

            // Проверка уникальности
            const reviewKey = `${name}_${bookTitle}`;
            if (submittedReviews.includes(reviewKey)) {
                errorMsg.textContent = "You have already submitted a review for this book!";
                return;
            }

            // Добавление отзыва
            submittedReviews.push(reviewKey);

            const reviewCard = document.createElement("div");
            reviewCard.classList.add("card", "p-3", "mb-3", "shadow-sm");

            reviewCard.innerHTML = `
    <h5 class="mb-1">${bookTitle}</h5>
    <p class="mb-1"><strong>${name}</strong> — ${rating}★</p>
    <p class="mb-0">${review}</p>
  `;
            reviewsContainer.prepend(reviewCard);

            successMsg.textContent = "Thank you! Your review has been submitted successfully.";
            form.reset();

            setTimeout(() => {
                successMsg.textContent = "";
            }, 4000);
        });


        // Получаем значения из формы
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const bookTitle = document.getElementById("bookTitle").value.trim();
        const review = document.getElementById("review").value.trim();
        const rating = document.getElementById("rating").value;

        // Очищаем предыдущие сообщения
        errorMsg.textContent = "";
        successMsg.textContent = "";

        // Проверка заполнения
        if (!name || !email || !bookTitle || !review || !rating) {
            errorMsg.textContent = "Please fill in all fields before submitting.";
            return;
        }

        // Проверка email
        if (!email.includes("@") || !email.includes(".")) {
            errorMsg.textContent = "Please enter a valid email address.";
            return;
        }

        // Проверка длины отзыва
        if (review.length < 10) {
            errorMsg.textContent = "Your review must be at least 10 characters long.";
            return;
        }

        // Создаём новый отзыв
        const reviewCard = document.createElement("div");
        reviewCard.classList.add("card", "p-3", "mb-3", "shadow-sm");

        reviewCard.innerHTML = `
      <h5 class="mb-1">${bookTitle}</h5>
      <p class="mb-1"><strong>${name}</strong> — ${rating}★</p>
      <p class="mb-0">${review}</p>
    `;

        // Добавляем отзыв на страницу
        reviewsContainer.prepend(reviewCard);

        // Сообщение об успехе
        successMsg.textContent = "Thank you! Your review has been submitted successfully.";

        // Очищаем форму
        form.reset();

        // Скрываем сообщение через 4 секунды
        setTimeout(() => {
            successMsg.textContent = "";
        }, 4000);
    });
});



