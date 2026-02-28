import React from "react";
import TransactionItem from "./Transaction_item";
function TransactionList({ transactions, deleteTransaction }) {
  return (
    <div>
      <h3>Transactions</h3>
      {
        transactions.map((item) => (
          <TransactionItem
            key={item.id}
            item={item}
            deleteTransaction={deleteTransaction}
          />
        ))
      }
    </div>
  );
}
export default TransactionList;