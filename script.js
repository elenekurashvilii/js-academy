import { academyName, greet, addNumbers } from "./modules.js";
import academyMessage from "./modules.js";

// LECTURE 1: variables, data types, operators, conditions, loops and functions.
const nameInput = document.querySelector("#nameInput");
const greetButton = document.querySelector("#greetButton");
const greetResult = document.querySelector("#greetResult");

const sayHello = (name) => {
  if (name.trim() === "") {
    return "გთხოვ, შეიყვანე სახელი.";
  }
  return greet(name);
};

greetButton.addEventListener("click", function () {
  greetResult.textContent = sayHello(nameInput.value);
});

// Demonstration of switch and loops.
function getDayMessage(dayNumber) {
  switch (dayNumber) {
    case 1: return "ორშაბათი";
    case 2: return "სამშაბათი";
    case 3: return "ოთხშაბათი";
    default: return "სხვა დღე";
  }
}

const dayMessage = getDayMessage(2);
let loopTotal = 0;

for (let i = 1; i <= 3; i++) {
  loopTotal += i;
}

console.log("Switch:", dayMessage, "Loop total:", loopTotal);
console.log("Function hoisting example:", hoistedMessage());

function hoistedMessage() {
  return "Function declaration can be called before its definition.";
}

// LECTURE 2: arrays and array methods.
const originalStudents = ["Nino", "Giorgi", "Ana", "Dato"];
let students = [...originalStudents];

const studentInput = document.querySelector("#studentInput");
const studentList = document.querySelector("#studentList");
const arrayResult = document.querySelector("#arrayResult");

function showStudents(list = students) {
  studentList.innerHTML = "";

  list.forEach((student) => {
    const item = document.createElement("li");
    item.textContent = student;
    studentList.append(item);
  });
}

document.querySelector("#addStudent").addEventListener("click", () => {
  const name = studentInput.value.trim();

  if (!name) {
    arrayResult.textContent = "ჯერ შეიყვანე სახელი.";
    return;
  }

  students.push(name);
  studentInput.value = "";
  showStudents();
  arrayResult.textContent = `${name} დაემატა მასივში.`;
});

document.querySelector("#sortStudents").addEventListener("click", () => {
  students.sort((a, b) => a.localeCompare(b));
  showStudents();
  arrayResult.textContent = "მასივი დალაგდა ანბანის მიხედვით.";
});

document.querySelector("#filterStudents").addEventListener("click", () => {
  const filteredStudents = students.filter((student) => student.length >= 4);
  showStudents(filteredStudents);
  arrayResult.textContent = `filter() — ნაჩვენებია ${filteredStudents.length} სტუდენტი.`;
});

document.querySelector("#resetStudents").addEventListener("click", () => {
  students = [...originalStudents];
  showStudents();
  arrayResult.textContent = "საწყისი მასივი აღდგა.";
});

// Additional array methods used in code.
const sampleArray = ["JavaScript", "HTML", "CSS"];
sampleArray.unshift("Programming");
sampleArray.shift();
const removedItem = sampleArray.pop();
sampleArray.push(removedItem);

const selectedTopics = sampleArray.slice(0, 2);
const allTopics = sampleArray.concat(["DOM"]);
const hasJavaScript = allTopics.includes("JavaScript");
const upperTopics = allTopics.map((topic) => topic.toUpperCase());

const [firstTopic, secondTopic, ...otherTopics] = allTopics;
const copiedTopics = [...allTopics];
const spliceExample = [...copiedTopics];

spliceExample.splice(1, 1);

console.log({
  selectedTopics,
  upperTopics,
  hasJavaScript,
  firstTopic,
  secondTopic,
  otherTopics,
  spliceExample
});

showStudents();

// LECTURE 3: DOM navigation, attributes, classes and element creation.
const domCard = document.querySelector("#domCard");
const domTitle = document.querySelector("#domTitle");
const domText = document.querySelector("#domText");
const domResult = document.querySelector("#domResult");

document.querySelector("#changeDom").addEventListener("click", () => {
  domTitle.textContent = "DOM წარმატებით შეიცვალა!";
  domText.textContent = "JavaScript-მა შეცვალა ელემენტის ტექსტი.";
  domCard.setAttribute("data-changed", "true");

  domResult.textContent = `Parent: ${domCard.parentElement.className || "no class"} | Children: ${domCard.children.length}`;
});

document.querySelector("#toggleDom").addEventListener("click", () => {
  domCard.classList.toggle("highlight");

  domResult.textContent = `classList შეიცვალა. Body-ის ელემენტების რაოდენობა: ${document.body.children.length}`;
});

