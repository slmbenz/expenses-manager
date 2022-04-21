import { Expense } from "../../models/Expense";
import ExpenseItem from "./ExpenseItem";
import "./ExpensesList.css";

interface ExpensesListProps {
  expensesArray: Expense[];
}

const ExpensesList = (props: ExpensesListProps) => {

  if (props.expensesArray.length === 0) {
      return <h2 className="expenses-list__fallback"> Found No Expenses.</h2>
  }

  return (
    <ul className="expenses-list">
      {props.expensesArray.map((expense) => (
        <ExpenseItem
          key={expense.id}
          title={expense.title}
          amount={expense.amount}
          date={expense.date}
        />
      ))}
    </ul>
  );
};

export default ExpensesList;
