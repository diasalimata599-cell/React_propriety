import React from "react";
import { Card, Button } from "react-bootstrap";

const Player = ({ nom, equipe, nationalité, numero, age, image }) => {
  return (
    <Card
      style={{
        width: "16rem",
        margin: "10px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        borderRadius: "15px",
        overflow: "hidden"
      }}
    >
      <Card.Img
        variant="top"
        src={image}
        alt={nom}
        style={{
          height: "220px",
          objectFit: "cover",
          objectPosition: "top"
        }}
      />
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

Player.defaultProps = {
  nom: "Joueur inconnu",
  equipe: "Aucune équipe",
  nationalité: "Inconnue",
  numero: 0,
  age: 0,
  image: "https://via.placeholder.com/150"
};

export default Player;