document.querySelector("#addDom").addEventListener("click", () => {
  const newElement = document.createElement("span");
  newElement.textContent = "ახალი DOM ელემენტი";

  document.querySelector("#domExtra").append(newElement);

  domResult.textContent = `დაემატა ახალი ელემენტი. სულ: ${document.querySelectorAll("#domExtra span").length}`;
});

// LECTURE 4: browser events, forms, bubbling, input and submit.
const signupForm = document.querySelector("#signupForm");
const emailInput = document.querySelector("#emailInput");
const inputCounter = document.querySelector("#inputCounter");

let typedCharacters = 0;

emailInput.addEventListener("input", () => {
  typedCharacters++;
  inputCounter.textContent = typedCharacters;
});

emailInput.addEventListener("focus", () => {
  emailInput.classList.add("focused");
});

emailInput.addEventListener("blur", () => {
  emailInput.classList.remove("focused");
});

signupForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const email = emailInput.value.trim();
  const course = document.querySelector("#courseSelect").value;

  document.querySelector("#formResult").textContent =
    `ფორმა გაიგზავნა: ${email} — კურსი: ${course}`;
});

// Event bubbling example.
studentList.addEventListener("click", (event) => {
  if (event.target.tagName === "LI") {
    arrayResult.textContent = `აირჩიე სტუდენტი: ${event.target.textContent}`;
  }
});

// LECTURE 5: objects, this, constructor, getters/setters and OOP.
function Student(name, score) {
  this.name = name;
  this._score = score;
}

Student.prototype.introduce = function () {
  return `${this.name} — ქულა: ${this._score}`;
};

Object.defineProperty(Student.prototype, "score", {
  get() {
    return this._score;
  },
  set(value) {
    if (typeof value === "number" && value >= 0 && value <= 100) {
      this._score = value;
    }
  }
});

const oopName = document.querySelector("#oopName");
const oopScore = document.querySelector("#oopScore");

document.querySelector("#createStudent").addEventListener("click", () => {
  const name = oopName.value.trim();
  const score = Number(oopScore.value);

  if (!name || oopScore.value === "" || !isValidScore(score)) {
    document.querySelector("#oopResult").textContent =
      "შეიყვანე სახელი და ქულა 0-დან 100-მდე.";
    return;
  }

  const student = new Student(name, score);
  student.score = score;

  const studentCopy = Object.assign({}, student);

  document.querySelector("#oopResult").textContent =
    `${student.introduce()} | Copy: ${studentCopy.name}`;
});

class Person {
  constructor(name) {
    this.name = name;
  }

  describe() {
    return `${this.name} არის ადამიანი.`;
  }
}

class AcademyStudent extends Person {
  constructor(name, course) {
    super(name);
    this.course = course;
  }

  describe() {
    return `${this.name} სწავლობს ${this.course}-ს.`;
  }
}

const exampleStudent = new AcademyStudent("Nino", "JavaScript");
console.log(exampleStudent.describe());

// LECTURE 6: classes, private fields, static members, promises and fetch.
class Course {
  static academy = academyName;
  #studentsCount = 0;

  constructor(title) {
    this.title = title;
  }

  addStudent() {
    this.#studentsCount++;
    return this.#studentsCount;
  }

  get count() {
    return this.#studentsCount;
  }

  static getAcademyName() {
    return this.academy;
  }
}

const javascriptCourse = new Course("JavaScript");

console.log(
  javascriptCourse.addStudent(),
  Course.getAcademyName()
);

function waitForMessage() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Promise შესრულდა წარმატებით!"), 900);
  });
}

document.querySelector("#asyncButton").addEventListener("click", async () => {
  const result = document.querySelector("#asyncResult");
  result.textContent = "იტვირთება...";

  try {
    const message = await waitForMessage();
    result.textContent = message;
  } catch (error) {
    result.textContent = "შეცდომა: " + error.message;
  } finally {
    console.log("Async operation finished.");
  }
});

document.querySelector("#fetchButton").addEventListener("click", async () => {
  const result = document.querySelector("#fetchResult");
  result.textContent = "მონაცემები იტვირთება...";

  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/posts/1"
    );

    if (!response.ok) {
      throw new Error("სერვერის პასუხი არასწორია.");
    }

    const post = await response.json();
    result.textContent = `Post #${post.id}: ${post.title}`;
  } catch (error) {
    result.textContent = "Fetch ვერ შესრულდა. შეამოწმე ინტერნეტკავშირი.";
    console.error(error);
  }
});

// LECTURE 7: ES modules.
document.querySelector("#moduleGreet").addEventListener("click", () => {
  const result = document.querySelector("#moduleResult");

  result.textContent =
    `${greet("სტუდენტო")} ${academyMessage} ჯამი: ${addNumbers(2, 3)}.`;
});

console.log("Imported academy:", academyName);

