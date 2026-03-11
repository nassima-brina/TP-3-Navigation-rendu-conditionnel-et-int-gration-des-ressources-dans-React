import ListeTaches from './ListeTaches';
import Logo from './Logo';
import LecteurAudio from './LecteurAudio';
import Galerie from './Galerie';
function Accueil() {
  return (
    <div>
      <h2>Page d’accueil</h2>
      <Logo />
      <LecteurAudio />
      <ListeTaches />
       <Galerie />
    </div>
  );
}

export default Accueil;