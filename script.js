let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

const form = document.getElementById("expense-form");
const list = document.getElementById("expense-list");
const totalBalance = document.getElementById("total-balance");
const totalIncome = document.getElementById("total-income");
const totalExpense = document.getElementById("total-expense");

// Filters
const filterType = document.getElementById("filter-type");
const filterDate = document.getElementById("filter-date");
const resetFilterBtn = document.getElementById("reset-filter");

// Render function
function renderTransactions(data = transactions) {
  list.innerHTML = "";

  let income = 0;
  let expense = 0;

  data.forEach((tr, index) => {
    const li = document.createElement("li");
    li.className = tr.type;

    const sign = tr.type === "income" ? "+" : "-";

    li.innerHTML = `
      <span>${tr.date} - ${tr.description} : 
        <span class="amount">${sign}$${tr.amount}</span>
      </span>
      <div class="actions">
        <button class="edit" onclick="editTransaction(${index})">Edit</button>
        <button class="delete" onclick="deleteTransaction(${index})">Delete</button>
      </div>
    `;
    list.appendChild(li);

    if (tr.type === "income") income += tr.amount;
    else expense += tr.amount;
  });

  totalIncome.value = `+$${income}`;
  totalExpense.value = `-$${expense}`;
  totalBalance.value = `$${income - expense}`;

  localStorage.setItem("transactions", JSON.stringify(transactions));
}

// Add transaction
form.addEventListener("submit", e => {
  e.preventDefault();

  const description = document.getElementById("description").value.trim();
  const amount = parseFloat(document.getElementById("amount").value);
  const date = document.getElementById("date").value;
  const type = document.getElementById("type").value;

  if (!description || isNaN(amount) || !date) {
    alert("Please fill all fields correctly!");
    return;
  }

  transactions.push({ description, amount, date, type });
  form.reset(); // Clear form
  applyFilters(); // Auto-render filtered
});

// Edit transaction
function editTransaction(index) {
  const tr = transactions[index];
  document.getElementById("description").value = tr.description;
  document.getElementById("amount").value = tr.amount;
  document.getElementById("date").value = tr.date;
  document.getElementById("type").value = tr.type;

  transactions.splice(index, 1);
  applyFilters();
}

// Delete transaction
function deleteTransaction(index) {
  transactions.splice(index, 1);
  applyFilters();
}

// Apply filters automatically
function applyFilters() {
  let filtered = [...transactions];

  // Filter by type
  if (filterType.value !== "all") {
    filtered = filtered.filter(tr => tr.type === filterType.value);
  }

  // Filter by exact date
  if (filterDate.value) {
    filtered = filtered.filter(tr => tr.date === filterDate.value);
  }

  renderTransactions(filtered);
}

// Event listeners for auto-filtering
filterType.addEventListener("change", applyFilters);
filterDate.addEventListener("change", applyFilters);

// Reset filter
resetFilterBtn.addEventListener("click", () => {
  filterType.value = "all";
  filterDate.value = "";
  applyFilters();
});

// Initial render
applyFilters();
