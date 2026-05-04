import './App.css'

function ToDo(){
  return <ul>
      <li>Mise à jour du cours REACT v19</li>
      <li>Direction Artitisque RabbitKnight</li>
      <li>Préparation scénario jeu de rôle Cyberpunk</li>
  </ul>
}

function App() {
  const DATE = new Date()

  return (
    <>
      <h1>My Todo List</h1>
      <h2>{DATE.toLocaleString()}</h2>
      <ToDo />
    </>
  )
}

export default App
