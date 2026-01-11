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
  font-size: 22px;
  margin: 0 0 16px;
  text-align: center;
`;

export const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 14px;
`;

export const Label = styled.label`
  font-size: 13px;
  color: #333;
`;

export const Input = styled.input`
  height: 44px;
  border-radius: 8px;
  border: 1px solid #d0d0d0;
  padding: 0 12px;
  font-size: 14px;
  outline: none;

  &:focus {
    border-color: #2f6fed;
  }
`;

export const ErrorText = styled.p`
  margin: 0 0 12px;
  font-size: 13px;
  color: #b00020;
`;

export const Button = styled.button`
  width: 100%;
  height: 44px;
  border: 0;
  border-radius: 10px;
  background: #2f6fed;
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
`;
