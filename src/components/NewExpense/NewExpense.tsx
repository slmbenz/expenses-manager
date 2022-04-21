import "./NewExpense.css";
import "./ExpenseForm";
import ExpenseForm from "./ExpenseForm";
import { Expense } from "../../models/Expense";
import React, { useState } from "react";

interface NewExpenseProps {
  onAddExpense: (expense: Expense) => void;
}

const NewExpense = (props: NewExpenseProps) => {
  const [isEditing, setIsEditing] = useState(false);

  const SaveExpenseDataHandler = (enteredExpenseDate: Expense) => {
    const expenseData = {
      ...enteredExpenseDate,
      id: Math.random().toString(),
    };

    // execute the function
    props.onAddExpense(expenseData);
    setIsEditing(false);
  };

  const StartEditingHandler = (event: React.MouseEvent<HTMLButtonElement>) => {
    setIsEditing(true);
  };

  const StopEditingHandler = () => {
    setIsEditing(false);
  };

  return (
    <div className="new-expense">
      {!isEditing ? (
        <button onClick={StartEditingHandler}> Add New Expenses</button>
      ) : (
        <ExpenseForm
          onCancel={StopEditingHandler}
          onSaveExpenseData={SaveExpenseDataHandler}
        />
      )}
    </div>
  );
};

export default NewExpense;
