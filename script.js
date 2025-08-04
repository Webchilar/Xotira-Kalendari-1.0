// script.js
const monthSelect = document.getElementById("monthSelect");
const yearSelect = document.getElementById("yearSelect");
const calendarDays = document.getElementById("calendarDays");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const todayBtn = document.getElementById("todayBtn");
const toggleTheme = document.getElementById("toggleTheme");

// Modal
const modal = document.getElementById("noteModal");
const modalDate = document.getElementById("modalDate");
const noteText = document.getElementById("noteText");
const saveNote = document.getElementById("saveNote");
const closeModal = document.getElementById("closeModal");

let selectedDateKey = "";
let date = new Date();

const months = [
  "Yanvar", "Fevral", "Mart", "Aprel", "May", "Iyun",
  "Iyul", "Avgust", "Sentyabr", "Oktyabr", "Noyabr", "Dekabr"
];

function populateSelectors() {
  months.forEach((month, i) => {
    const opt = document.createElement("option");
    opt.value = i;
    opt.textContent = month;
    monthSelect.appendChild(opt);
  });

  for (let y = 1900; y <= 2300; y++) {
    const opt = document.createElement("option");
    opt.value = y;
    opt.textContent = y;
    yearSelect.appendChild(opt);
  }

  monthSelect.value = date.getMonth();
  yearSelect.value = date.getFullYear();
}

function renderCalendar(current) {
  const year = current.getFullYear();
  const month = current.getMonth();
  calendarDays.innerHTML = "";

  const firstDay = new Date(year, month, 1).getDay();
  const offset = (firstDay + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  for (let i = 0; i < offset; i++) {
    calendarDays.appendChild(document.createElement("div"));
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const div = document.createElement("div");
    div.textContent = day;

    const key = `${year}-${month + 1}-${day}`;
    if (localStorage.getItem(key)) {
      div.classList.add("has-note");
    }

    const today = new Date();
    if (
      day === today.getDate() &&
      month === today.getMonth() &&
      year === today.getFullYear()
    ) {
      div.classList.add("today");
    }

    div.addEventListener("click", () => openModal(day, month, year));
    calendarDays.appendChild(div);
  }

  monthSelect.value = month;
  yearSelect.value = year;
}

function openModal(day, month, year) {
  selectedDateKey = `${year}-${month + 1}-${day}`;
  modal.classList.remove("hidden");
  modalDate.textContent = `📅 ${selectedDateKey}`;
  noteText.value = localStorage.getItem(selectedDateKey) || "";
}

saveNote.addEventListener("click", () => {
  localStorage.setItem(selectedDateKey, noteText.value);
  modal.classList.add("hidden");
  renderCalendar(date);
});

closeModal.addEventListener("click", () => modal.classList.add("hidden"));

prevBtn.addEventListener("click", () => {
  date.setMonth(date.getMonth() - 1);
  renderCalendar(date);
});

nextBtn.addEventListener("click", () => {
  date.setMonth(date.getMonth() + 1);
  renderCalendar(date);
});

monthSelect.addEventListener("change", () => {
  date.setMonth(parseInt(monthSelect.value));
  renderCalendar(date);
});

yearSelect.addEventListener("change", () => {
  date.setFullYear(parseInt(yearSelect.value));
  renderCalendar(date);
});

todayBtn.addEventListener("click", () => {
  date = new Date();
  renderCalendar(date);
});

toggleTheme.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

populateSelectors();
renderCalendar(date);
