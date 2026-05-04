import './App.css'

function ToDo({todo,date}){
  return <li>{todo} - {date}</li>
}

function App() {
  const DATE = new Date()

  return (
    <>
      <h1>My Todo List</h1>
      <h2>{DATE.toLocaleString()}</h2>
      <ul>
        <ToDo todo={"Mettre à jour le cours REACT v19"} date={"01-06-2026"}/>
        <ToDo todo={"Trouver une Alteernance pour le DEV CDA"} date={"01-07-2026"}/>
        <ToDo todo={"Conquérir le Monde"} date={"01-01-2027"}/>
      </ul>
    </>
  )
}

export default App
