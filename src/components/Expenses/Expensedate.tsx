import "./ExpenseDate.css";

interface DateProps {
    date: Date;
}

const Expensedate = (dateProps: DateProps) => {
    const month = dateProps.date.toLocaleString("en-UK", { month: "long" });
    const day = dateProps.date.toLocaleString("en-UK", { day: "2-digit" });
    const year = dateProps.date.getFullYear();
    
  return (
    <>
      <div className='expense-date'>
        <div className='expense-date__month'> {month} </div>
        <div className='expense-date__day'> {day} </div>
        <div className='expense-date__year'> {year} </div>
      </div>
    </>
  );
};

export default Expensedate;
