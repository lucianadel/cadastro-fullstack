import styled from "styled-components";

export const Container = styled.div`
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 24px;
`;

export const Card = styled.div`
  width: 100%;
  max-width: 360px;
  background: #fff;
  border-radius: 16px;
  padding: 24px;
`;

export const Title = styled.h1`
  font-size: 20px;
  margin: 0 0 8px;
  text-align: center;
`;

export const Text = styled.p`
  margin: 0;
  text-align: center;
  font-size: 14px;
  color: #444;
`;
