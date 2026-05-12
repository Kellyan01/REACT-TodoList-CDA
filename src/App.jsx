import './App.css'
import Form from './Form.jsx'
import {useState} from 'react'

const TODOS = [
  {
    todo :"Mettre à jour le cours REACT v19",
    date :"01-06-2026",
    checked : false,
    heure : 10,
    categorie : "formation"
  },
   {
    todo :"Trouver une Alternance pour le DEV CDA",
    date :"01-07-2026",
    checked : false,
    heure : 70,
    categorie : "pro"
  },
   {
    todo :"Conquérir le Monde",
    date :"01-01-2027",
    checked : false,
    heure : 1,
    categorie : "perso"
  }
]

function ToDo({todo}){
  const [heure, setHeure] = useState(todo.heure)
  function handleClick(){
    alert(todo.todo)
  }

  function handleClickMinus(){
    if(heure > 0){
      setHeure(heure - 1)
    }
  }

  function handleClickPlus(){
      setHeure(heure + 1)
  }

  if(heure == 0){
    return <li className='green'><button onClick={handleClickMinus}>-</button><button onClick={handleClickPlus}>+</button><input type='checkbox' defaultChecked/>{todo.todo} - {todo.date} : {heure} heure restante</li>
  }
  return <li className='orange'><button onClick={handleClickMinus}>-</button><button onClick={handleClickPlus}>+</button>{todo.todo} - {todo.date} : {heure} heure restante</li>
}

function ToDoTernaire({todo}){
  return todo.checked ? <li className='green'><input type='checkbox' defaultChecked/>{todo.todo} - {todo.date}</li> :  <li className='orange'>{todo.todo} - {todo.date}</li>;
}

function ToDoAnd({todo}){
  return <li>{todo.checked && <input type='checkbox' defaultChecked/>}{todo.todo} - {todo.date}</li>
}

function App() {
  const [formation, setFormation] = useState(true)
  const [pro, setPro] = useState(true)
  const [perso, setPerso] = useState(true)

  const DATE = new Date()
  const TAB_TODOS = TODOS.map((todo,index)=>{
    return <ToDo todo={todo.todo} date={todo.date} key={index}/>
  })

  const TODOLIST = TODOS.filter(element => {
    if( element.categorie == 'formation' && !formation == true ){ return false }
    if( element.categorie == 'pro' && !pro == true ){ return false }
    if( element.categorie == 'perso' && !perso == true ){ return false }
    return true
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
      <label><input type="checkbox" checked={formation}  onChange = {() => setFormation( !formation )}/>Formation</label>
      <label><input type="checkbox" checked={pro}  onChange = {() => setPro( !pro )} />Pro</label>
      <label><input type="checkbox" checked={perso}  onChange = {() => setPerso( !perso )} />Perso</label>
      <ul>
        {TODOLIST.map((todo,index)=>{
          return <ToDo todo={todo} key={index}/>
        })}
      </ul>
      <Form onSubmit={event => handleSubmit(event)}/>
    </>
  )
}

export default App
