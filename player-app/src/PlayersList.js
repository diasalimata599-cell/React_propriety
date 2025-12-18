import React from 'react';
import Player from './Player';
import joueurs from './joueurs';
import { Row, Col, Container } from 'react-bootstrap';

const PlayersList = () => {
  return (
    <Container>
      <h2 className="my-4">Liste des Joueurs</h2>
      <Row>
        {joueurs.map((joueur, index) => (
          <Col key={index} md={3}>
            <Player {...joueur} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default PlayersList;