import AddTodolist from "./components/AddTodolist";
import AppName from "./components/AppName";



import TodoItems from "./components/TodoItems";



  import "./App.css";
function App() {
  const todoItems=[{
    name:'Buy Milk',
    dueDate:'04/01/2025',
  },
{
  name: "Go to College",
  dueDate:'05/01/2025',

},
{
  name:"Go to School",
  dueDate:"right now",
},
];
  

  return (
  <center className="todo-container">
    <AppName/>
    <AddTodolist/>
  
  <TodoItems todoItems={todoItems}></TodoItems>
    

    
 
  
 

  </center>

  );
  
}

export default App;
