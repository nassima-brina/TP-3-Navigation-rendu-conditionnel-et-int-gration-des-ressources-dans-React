// App.js
import './App.css';
import { Routes, Route, Link } from 'react-router-dom';
import Accueil from './Accueil';
import Apropos from './Apropos';
import Connexion from './Connexion';
import Contact from './Contact';
import Notifications from './Notifications';
import ListeCourses from './ListeCourses';

function App() {
  const courses = ['Pommes', 'Lait', 'Pain', 'Café'];

  return (
    <div className="App">
      <h1 className="titre">Mon Application React</h1>
      <nav>
        <Link to="/">Accueil</Link> |{" "}
        <Link to="/apropos">À propos</Link> |{" "}
        <Link to="/contact">Contact</Link>
      </nav>
      <Connexion />
      <Notifications />
      <ListeCourses elements={courses} />
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/apropos" element={<Apropos />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  );
}

export default App;