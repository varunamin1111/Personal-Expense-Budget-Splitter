const budgetForm = document.getElementById("budget-form");
const budgetInput = document.getElementById("budget-input");
const expenseForm = document.getElementById("expense-form");
const titleInput = document.getElementById("title-input");
const amountInput = document.getElementById("amount-input");
const expenseList = document.getElementById("expense-list");

const budgetAmountEl = document.getElementById("budget-amount");
const spentAmountEl = document.getElementById("spent-amount");
const remainingAmountEl = document.getElementById("remaining-amount");

let budget = Number(localStorage.getItem("budget")) || 0;
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function saveData() {
  localStorage.setItem("budget", String(budget));
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

function render() {
  const totalSpent = expenses.reduce((sum, item) => sum + item.amount, 0);
  const remaining = budget - totalSpent;

  budgetAmountEl.textContent = budget;
  spentAmountEl.textContent = totalSpent;
  remainingAmountEl.textContent = remaining;

  expenseList.innerHTML = "";

  expenses.forEach((item) => {
    const li = document.createElement("li");

    const textSpan = document.createElement("span");
    textSpan.textContent = `${item.title} — ₹${item.amount}`;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => {
      expenses = expenses.filter((exp) => exp.id !== item.id);
      saveData();
      render();
    });

    li.appendChild(textSpan);
    li.appendChild(deleteBtn);
    expenseList.appendChild(li);
  });
}

budgetForm.addEventListener("submit", (e) => {
  e.preventDefault();
  budget = Number(budgetInput.value) || 0;
  budgetInput.value = "";
  saveData();
  render();
});

expenseForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = titleInput.value.trim();
  const amount = Number(amountInput.value);

  if (!title || amount <= 0) return;

  expenses.push({
    id: Date.now(),
    title,
    amount,
  });

  titleInput.value = "";
  amountInput.value = "";
  saveData();
  render();
});

render();