import './App.css'
import Form from './Form.jsx'

const TODOS = [
  {
    todo :"Mettre à jour le cours REACT v19",
    date :"01-06-2026",
    checked : true
  },
   {
    todo :"Trouver une Alternance pour le DEV CDA",
    date :"01-07-2026",
    checked : true
  },
   {
    todo :"Conquérir le Monde",
    date :"01-01-2027",
    checked : false
  }
]

function ToDo({todo}){
  function handleClick(){
    alert(todo.todo)
  }
  if(todo.checked){
    return <li className='green' onClick={handleClick}><input type='checkbox' defaultChecked/>{todo.todo} - {todo.date}</li>
  }
  return <li className='orange' onClick={() => handleClick()}>{todo.todo} - {todo.date}</li>
}

function ToDoTernaire({todo}){
  return todo.checked ? <li className='green'><input type='checkbox' defaultChecked/>{todo.todo} - {todo.date}</li> :  <li className='orange'>{todo.todo} - {todo.date}</li>;
}

function ToDoAnd({todo}){
  return <li>{todo.checked && <input type='checkbox' defaultChecked/>}{todo.todo} - {todo.date}</li>
}

function App() {
  const DATE = new Date()
  const TAB_TODOS = TODOS.map((todo,index)=>{
    return <ToDo todo={todo.todo} date={todo.date} key={index}/>
  })

  function handleSubmit(event){
    event.preventDefault();
    const INPUTS = document.querySelectorAll("input[type=text]")
    INPUTS.forEach(element => console.log(element.value))
  }

  return (
    <>
      <h1>My Todo List</h1>
      <h2>{DATE.toLocaleString()}</h2>
      <ul>
        {TODOS.map((todo,index)=>{
          return <ToDo todo={todo} key={index}/>
        })}
      </ul>
      <Form onSubmit={event => handleSubmit(event)}/>
    </>
  )
}

export default App
