import React from "react";
import styled from "styled-components";

const Card = ({ country }) => {
  return (
    <Container>
      <h1>
        <span>Countries:</span> {country.name.common}
      </h1>
      <h2>
        <span>Capital: </span>
        {country.capital[0]}
      </h2>
      <h3>
        <span>Region: </span>
        {country.region}
      </h3>
      <h3>
        <span>Official: </span>
        {country.name.official}
      </h3>
    </Container>
  );
};

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 400px;
  height: 400px;

  h1,
  h2,
  h3 {
    padding: 5px 0;
  }

  @media (min-width: 0) and (max-width: 400px) {
    h1 {
      font-size: 1.5rem;
    }
    h2 {
      font-size: 1.4rem;
    }
    h3 {
      font-size: 1rem;
    }
  }
`;

export default Card;
