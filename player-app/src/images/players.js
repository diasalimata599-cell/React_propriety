import React from 'react';
import { Card, Button } from 'react-bootstrap';

const Player = ({ nom, equipe, nationalité, numero, age, image }) => {
  return (
    <Card style={{ width: '18rem', margin: '10px' }}>
      <Card.Img variant="top" src={image} alt={nom} />
      <Card.Body>
        <Card.Title>{nom}</Card.Title>
        <Card.Text>
          <strong>Équipe :</strong> {equipe} <br />
          <strong>Nationalité :</strong> {nationalité} <br />
          <strong>Numéro :</strong> {numero} <br />
          <strong>Âge :</strong> {age}
        </Card.Text>
        <Button variant="primary">En savoir plus</Button>
      </Card.Body>
    </Card>
  );
};

// Props par défaut
Player.defaultProps = {
  nom: "Joueur inconnu",
  equipe: "Aucune équipe",
  nationalité: "Inconnue",
  numero: 0,
  age: 0,
  image: "https://via.placeholder.com/150"
};

export default Player;