// LECTURE 8: JavaScript type checks inspired by TypeScript concepts.
function isValidScore(value) {
  return (
    typeof value === "number" &&
    Number.isFinite(value) &&
    value >= 0 &&
    value <= 100
  );
}

function describeValue(value) {
  if (typeof value === "string") {
    return `ტექსტია (${value.length} სიმბოლო)`;
  }

  if (typeof value === "number") {
    return `რიცხვია (${value})`;
  }

  if (typeof value === "boolean") {
    return `ლოგიკური მნიშვნელობაა (${value})`;
  }

  if (Array.isArray(value)) {
    return `მასივია (${value.length} ელემენტი)`;
  }

  if (value !== null && typeof value === "object") {
    return "ობიექტია";
  }

  return typeof value;
}

// Generic-style reusable function.
function getFirstItem(items) {
  if (!Array.isArray(items)) return null;
  return items.length > 0 ? items[0] : undefined;
}

const typeInput = document.querySelector("#typeInput");

document.querySelector("#checkType").addEventListener("click", () => {
  const value = typeInput.value.trim();
  let parsedValue = value;

  if (value !== "" && !Number.isNaN(Number(value))) {
    parsedValue = Number(value);
  }

  document.querySelector("#typeResult").textContent =
    `${describeValue(parsedValue)} | პირველი ელემენტი: ${getFirstItem([parsedValue]) ?? "არ არის"}`;
});

// Extra practice questions inside each lecture.
document.querySelectorAll(".exercise-question").forEach((exercise) => {
  const buttons = exercise.querySelectorAll(".exercise-options button");
  const feedback = exercise.querySelector(".exercise-feedback");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      if (exercise.dataset.answered === "true") return;

      exercise.dataset.answered = "true";

      const correctAnswer = exercise.dataset.correct;
      const isCorrect = button.dataset.answer === correctAnswer;

      buttons.forEach((option) => {
        option.disabled = true;

        if (option.dataset.answer === correctAnswer) {
          option.classList.add("correct");
        }
      });

      if (isCorrect) {
        feedback.textContent = "სწორია! " + exercise.dataset.feedback;
      } else {
        button.classList.add("wrong");

        feedback.textContent =
          "კიდევ სცადე შემდეგ სავარჯიშოში. სწორი პასუხი მწვანედ არის მონიშნული. " +
          exercise.dataset.feedback;
      }
    });
  });
});

// Lesson navigation and completion progress.
const lessonButtons = document.querySelectorAll(".lesson-link");
const lessonPanels = document.querySelectorAll(".lesson-panel");

lessonButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const lessonNumber = button.dataset.lesson;

    lessonButtons.forEach((item) => item.classList.remove("active"));
    lessonPanels.forEach((panel) => panel.classList.remove("active"));

    button.classList.add("active");

    document
      .querySelector(`[data-panel="${lessonNumber}"]`)
      .classList.add("active");
  });
});

const completedLessons = new Set();

document.querySelectorAll(".complete-button").forEach((button) => {
  button.addEventListener("click", () => {
    const lessonNumber = button.dataset.complete;

    if (completedLessons.has(lessonNumber)) {
      completedLessons.delete(lessonNumber);
      button.classList.remove("completed");
      button.textContent = "მოვნიშნოთ დასრულებულად ✓";

      document.querySelector(`#completeLabel${lessonNumber}`).textContent =
        "NOT COMPLETED";

      document
        .querySelector(`#completeLabel${lessonNumber}`)
        .classList.remove("done");
    } else {
      completedLessons.add(lessonNumber);
      button.classList.add("completed");
      button.textContent = "დასრულებულია ✓";

      document.querySelector(`#completeLabel${lessonNumber}`).textContent =
        "COMPLETED";

      document
        .querySelector(`#completeLabel${lessonNumber}`)
        .classList.add("done");
    }

    updateProgress();
  });
});

function updateProgress() {
  const count = completedLessons.size;

  document.querySelector("#progressText").textContent =
    `${count} / 8 დასრულებული`;

  document.querySelector("#progressBar").style.width =
    `${(count / 8) * 100}%`;
}

