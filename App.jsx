import React, { useState } from "react";
import Form from "./form";
import TransactionList from "./Transaction_List";
import { sum } from "./Utils";
function App() {
  const [transactions, setTransactions] = useState([]);
  const addTransaction = (transaction) => {
    setTransactions([...transactions, transaction]);
  };
  const deleteTransaction = (id) => {
    const updated = transactions.filter(
      item => item.id !== id
    );
    setTransactions(updated);
  };
  const totals = sum(transactions);
  return (
    <div>
      <h1>Expense Tracker</h1>
      <h3>Total Income: {totals.income}</h3>
      <h3>Total Expense: {totals.expense}</h3>
      <Form addTransaction={addTransaction} />
      <TransactionList
        transactions={transactions}
        deleteTransaction={deleteTransaction}
      />
    </div>
  );
}
export default App;