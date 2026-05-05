import './App.css'

const TODOS = [
  {
    todo :"Mettre à jour le cours REACT v19",
    date :"01-06-2026"
  },
   {
    todo :"Trouver une Alteernance pour le DEV CDA",
    date :"01-07-2026"
  },
   {
    todo :"Conquérir le Monde",
    date :"01-01-2027"
  }
]

function ToDo({todo,date}){
  return <li>{todo} - {date}</li>
}

function App() {
  const DATE = new Date()
  const TAB_TODOS = TODOS.map((todo,index)=>{
    return <ToDo todo={todo.todo} date={todo.date} key={index}/>
  })

  return (
    <>
      <h1>My Todo List</h1>
      <h2>{DATE.toLocaleString()}</h2>
      <ul>
        {TODOS.map((todo,index)=>{
          return <ToDo todo={todo.todo} date={todo.date} key={index}/>
        })}
      </ul>
    </>
  )
}

export default App
