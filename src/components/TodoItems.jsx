import TodoItem from "./TodoItem";
import styles from "./TodoItems.module.css";
const TodoItems =({todoItems})=>{
  return <>
  <div className={styles.itemsContainer}>
    {/* <TodoItem todoDate="04/01/2025" todoName="Buy Milk"></TodoItem>
    <TodoItem todoDate="05/01/2025" todoName="Go to College"> */
todoItems.map(item=> <TodoItem todoDate={item.dueDate} todoName={item.name}></TodoItem>)

    }
  
    </div>
  </>
};
export default TodoItems;