// Quiz with 10 questions.
const questions = [
  {
    question:
      "რომელი keyword გამოიყენება ისეთი ცვლადისთვის, რომლის მნიშვნელობაც შეიძლება შეიცვალოს?",
    answers: ["const", "let", "function", "return"],
    correct: "let"
  },
  {
    question: "რომელი მეთოდი ამატებს ელემენტს მასივის ბოლოში?",
    answers: ["pop()", "shift()", "push()", "slice()"],
    correct: "push()"
  },
  {
    question:
      "რომელი მეთოდი ქმნის ახალ მასივს თითოეული ელემენტის გარდაქმნით?",
    answers: ["map()", "filter()", "includes()", "pop()"],
    correct: "map()"
  },
  {
    question: "რომელი მეთოდი პოულობს HTML ელემენტს CSS სელექტორით?",
    answers: ["append()", "querySelector()", "createElement()", "remove()"],
    correct: "querySelector()"
  },
  {
    question: "რომელი მოვლენა გამოიყენება ფორმის გაგზავნისას?",
    answers: ["mouseover", "keydown", "submit", "scroll"],
    correct: "submit"
  },
  {
    question: "რას აკეთებს preventDefault()?",
    answers: [
      "აჩერებს ნაგულისხმევ მოქმედებას",
      "შლის HTML ელემენტს",
      "ამატებს ახალ event-ს",
      "ცვლის CSS ფერს"
    ],
    correct: "აჩერებს ნაგულისხმევ მოქმედებას"
  },
  {
    question: "რომელი keyword ქმნის ახალ ობიექტს constructor function-იდან?",
    answers: ["this", "new", "static", "super"],
    correct: "new"
  },
  {
    question: "რომელი keyword გამოიყენება class-ებს შორის მემკვიდრეობისთვის?",
    answers: ["import", "extends", "return", "await"],
    correct: "extends"
  },
  {
    question:
      "რომელი keyword შემოაქვს სხვა მოდულიდან export-ით გაზიარებული ფუნქცია?",
    answers: ["export", "import", "class", "try"],
    correct: "import"
  },
  {
    question: "რომელი მეთოდი ამოწმებს, არის თუ არა მნიშვნელობა მასივი?",
    answers: ["typeof()", "isArray.value()", "Array.isArray()", "value.array()"],
    correct: "Array.isArray()"
  }
];

let questionIndex = 0;
let quizScore = 0;
let answered = false;

function showQuestion() {
  const question = questions[questionIndex];

  document.querySelector("#quizNumber").textContent =
    `QUESTION ${questionIndex + 1} / ${questions.length}`;

  document.querySelector("#quizQuestion").textContent = question.question;
  document.querySelector("#quizScore").textContent = `ქულა: ${quizScore}`;
  document.querySelector("#quizFeedback").textContent = "აირჩიე სწორი პასუხი.";
  document.querySelector("#nextQuestion").disabled = true;
  document.querySelector("#nextQuestion").textContent = "შემდეგი კითხვა →";

  answered = false;

  const answersContainer = document.querySelector("#quizAnswers");
  answersContainer.innerHTML = "";

  question.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer;

    button.addEventListener("click", () => {
      checkAnswer(answer, button);
    });

    answersContainer.append(button);
  });
}

function checkAnswer(answer, button) {
  if (answered) return;

  answered = true;

  const correctAnswer = questions[questionIndex].correct;
  const answerButtons = document.querySelectorAll("#quizAnswers button");

  answerButtons.forEach((answerButton) => {
    answerButton.disabled = true;

    if (answerButton.textContent === correctAnswer) {
      answerButton.classList.add("correct");
    }
  });

  if (answer === correctAnswer) {
    quizScore++;
    document.querySelector("#quizFeedback").textContent = "სწორია! ყოჩაღ.";
  } else {
    button.classList.add("wrong");

    document.querySelector("#quizFeedback").textContent =
      `არასწორია. სწორი პასუხია: ${correctAnswer}`;
  }

  document.querySelector("#quizScore").textContent = `ქულა: ${quizScore}`;
  document.querySelector("#nextQuestion").disabled = false;

  if (questionIndex === questions.length - 1) {
    document.querySelector("#nextQuestion").textContent = "შედეგის ნახვა";
  }
}

document.querySelector("#nextQuestion").addEventListener("click", () => {
  questionIndex++;

  if (questionIndex >= questions.length) {
    document.querySelector("#quizQuestion").textContent =
      `ტესტი დასრულდა! შენი შედეგია ${quizScore} / ${questions.length}.`;

    document.querySelector("#quizNumber").textContent = "COMPLETED";
    document.querySelector("#quizAnswers").innerHTML = "";

    document.querySelector("#quizFeedback").textContent =
      quizScore >= 7
        ? "ძალიან კარგი შედეგია! გააგრძელე სწავლა."
        : "კარგი დასაწყისია. გადახედე ლექციებს და სცადე თავიდან.";

    const nextButton = document.querySelector("#nextQuestion");

    nextButton.disabled = false;
    nextButton.textContent = "თავიდან დაწყება";

    nextButton.onclick = () => {
      questionIndex = 0;
      quizScore = 0;
      showQuestion();
      nextButton.onclick = null;
    };

    return;
  }

  showQuestion();
});

// DOMContentLoaded / load examples.
document.addEventListener("DOMContentLoaded", () => {
  console.log("DOM is ready.");
});

window.addEventListener("load", () => {
  console.log("All page resources are loaded.");
});

showQuestion();