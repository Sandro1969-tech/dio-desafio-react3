import React from 'react';
import { ButtonContainer } from './styles';

export const Button = ({ title, variant = "primary", onClick, type = "button" }) => {
  return (
    <ButtonContainer variant={variant} onClick={onClick} type={type}>
      {title}
    </ButtonContainer>
  );
};