import React from 'react';
import logo from '../../assets/logo.png'; // ajuste a extensão (.png/.svg) se necessário
import { Button } from '../Button';
import { Container, Wrapper, Row, Menu, MenuRight } from './styles';

export const Header = () => {
  return (
    <Wrapper>
      <Container>
        <Row>
          <img src={logo} alt="Logo da DIO" style={{ height: '25px', marginRight: '20px' }} />
          <Menu href="#">Live Code</Menu>
          <Menu href="#">Global</Menu>
        </Row>
        <Row>
          <MenuRight href="#">Home</MenuRight>
          <Button title="Entrar" />
          <Button title="Cadastrar" />
        </Row>
      </Container>
    </Wrapper>
  );
};