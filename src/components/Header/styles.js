import styled from 'styled-components';

export const Container = styled.div`
  width: 100%;
  max-width: 80%;
  height: 47px;

  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 0 auto;
`;

export const Row = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
`;

export const Wrapper = styled.div`
  background-color: #151515;
  width: 100%;
  height: 47px;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const Menu = styled.a`
  font-style: normal;
  font-size: 12px;
  line-height: 25px;
  color: #FFFFFF;
  margin-right: 12px;
  text-decoration: none;
`;

export const MenuRight = styled.a`
  font-style: normal;
  font-size: 12px;
  line-height: 25px;
  color: #FFFFFF;
  margin-right: 12px;
  text-decoration: none;
  cursor: pointer;
`;