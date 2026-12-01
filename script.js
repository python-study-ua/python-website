document.addEventListener("DOMContentLoaded", function () {

    const lessons = document.querySelectorAll(".lesson");
    const links = document.querySelectorAll(".theory-sidebar a");
    const sidebar = document.querySelector(".theory-sidebar");

    if (!sidebar || !lessons.length) return;

    // Збереження прогресу навчання

    let completed = [];

    try {
        completed = JSON.parse(
            localStorage.getItem("pythonProgress") || "[]"
        );
    } catch (error) {
        completed = [];
    }

    // Створення індикатора прогресу

    const progress = document.createElement("div");

    progress.className = "learning-progress";

    progress.innerHTML = `
        <h3>Твій прогрес</h3>
        <div class="progress-track">
            <div class="progress-fill"></div>
        </div>
        <p class="progress-text"></p>
    `;

    sidebar.appendChild(progress);

    function updateProgress() {

        const percent = Math.round(
            completed.length / lessons.length * 100
        );

        progress.querySelector(".progress-fill")
            .style.width = percent + "%";

        progress.querySelector(".progress-text")
            .textContent = completed.length + " з " +
            lessons.length + " тем — " + percent + "%";
    }

    // Позначення пройдених тем

    lessons.forEach(function (lesson) {

        const button = document.createElement("button");

        button.className = "complete-button";
        button.textContent = completed.includes(lesson.id)
            ? "✓ Тему пройдено"
            : "Позначити як пройдену";

        button.addEventListener("click", function () {

            if (!completed.includes(lesson.id)) {

                completed.push(lesson.id);

                try {
                    localStorage.setItem(
                        "pythonProgress",
                        JSON.stringify(completed)
                    );
                } catch (error) {
                    console.warn("Прогрес не збережено");
                }

                button.textContent = "✓ Тему пройдено";

                updateProgress();
            }
        });

        lesson.appendChild(button);
    });

    // Плавний перехід між темами

    links.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const target = document.querySelector(
                link.getAttribute("href")
            );

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });

    // Підсвічування активної теми

    function highlightLesson() {

        let current = lessons[0].id;

        lessons.forEach(function (lesson) {

            if (lesson.getBoundingClientRect().top <= 150) {
                current = lesson.id;
            }
        });

        links.forEach(function (link) {

            link.classList.toggle(
                "active",
                link.getAttribute("href") === "#" + current
            );
        });
    }

    window.addEventListener("scroll", highlightLesson);

    // Копіювання програмного коду

    document.querySelectorAll(".lesson > pre")
        .forEach(function (block) {

            const button = document.createElement("button");

            button.className = "copy-button";
            button.textContent = "Копіювати код";

            block.before(button);

            button.addEventListener("click", async function () {

                try {
                    await navigator.clipboard.writeText(
                        block.textContent
                    );

                    button.textContent = "✓ Скопійовано";

                } catch (error) {

                    button.textContent = "Скопіюй код вручну";
                }

                setTimeout(function () {
                    button.textContent = "Копіювати код";
                }, 2000);
            });
        });

    updateProgress();
    highlightLesson();

});

// Інтерактивні практичні завдання

document.addEventListener("DOMContentLoaded", function () {

    const tasks = document.querySelectorAll(".task-card");
    const filters = document.querySelectorAll(".filter-button");

    if (tasks.length === 0) return;

    const storageKey = "pythonPracticeProgress";
    let completed = [];

    try {
        completed = JSON.parse(
            localStorage.getItem(storageKey) || "[]"
        );
    } catch (error) {
        completed = [];
    }

    // Оновлення прогресу

    function updatePracticeProgress() {
        const progress = document.querySelector(".practice-progress");

        if (progress) {
            progress.innerHTML =
                "Виконано завдань: <strong>" +
                completed.length + " з " +
                tasks.length + "</strong>";
        }

        try {
            localStorage.setItem(
                storageKey,
                JSON.stringify(completed)
            );
        } catch (error) {
            console.log("Прогрес не збережено");
        }
    }

    // Фільтрація за складністю

    filters.forEach(function (button) {

        button.addEventListener("click", function () {

            filters.forEach(function (item) {
                item.classList.remove("active");
            });

            button.classList.add("active");

            const level = button.dataset.level;

            tasks.forEach(function (task) {
                task.hidden =
                    level !== "all" &&
                    task.dataset.level !== level;
            });

        });

    });

    // Перевірка відповідей

    tasks.forEach(function (task, index) {

        const input = task.querySelector(".task-answer");
        const button = task.querySelector(".check-answer");
        const feedback = task.querySelector(".task-feedback");

        if (!input || !button || !feedback) return;

        if (completed.includes(index)) {
            task.classList.add("completed");
            feedback.textContent = "✓ Завдання виконано";
            feedback.classList.add("correct");
        }

        function normalize(value) {
            return value.trim().replace(/\s+/g, " ");
        }

        function checkAnswer() {

            const answer = normalize(input.value);
            const correct = normalize(task.dataset.answer || "");

            feedback.classList.remove("correct", "incorrect");

            if (answer === "") {

                feedback.textContent = "Спочатку введи відповідь!";
                feedback.classList.add("incorrect");

            } else if (answer === correct) {

                feedback.textContent = "✓ Правильно! Молодець!";
                feedback.classList.add("correct");
                task.classList.add("completed");

                if (!completed.includes(index)) {
                    completed.push(index);
                }

                updatePracticeProgress();

            } else {

                feedback.textContent = "✗ Неправильно. Спробуй ще раз!";
                feedback.classList.add("incorrect");

            }
        }

        button.addEventListener("click", checkAnswer);

        input.addEventListener("keydown", function (event) {
            if (event.key === "Enter") {
                event.preventDefault();
                checkAnswer();
            }
        });

    });

    updatePracticeProgress();

});
/* ІНТЕРАКТИВНЕ ТЕСТУВАННЯ */

