let budgetValue = 0;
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

let expensesLegth = expenseEntries.length;

for (const expenseEntrie of expenseEntries) {
  totalExpensesValue += expenseEntrie[1];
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

console.log(
  "Valor promedio de los gastos: $" + averageExpensesValue.toFixed(2),
);

function calculateBalance() {
  return budgetValue - totalExpensesValue;
}

console.log("Saldo: $" + calculateBalance());
balance = calculateBalance();

function updateBalanceColor() {
  if (balance < 0) {
    balanceColor = "red";
    console.log("Balance color:", balanceColor);
    // } else if ((balance * 100) / budgetValue < 25) {
    //   balanceColor = "orange";
    //   console.log("Balance color:", balanceColor);
  } else if (balance > 0) {
    balanceColor = "green";
    console.log("Balance color:", balanceColor);
  }
}

updateBalanceColor();

// function calculateCategoryExpenses(expenses = expenseEntries) {
//   for (const expense of expenses) {
//     if (expense[0] === "groceries") {
//       groceries += expense[1];
//       console.log("Total of groceries " + groceries);
//     } else if (expense[0] === "restaurants") {
//       restaurants += expense[1];
//       console.log("Total of restaurants " + restaurants);
//     } else if (expense[0] === "subscriptions") {
//       subscriptions += expense[1];
//       console.log("Total of subscriptions " + subscriptions);
//     } else if (expense[0] === "transport") {
//       transport += expense[1];
//       console.log("Total of transport " + transport);
//     } else {
//       home += expense[1];
//       console.log("Total of home " + home);
//     }
//   }
// }

// calculateCategoryExpenses(expenseEntries);
