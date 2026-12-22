let budgetValue = 1000;
let totalExpensesValue = 0;
let averageExpensesValue = 0;
let balanceColor = "green";
let balance = 0;

let groceries = 0;
let restaurants = 0;
let subscriptions = 0;
let transport = 0;
let home = 0;

let expenseEntries = [
  ["groceries", 33],
  ["restaurants", 50],
  ["transport", 12],
  ["home", 70],
  ["subscriptions", 14],
  ["groceries", 28],
  ["subscriptions", 12],
];

let cathegories = [
  "groceries",
  "restaurants",
  "transport",
  "home",
  "subscriptions",
];

let expensesLegth = expenseEntries.length;
console.log(typeof expensesLegth);

for (const expenseEntrie of expenseEntries) {
  totalExpensesValue += expenseEntrie[1];
  console.log(typeof totalExpensesValue);
}

console.log("Valor total de los gastos: $" + totalExpensesValue);

function calculateAverageExpense() {
  if (expenseEntries.length === 0) {
    return 0;
  } else {
    return totalExpensesValue / expenseEntries.length;
  }
}

averageExpensesValue = calculateAverageExpense();
console.log(typeof calculateAverageExpense());

console.log(
  "Valor promedio de los gastos: $" + averageExpensesValue.toFixed(2),
);
console.log(typeof averageExpensesValue);

function calculateBalance() {
  return budgetValue - totalExpensesValue;
}

balance = calculateBalance();
console.log(typeof calculateBalance());

function updateBalanceColor() {
  balance = calculateBalance();

  if (balance < 0) {
    balanceColor = "red";
    console.log("Balance color:", balanceColor);
  } else if ((balance * 100) / budgetValue < 25) {
    balanceColor = "orange";
    console.log("Balance color:", balanceColor);
  } else {
    balanceColor = "green";
    console.log("Balance color:", balanceColor);
  }
}

function calculateCategoryExpenses(category) {
  let categoryTotal = 0;

  for (const expense of expenseEntries) {
    if (expense[0] === category) {
      categoryTotal += expense[1];
      console.log(categoryTotal);
    }
  }
  return categoryTotal;
}

let categoriesData = [];

function calculateLargestCategory() {
  const categoriesData = [];

  for (const category of cathegories) {
    categoriesData.push([category, calculateCategoryExpenses(category)]);
  }

  let biggestCategory = categoriesData[0];

  for (const categoryData of categoriesData) {
    if (categoryData[1] > biggestCategory[1]) {
      biggestCategory = categoryData;
    }
  }

  return biggestCategory[0];
}

function addExpenseEntry(newExpense) {
  const [category, amount] = newExpense;

  totalExpensesValue += amount;

  expenseEntries.push([category, amount]);
}
