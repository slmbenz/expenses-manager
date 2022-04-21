import { Expense } from "../../models/Expense";
import ExpenseFilter from "../ExpenseFilter/ExpenseFilter";
import Card from "../UI/Card";
import "./Expenses.css";
import { useState } from "react";
import ExpensesList from "./ExpensesList";
import ExpensesChart from "./ExpensesChart";

interface ExpenseProps {
  expenses: Expense[];
}

const Expenses = (props: ExpenseProps) => {
  const [selectedYear, setSelectedYear] = useState("2020");

  const FilterChangedHandler = (selectedYear: string) => {
    setSelectedYear(selectedYear);
  };

  const filterdExpenses = props.expenses.filter((expense) => {
    return expense.date.getFullYear().toString() === selectedYear;
  });


  return (
    <li>
      <Card className="expenses">
        <ExpenseFilter
          selected={selectedYear}
          onExpenseFilterChanged={FilterChangedHandler}
        />
        <ExpensesChart expenses={filterdExpenses} />
        <ExpensesList expensesArray={filterdExpenses} />
      </Card>
    </li>
  );
};

export default Expenses;
