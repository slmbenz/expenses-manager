import Card from "../UI/Card";
import Expensedate from "./Expensedate";
import "./ExpenseItem.css";

interface ItemProps {
  title: string;
  amount: number;
  date: Date;
}

const ExpenseItem = (expenseProps: ItemProps) => {
  return (
    <Card className="expense-item">
        <Expensedate date={expenseProps.date} />
      <div className="expense-item__description">
        <h2>{expenseProps.title}</h2>
        <div className="expense-item__price">{expenseProps.amount}€</div>
      </div>
    </Card>
  );
};

export default ExpenseItem;
