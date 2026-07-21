import styled from 'styled-components';

export const InputContainer = styled.div`
  width: 100%;
  max-width: 275px;
  height: 30px;
  border-bottom: 1px solid #3B3450;

  display: flex;
  align-items: center;
  margin-bottom: 20px;
`;

export const IconContainer = styled.div`
  margin-right: 10px;
  color: #8647AD;
`;

export const InputText = styled.input`
  background: transparent;
  color: #FFFFFF;
  flex: 1;
  border: 0;
  height: 30px;
  font-size: 14px;
  outline: none;
`;

export const ErrorText = styled.p`
  color: #FF0000;
  font-size: 12px;
  margin-top: -15px;
  margin-bottom: 10px;
`;