document.addEventListener("DOMContentLoaded", function () {

    const quizCard = document.getElementById("quiz-card");

    if (!quizCard) return;

    const questions = [
        {
            question: "Хто створив мову програмування Python?",
            options: [
                "Білл Гейтс",
                "Гвідо ван Россум",
                "Джеймс Гослінг",
                "Стів Джобс"
            ],
            correct: 1,
            explanation: "Python створив Гвідо ван Россум."
        },
        {
            question: "У якому році з'явилася перша публічна версія Python?",
            options: ["1985", "1995", "1991", "2000"],
            correct: 2,
            explanation: "Перша публічна версія Python з'явилася у 1991 році."
        },
        {
            question: "Яка функція виводить інформацію на екран?",
            options: ["input()", "print()", "int()", "len()"],
            correct: 1,
            explanation: "Функція print() виводить інформацію на екран."
        },
        {
            question: "Який тип даних використовується для цілих чисел?",
            options: ["str", "float", "bool", "int"],
            correct: 3,
            explanation: "Тип int використовується для цілих чисел."
        },
        {
            question: "Що виведе цей програмний код?",
            code: "a = 10\nb = 5\nprint(a + b)",
            options: ["105", "5", "15", "50"],
            correct: 2,
            explanation: "Оператор + додає числа: 10 + 5 = 15."
        },
        {
            question: "Який символ використовується для однорядкового коментаря?",
            options: ["//", "#", "/*", "--"],
            correct: 1,
            explanation: "Однорядковий коментар у Python починається із символу #."
        },
        {
            question: "Яка функція дозволяє вводити дані з клавіатури?",
            options: ["print()", "type()", "input()", "range()"],
            correct: 2,
            explanation: "Функція input() отримує дані від користувача."
        },
        {
            question: "Який оператор використовується для перевірки рівності?",
            options: ["=", "==", "!=", ">="],
            correct: 1,
            explanation: "Оператор == порівнює два значення."
        },
        {
            question: "Що буде результатом виконання програми?",
            code: 'x = 7\nif x > 5:\n    print("Так")\nelse:\n    print("Ні")',
            options: ["Ні", "7", "Помилка", "Так"],
            correct: 3,
            explanation: "Число 7 більше за 5, тому виконується перша умова."
        },
        {
            question: "Який цикл використовується для перебору елементів?",
            options: ["if", "def", "for", "import"],
            correct: 2,
            explanation: "Цикл for використовується для перебору елементів."
        },
        {
            question: "Що виведе цей код?",
            code: "for i in range(3):\n    print(i)",
            options: ["1, 2, 3", "0, 1, 2", "0, 1, 2, 3", "3"],
            correct: 1,
            explanation: "range(3) створює послідовність чисел від 0 до 2."
        },
        {
            question: "Як правильно створити список у Python?",
            options: [
                "numbers = (1, 2, 3)",
                "numbers = {1, 2, 3}",
                "numbers = [1, 2, 3]",
                'numbers = "1, 2, 3"'
            ],
            correct: 2,
            explanation: "Для створення списку використовуються квадратні дужки."
        },
        {
            question: "Яке ключове слово використовується для створення функції?",
            options: ["function", "def", "func", "return"],
            correct: 1,
            explanation: "Функція у Python оголошується за допомогою слова def."
        },
        {
            question: "Що поверне ця функція?",
            code: "def add(a, b):\n    return a + b\n\nprint(add(4, 6))",
            options: ["46", "24", "2", "10"],
            correct: 3,
            explanation: "Функція повертає суму аргументів: 4 + 6 = 10."
        },
        {
            question: "Як підключити модуль math?",
            options: [
                "include math",
                "connect math",
                "import math",
                "module math"
            ],
            correct: 2,
            explanation: "Для підключення модулів використовується import."
        }
    ];

    const questionElement = document.getElementById("quiz-question");
    const codeElement = document.getElementById("quiz-code");
    const optionsElement = document.getElementById("quiz-options");
    const feedback = document.getElementById("quiz-feedback");
    const checkButton = document.getElementById("quiz-check");
    const nextButton = document.getElementById("quiz-next");
    const counter = document.getElementById("quiz-counter");
    const progress = document.getElementById("quiz-progress-fill");
    const result = document.getElementById("quiz-result");
    const scoreElement = document.getElementById("quiz-score");
    const message = document.getElementById("quiz-message");
    const restartButton = document.getElementById("quiz-restart");

    let currentQuestion = 0;
    let selectedAnswer = null;
    let score = 0;
    let answered = false;

    function showQuestion() {

        const item = questions[currentQuestion];

        selectedAnswer = null;
        answered = false;

        questionElement.textContent = item.question;

        counter.textContent =
            `Запитання ${currentQuestion + 1} з ${questions.length}`;

        progress.style.width =
            `${(currentQuestion / questions.length) * 100}%`;

        if (item.code) {
            codeElement.textContent = item.code;
            codeElement.hidden = false;
        } else {
            codeElement.hidden = true;
        }

        optionsElement.innerHTML = "";
        feedback.textContent = "";
        feedback.className = "";

        checkButton.disabled = true;
        checkButton.hidden = false;
        nextButton.hidden = true;

        item.options.forEach(function (option, index) {

            const button = document.createElement("button");

            button.className = "quiz-option";
            button.textContent =
                `${["А", "Б", "В", "Г"][index]}. ${option}`;

            button.setAttribute("aria-pressed", "false");

            button.addEventListener("click", function () {

                if (answered) return;

                document.querySelectorAll(".quiz-option")
                    .forEach(function (element) {
                        element.classList.remove("selected");
                        element.setAttribute("aria-pressed", "false");
                    });

                button.classList.add("selected");
                button.setAttribute("aria-pressed", "true");

                selectedAnswer = index;
                checkButton.disabled = false;

            });

            optionsElement.appendChild(button);

        });

    }

    checkButton.addEventListener("click", function () {

        if (selectedAnswer === null || answered) return;

        answered = true;

        const item = questions[currentQuestion];
        const buttons = document.querySelectorAll(".quiz-option");

        buttons.forEach(function (button) {
            button.disabled = true;
        });

        buttons[item.correct].classList.add("correct");

        if (selectedAnswer === item.correct) {

            score++;

            feedback.textContent =
                "✓ Правильно! " + item.explanation;

            feedback.className = "correct";

        } else {

            buttons[selectedAnswer].classList.add("incorrect");

            feedback.textContent =
                "✗ Неправильно. " + item.explanation;

            feedback.className = "incorrect";

        }

        progress.style.width =
            `${((currentQuestion + 1) / questions.length) * 100}%`;

        checkButton.hidden = true;
        nextButton.hidden = false;

        nextButton.textContent =
            currentQuestion === questions.length - 1
                ? "Переглянути результат →"
                : "Наступне запитання →";

    });

    nextButton.addEventListener("click", function () {

        currentQuestion++;

        if (currentQuestion < questions.length) {
            showQuestion();
        } else {
            showResult();
        }

    });

    function showResult() {

        quizCard.hidden = true;
        result.hidden = false;

        const percent = Math.round(
            score / questions.length * 100
        );

        scoreElement.textContent =
            `${score} / ${questions.length}`;

        counter.textContent = "Тестування завершено!";
        progress.style.width = "100%";

        if (percent >= 90) {

            message.textContent =
                `Твій результат — ${percent}%. Відмінно! Ти чудово засвоїв основи Python.`;

        } else if (percent >= 70) {

            message.textContent =
                `Твій результат — ${percent}%. Хороший результат! Продовжуй навчання.`;

        } else if (percent >= 50) {

            message.textContent =
                `Твій результат — ${percent}%. Варто повторити окремі теми.`;

        } else {

            message.textContent =
                `Твій результат — ${percent}%. Повтори теорію та спробуй ще раз!`;

        }

    }

    restartButton.addEventListener("click", function () {

        currentQuestion = 0;
        selectedAnswer = null;
        score = 0;
        answered = false;

        result.hidden = true;
        quizCard.hidden = false;

        showQuestion();

    });

    showQuestion();

});

// Форма зворотного зв'язку

document.addEventListener("DOMContentLoaded", function () {

    const contactForm = document.getElementById("contact-form");
    const feedback = document.getElementById("contact-feedback");

    if (contactForm && feedback) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.getElementById("contact-name").value.trim();
            const email = document.getElementById("contact-email").value.trim();
            const topic = document.getElementById("contact-topic").value;
            const message = document.getElementById("contact-message").value.trim();

            if (!name || !email || !topic || !message) {

                feedback.textContent = "Будь ласка, заповни всі поля.";
                feedback.className = "error";
                return;

            }

            if (message.length < 10) {

                feedback.textContent = "Повідомлення має містити щонайменше 10 символів.";
                feedback.className = "error";
                return;

            }

            feedback.textContent =
                "✓ Дякуємо, " + name +
                "! Форму успішно перевірено. Демонстраційний режим: повідомлення не надіслано.";

            feedback.className = "success";

            contactForm.reset();

        });

    }

});
