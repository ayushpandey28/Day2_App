import React from "react";
function TransactionItem({ item, deleteTransaction }) {
  return (
    <div>
      {item.text}
      ${item.amount}
      ({item.type})
      <button
        onClick={() => deleteTransaction(item.id)}
      >
        Delete
      </button>
    </div>
  );
}
export default TransactionItem;