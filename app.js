/* ============================================
   COMPLETE JAVASCRIPT COURSE - APPLICATION
   Navigation, code execution, syntax
   highlighting, progress, quizzes, projects
   ============================================ */

(function () {
  "use strict";

  // ---- DOM References ----
  const sidebar = document.getElementById("sidebar");
  const sidebarNav = document.getElementById("sidebarNav");
  const overlay = document.getElementById("overlay");
  const menuToggle = document.getElementById("menuToggle");
  const closeSidebar = document.getElementById("closeSidebar");
  const themeToggle = document.getElementById("themeToggle");
  const globalProgress = document.getElementById("globalProgress");
  const globalProgressText = document.getElementById("globalProgressText");

  const heroSection = document.getElementById("heroSection");
  const lessonView = document.getElementById("lessonView");
  const quizView = document.getElementById("quizView");
  const projectView = document.getElementById("projectView");

  const lessonTitle = document.getElementById("lessonTitle");
  const lessonBody = document.getElementById("lessonBody");
  const lessonLevelBadge = document.getElementById("lessonLevelBadge");
  const lessonNumber = document.getElementById("lessonNumber");
  const markCompleteBtn = document.getElementById("markCompleteBtn");
  const prevLesson = document.getElementById("prevLesson");
  const nextLesson = document.getElementById("nextLesson");

  const quizTitle = document.getElementById("quizTitle");
  const quizBody = document.getElementById("quizBody");
  const quizResults = document.getElementById("quizResults");

  const projectTitle = document.getElementById("projectTitle");
  const projectBody = document.getElementById("projectBody");

  // ---- State ----
  let completedLessons = JSON.parse(localStorage.getItem("jscomp") || "[]");
  let currentLessonId = null;
  let flatLessons = [];

  // Build flat lesson list for navigation
  COURSE_DATA.levels.forEach(function (level) {
    level.lessons.forEach(function (lesson) {
      flatLessons.push({
        id: lesson.id,
        title: lesson.title,
        level: level.id,
        levelTitle: level.title,
        content: lesson.content,
      });
    });
  });

  // ---- Theme ----
  const savedTheme = localStorage.getItem("theme") || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);

  themeToggle.addEventListener("click", function () {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  });

  // ---- Sidebar Toggle (Mobile) ----
  function openSidebar() {
    sidebar.classList.add("open");
    overlay.classList.add("active");
  }
  function closeSidebarFn() {
    sidebar.classList.remove("open");
    overlay.classList.remove("active");
  }

  menuToggle.addEventListener("click", openSidebar);
  closeSidebar.addEventListener("click", closeSidebarFn);
  overlay.addEventListener("click", closeSidebarFn);

  // ---- Build Sidebar Navigation ----
  function buildSidebar() {
    sidebarNav.innerHTML = "";

    COURSE_DATA.levels.forEach(function (level) {
      const section = document.createElement("div");
      section.className = "nav-section";

      const title = document.createElement("div");
      title.className = "nav-section-title";
      title.innerHTML =
        '<span class="section-dot ' +
        level.id +
        '"></span>' +
        level.title +
        '<span class="toggle-arrow">&#9660;</span>';

      title.addEventListener("click", function () {
        section.classList.toggle("collapsed");
      });

      const items = document.createElement("ul");
      items.className = "nav-items";

      level.lessons.forEach(function (lesson, idx) {
        const li = document.createElement("li");
        li.className = "nav-item";
        if (completedLessons.includes(lesson.id)) li.classList.add("completed");
        if (currentLessonId === lesson.id) li.classList.add("active");

        li.innerHTML =
          '<span class="check-icon">' +
          (completedLessons.includes(lesson.id) ? "&#10003;" : "") +
          "</span>" +
          '<span class="nav-label">' +
          lesson.title +
          "</span>";

        li.addEventListener("click", function () {
          navigateToLesson(lesson.id);
          closeSidebarFn();
        });

        items.appendChild(li);
      });

      // Quiz item
      if (level.quiz) {
        const quizLi = document.createElement("li");
        quizLi.className = "nav-item quiz-item";
        quizLi.innerHTML =
          '<span class="check-icon" style="border-color:var(--accent)">&#9733;</span>' +
          '<span class="nav-label">' +
          level.quiz.title +
          "</span>";
        quizLi.addEventListener("click", function () {
          showQuiz(level.id);
          closeSidebarFn();
        });
        items.appendChild(quizLi);
      }

      section.appendChild(title);
      section.appendChild(items);
      sidebarNav.appendChild(section);
    });

    // Projects section
    const projSection = document.createElement("div");
    projSection.className = "nav-section";
    const projTitle = document.createElement("div");
    projTitle.className = "nav-section-title";
    projTitle.innerHTML =
      '<span class="section-dot" style="background:var(--accent)"></span>Mini Projects<span class="toggle-arrow">&#9660;</span>';
    projTitle.addEventListener("click", function () {
      projSection.classList.toggle("collapsed");
    });

    const projItems = document.createElement("ul");
    projItems.className = "nav-items";

    COURSE_DATA.projects.forEach(function (project) {
      const li = document.createElement("li");
      li.className = "nav-item project-item";
      li.innerHTML =
        '<span class="check-icon" style="border-color:var(--intermediate-color)">&#9881;</span>' +
        '<span class="nav-label">' +
        project.title +
        "</span>";
      li.addEventListener("click", function () {
        showProject(project.id);
        closeSidebarFn();
      });
      projItems.appendChild(li);
    });

    projSection.appendChild(projTitle);
    projSection.appendChild(projItems);
    sidebarNav.appendChild(projSection);
  }

  // ---- Progress ----
  function updateProgress() {
    const total = flatLessons.length;
    const done = completedLessons.length;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    globalProgress.style.width = pct + "%";
    globalProgressText.textContent = pct + "% Complete (" + done + "/" + total + ")";
  }

  function toggleComplete(lessonId) {
    if (completedLessons.includes(lessonId)) {
      completedLessons = completedLessons.filter(function (id) {
        return id !== lessonId;
      });
    } else {
      completedLessons.push(lessonId);
    }
    localStorage.setItem("jscomp", JSON.stringify(completedLessons));
    updateProgress();
    buildSidebar();
    updateMarkCompleteBtn();
  }

  function updateMarkCompleteBtn() {
    if (!currentLessonId) return;
    if (completedLessons.includes(currentLessonId)) {
      markCompleteBtn.textContent = "Completed \u2713";
      markCompleteBtn.classList.add("completed");
    } else {
      markCompleteBtn.textContent = "Mark as Complete \u2713";
      markCompleteBtn.classList.remove("completed");
    }
  }

  // ---- Navigation ----
  function hideAllViews() {
    heroSection.style.display = "none";
    lessonView.style.display = "none";
    quizView.style.display = "none";
    projectView.style.display = "none";
  }

  function showHome() {
    hideAllViews();
    heroSection.style.display = "block";
    currentLessonId = null;
    buildSidebar();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function navigateToLesson(lessonId) {
    const lessonIdx = flatLessons.findIndex(function (l) {
      return l.id === lessonId;
    });
    if (lessonIdx === -1) return;

    const lesson = flatLessons[lessonIdx];
    currentLessonId = lesson.id;

    hideAllViews();
    lessonView.style.display = "block";

    lessonTitle.textContent = lesson.title;
    lessonLevelBadge.textContent = lesson.level;
    lessonLevelBadge.className = "lesson-level-badge " + lesson.level;
    lessonNumber.textContent =
      "Lesson " + (lessonIdx + 1) + " of " + flatLessons.length;

    lessonBody.innerHTML = lesson.content;

    // Save original code text, then apply syntax highlighting
    lessonBody.querySelectorAll(".code-block pre code").forEach(function (block) {
      const raw = block.textContent;
      block.setAttribute("data-raw", raw);
      block.innerHTML = highlightSyntax(raw);
    });

    // Navigation buttons
    prevLesson.disabled = lessonIdx === 0;
    nextLesson.disabled = lessonIdx === flatLessons.length - 1;

    prevLesson.onclick = function () {
      if (lessonIdx > 0) navigateToLesson(flatLessons[lessonIdx - 1].id);
    };
    nextLesson.onclick = function () {
      if (lessonIdx < flatLessons.length - 1)
        navigateToLesson(flatLessons[lessonIdx + 1].id);
    };

    updateMarkCompleteBtn();
    buildSidebar();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ---- Start Learning button ----
  document.getElementById("startLearning").addEventListener("click", function () {
    navigateToLesson(flatLessons[0].id);
  });

  // Level cards click
  document.querySelectorAll(".level-card").forEach(function (card) {
    card.addEventListener("click", function () {
      const level = card.getAttribute("data-level");
      const firstLesson = flatLessons.find(function (l) {
        return l.level === level;
      });
      if (firstLesson) navigateToLesson(firstLesson.id);
    });
  });

  // Mark complete button
  markCompleteBtn.addEventListener("click", function () {
    if (currentLessonId) toggleComplete(currentLessonId);
  });

  // Back buttons
  document.getElementById("backBtn").addEventListener("click", showHome);
  document.getElementById("quizBackBtn").addEventListener("click", showHome);
  document.getElementById("projectBackBtn").addEventListener("click", showHome);

  // ---- Syntax Highlighting (token-based, single-pass) ----
  function highlightSyntax(code) {
    // Escape HTML
    code = code
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

    // Single-pass tokenizer to avoid double-processing
    const tokenRegex = /(\/\/.*|\/\*[\s\S]*?\*\/)|(`(?:[^`\\]|\\.)*`)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(\b\d+\.?\d*\b)|(\b(?:true|false|null|undefined|NaN|Infinity)\b)|(\b(?:const|let|var|function|return|if|else|for|while|do|switch|case|break|continue|new|class|extends|super|import|export|from|default|async|await|try|catch|finally|throw|typeof|instanceof|in|of|this|yield|static|get|set)\b)|(\b(?:console|document|window|Math|JSON|Promise|Array|Object|String|Number|Boolean|Date|Error|TypeError|RangeError|setTimeout|setInterval|fetch|alert|eval)\b)/g;

    return code.replace(tokenRegex, function (match, comment, template, str, num, bool, keyword, builtin) {
      if (comment) return '<span class="token-comment">' + match + '</span>';
      if (template) return '<span class="token-template">' + match + '</span>';
      if (str) return '<span class="token-string">' + match + '</span>';
      if (num) return '<span class="token-number">' + match + '</span>';
      if (bool) return '<span class="token-boolean">' + match + '</span>';
      if (keyword) return '<span class="token-keyword">' + match + '</span>';
      if (builtin) return '<span class="token-builtin">' + match + '</span>';
      return match;
    });
  }

  // ---- Code Execution ----
  window.copyCode = function (btn) {
    const codeBlock = btn.closest(".code-block");
    const codeEl = codeBlock.querySelector("pre code");
    const code = codeEl.getAttribute("data-raw") || codeEl.textContent;

    navigator.clipboard
      .writeText(code)
      .then(function () {
        const original = btn.textContent;
        btn.textContent = "Copied!";
        btn.style.background = "var(--success)";
        btn.style.color = "#fff";
        btn.style.borderColor = "var(--success)";
        setTimeout(function () {
          btn.textContent = original;
          btn.style.background = "";
          btn.style.color = "";
          btn.style.borderColor = "";
        }, 1500);
      })
      .catch(function () {
        btn.textContent = "Failed";
        setTimeout(function () {
          btn.textContent = "Copy";
        }, 1500);
      });
  };

  window.runCode = function (btn) {
    const codeBlock = btn.closest(".code-block");
    const codeEl = codeBlock.querySelector("pre code");
    const code = codeEl.getAttribute("data-raw") || codeEl.textContent;
    const outputBox = codeBlock.querySelector(".output-box");

    if (!outputBox) return;

    outputBox.classList.add("visible");
    outputBox.innerHTML = '<div class="output-label">Output</div>';

    const outputs = [];
    const fakeConsole = {
      log: function () {
        const args = Array.from(arguments).map(function (arg) {
          if (typeof arg === "object" && arg !== null) {
            try {
              return JSON.stringify(arg, null, 2);
            } catch (e) {
              return String(arg);
            }
          }
          return String(arg);
        });
        outputs.push(args.join(" "));
      },
    };

    try {
      const wrappedCode =
        "(function(console) { " + code + "\n})(fakeConsole);";

      // Handle async code
      const isAsync =
        code.includes("await ") ||
        code.includes("async ") ||
        code.includes("setTimeout") ||
        code.includes("Promise") ||
        code.includes(".then(") ||
        code.includes("fetch(");

      if (isAsync) {
        const asyncCode =
          "(async function(console) { " + code + "\n})(fakeConsole);";

        // Capture setTimeout calls
        const origSetTimeout = window.setTimeout;
        const pendingTimeouts = [];

        const fakeSetTimeout = function (fn, delay) {
          const wrappedFn = function () {
            fn();
            updateOutput();
          };
          const maxDelay = Math.min(delay || 0, 3000);
          pendingTimeouts.push(origSetTimeout(wrappedFn, maxDelay));
        };

        const origFetch = window.fetch;

        try {
          window.setTimeout = fakeSetTimeout;
          const result = eval(asyncCode);

          if (result && typeof result.then === "function") {
            result
              .then(function () {
                updateOutput();
              })
              .catch(function (err) {
                outputs.push("Error: " + err.message);
                updateOutput();
              });
          }

          // Show intermediate output immediately
          updateOutput();

          // Update after timeouts
          origSetTimeout(function () {
            updateOutput();
            window.setTimeout = origSetTimeout;
          }, 3500);
        } catch (e) {
          window.setTimeout = origSetTimeout;
          throw e;
        }
      } else {
        eval(wrappedCode);
        updateOutput();
      }
    } catch (error) {
      outputs.push("Error: " + error.message);
      updateOutput();
    }

    function updateOutput() {
      const content = outputs.length > 0 ? outputs.join("\n") : "(No output)";
      outputBox.innerHTML =
        '<div class="output-label">Output</div>' + escapeHtml(content);
    }
  };

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  // ---- Quiz System ----
  function showQuiz(levelId) {
    const level = COURSE_DATA.levels.find(function (l) {
      return l.id === levelId;
    });
    if (!level || !level.quiz) return;

    currentLessonId = null;
    hideAllViews();
    quizView.style.display = "block";
    quizResults.style.display = "none";

    quizTitle.textContent = level.quiz.title;

    let html = "";
    level.quiz.questions.forEach(function (q, qIdx) {
      html += '<div class="quiz-question" data-question="' + qIdx + '">';
      html +=
        '<div class="quiz-question-text"><span class="q-num">Q' +
        (qIdx + 1) +
        ".</span> " +
        escapeHtml(q.question) +
        "</div>";
      html += '<div class="quiz-options">';

      const letters = ["A", "B", "C", "D"];
      q.options.forEach(function (opt, oIdx) {
        html +=
          '<div class="quiz-option" data-question="' +
          qIdx +
          '" data-option="' +
          oIdx +
          '">';
        html +=
          '<span class="option-letter">' + letters[oIdx] + "</span>";
        html += "<span>" + escapeHtml(opt) + "</span>";
        html += "</div>";
      });

      html += "</div></div>";
    });

    html +=
      '<button class="quiz-submit-btn" id="quizSubmitBtn">Submit Answers</button>';
    quizBody.innerHTML = html;

    // Option click handlers
    quizBody.querySelectorAll(".quiz-option").forEach(function (opt) {
      opt.addEventListener("click", function () {
        const qIdx = opt.getAttribute("data-question");
        // Deselect siblings
        quizBody
          .querySelectorAll('.quiz-option[data-question="' + qIdx + '"]')
          .forEach(function (sib) {
            sib.classList.remove("selected");
          });
        opt.classList.add("selected");
      });
    });

    // Submit handler
    document
      .getElementById("quizSubmitBtn")
      .addEventListener("click", function () {
        let score = 0;
        const total = level.quiz.questions.length;

        level.quiz.questions.forEach(function (q, qIdx) {
          const selected = quizBody.querySelector(
            '.quiz-option.selected[data-question="' + qIdx + '"]'
          );
          const correctIdx = q.correct;

          // Mark correct/incorrect
          quizBody
            .querySelectorAll('.quiz-option[data-question="' + qIdx + '"]')
            .forEach(function (opt) {
              const optIdx = parseInt(opt.getAttribute("data-option"));
              opt.style.pointerEvents = "none";

              if (optIdx === correctIdx) {
                opt.classList.add("correct");
              }
              if (selected && opt === selected && optIdx !== correctIdx) {
                opt.classList.add("incorrect");
              }
            });

          if (selected) {
            const selectedIdx = parseInt(selected.getAttribute("data-option"));
            if (selectedIdx === correctIdx) score++;
          }
        });

        // Hide submit button
        document.getElementById("quizSubmitBtn").style.display = "none";

        // Show results
        const pct = Math.round((score / total) * 100);
        let message = "";
        if (pct === 100) message = "Perfect score! You're a JavaScript master!";
        else if (pct >= 75) message = "Great job! You know your stuff!";
        else if (pct >= 50) message = "Good effort! Review the lessons and try again.";
        else message = "Keep learning! Practice makes perfect.";

        quizResults.style.display = "block";
        quizResults.innerHTML =
          '<div class="quiz-score">' +
          score +
          "/" +
          total +
          "</div>" +
          '<div class="quiz-score-text">' +
          message +
          " (" +
          pct +
          "%)</div>" +
          '<button class="quiz-retry-btn" onclick="location.reload()">Try Again</button>';

        quizResults.scrollIntoView({ behavior: "smooth" });
      });

    buildSidebar();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ---- Mini Projects ----
  function showProject(projectId) {
    const project = COURSE_DATA.projects.find(function (p) {
      return p.id === projectId;
    });
    if (!project) return;

    currentLessonId = null;
    hideAllViews();
    projectView.style.display = "block";

    projectTitle.textContent = project.title;
    projectBody.innerHTML = project.content;

    // Save raw code and apply syntax highlighting to project code blocks
    projectBody
      .querySelectorAll(".code-block pre code")
      .forEach(function (block) {
        const raw = block.textContent;
        block.setAttribute("data-raw", raw);
        block.innerHTML = highlightSyntax(raw);
      });

    buildSidebar();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ---- Calculator Functions (for project) ----
  let calcValue = "0";

  window.calcInput = function (char) {
    if (calcValue === "0" && char !== ".") {
      calcValue = char;
    } else {
      calcValue += char;
    }
    const display = document.getElementById("calcDisplay");
    if (display) display.value = calcValue;
  };

  window.calcClear = function () {
    calcValue = "0";
    const display = document.getElementById("calcDisplay");
    if (display) display.value = "0";
  };

  window.calcBackspace = function () {
    calcValue = calcValue.slice(0, -1) || "0";
    const display = document.getElementById("calcDisplay");
    if (display) display.value = calcValue;
  };

  window.calcEquals = function () {
    try {
      calcValue = String(eval(calcValue));
      const display = document.getElementById("calcDisplay");
      if (display) display.value = calcValue;
    } catch (e) {
      const display = document.getElementById("calcDisplay");
      if (display) display.value = "Error";
      calcValue = "0";
    }
  };

  // ---- Todo App Functions (for project) ----
  let todos = [];

  window.addTodo = function () {
    const input = document.getElementById("todoInput");
    if (!input) return;
    const text = input.value.trim();
    if (!text) return;

    todos.push({ text: text, done: false });
    input.value = "";
    renderTodos();
  };

  window.toggleTodo = function (index) {
    todos[index].done = !todos[index].done;
    renderTodos();
  };

  window.deleteTodo = function (index) {
    todos.splice(index, 1);
    renderTodos();
  };

  function renderTodos() {
    const list = document.getElementById("todoList");
    if (!list) return;

    list.innerHTML = "";

    todos.forEach(function (todo, index) {
      const li = document.createElement("li");
      li.className = "todo-item" + (todo.done ? " done" : "");
      li.innerHTML =
        '<span class="todo-checkbox" onclick="toggleTodo(' +
        index +
        ')">' +
        (todo.done ? "&#10003;" : "") +
        "</span>" +
        '<span class="todo-text">' +
        escapeHtml(todo.text) +
        "</span>" +
        '<button class="todo-delete" onclick="deleteTodo(' +
        index +
        ')">&#10005;</button>';
      list.appendChild(li);
    });
  }

  // ---- Initialize ----
  buildSidebar();
  updateProgress();
  showHome();
})();
