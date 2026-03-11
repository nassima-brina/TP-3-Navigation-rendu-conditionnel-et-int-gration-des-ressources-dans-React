 # TP 3 — Navigation, rendu conditionnel et intégration des ressources dans React

## 📚 Cours
Développement Front-End moderne avec React

---

## Contexte
#### Ce TP s'inscrit dans le cadre du cours Développement Front-End moderne avec React. Il constitue la troisième mise en pratique des concepts de React, en abordant la navigation entre pages, le rendu conditionnel et l'intégration de ressources multimédias.
#### L'objectif est de mettre en place une navigation fluide avec React Router, d'afficher des éléments de manière conditionnelle, d'itérer sur des tableaux avec map(), et d'intégrer des images et des fichiers audio dans une application React.

---

## Objectifs

#### - Mettre en place la navigation avec React Router
#### - Utiliser le rendu conditionnel avec les opérateurs ternaires et logiques
#### - Itérer sur des tableaux avec map()
#### - Intégrer des images, des médias et des styles CSS

---

## Technologies utilisées

#### - React 18
#### - JavaScript 
#### - JSX
#### - React Router DOM
#### - CSS

---

## 📁 Structure du projet

<img width="1142" height="932" alt="image" src="https://github.com/user-attachments/assets/d4ed981e-bb19-4996-874a-3681e7ac95d2" />


---

## Installation et lancement
#### - Cloner le projet :
git clone https://github.com/nassima-brina/TP-3-Navigation-rendu-conditionnel-et-int-gration-des-ressources-dans-React/tree/main

#### - Entrer dans le dossier :
cd tp-navigation

#### - Installer les dépendances :
npm install

#### - Installer React Router :
npm install react-router-dom

#### - Lancer le serveur de développement :
npm start


#### L'application s'ouvre sur : [http://localhost:3000](http://localhost:3000)

---

## Composants créés

### Accueil.js
Page d'accueil qui affiche le logo, le lecteur audio, la liste des tâches et la galerie d'images.

### Apropos.js
Page simple affichant une description du site.

### Contact.js
Page de contact affichant un email et un numéro de téléphone.

### Connexion.js
Composant avec rendu conditionnel qui affiche "Connecté" ou "Déconnecté" selon l'état, avec un bouton pour basculer entre les deux états.

### ListeTaches.js
Composant qui affiche dynamiquement une liste de tâches avec map().

### ListeCourses.js
Composant qui reçoit un tableau en props et l'affiche sous forme de liste avec map().

### Notifications.js
Composant qui affiche un message uniquement si le nombre de notifications est supérieur à 0, en utilisant l'opérateur logique &&.

### Logo.js
Composant qui affiche le logo du site importé depuis src/.

### LecteurAudio.js
Composant qui intègre un lecteur audio natif avec un fichier audio.mp3 importé depuis src/.

### Galerie.js
Composant qui affiche trois images importées depuis src/ côte à côte.

---

## Aperçu de l'application

<img width="1553" height="967" alt="image" src="https://github.com/user-attachments/assets/16a68fd8-703b-42ec-9b7a-79b587cfb3b7" />

<img width="1532" height="963" alt="image" src="https://github.com/user-attachments/assets/859b62c8-9dae-430c-8a02-5b8f9464804a" />

<img width="1567" height="955" alt="image" src="https://github.com/user-attachments/assets/f1e9ae2b-9faf-4890-937f-008e0cdad76c" />

<img width="1553" height="937" alt="image" src="https://github.com/user-attachments/assets/02addac2-2f65-4cf8-bd1d-aeb94d1412bf" />

#### L'application affiche :
#### - Une barre de navigation avec 3 liens (Accueil, À propos, Contact)
#### - Un composant de connexion avec rendu conditionnel
#### - Un système de notifications dynamique
#### - Une liste de courses
#### - Une page d'accueil avec logo, lecteur audio, liste de tâches et galerie d'images
#### - Une page À propos
#### - Une page Contact avec coordonnées

---

## Conclusion

#### Ce troisième TP m'a permis de comprendre et d'appliquer des notions essentielles de React :

#### - La mise en place d'une navigation fluide entre pages avec React Router sans rechargement du navigateur
#### - L'utilisation du rendu conditionnel avec les opérateurs ternaires ? :et logique &&
#### - La génération de listes dynamiques avec map()**
#### - L'intégration de ressources multimédias(images, audio) comme modules JavaScript
#### - L'application de styles CSS pour structurer et embellir l'interface


























