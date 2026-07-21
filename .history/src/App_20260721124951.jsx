import React from 'react';
import styled, { createGlobalStyle, css } from 'styled-components';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { MdEmail, MdLock, MdPerson } from 'react-icons/md';

// Tenta importar o logo da pasta assets. Caso a extensão seja diferente, ajuste aqui (.svg / .png)
import logoDio from './assets/logo.png';

/* ==========================================================================
   1. ESTILOS GLOBAIS
   ========================================================================== */
const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Open Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
  }

  body {
    background-color: #1E192C;
    color: #FFFFFF;
  }
`;

/* ==========================================================================
   2. SCHEMA DE VALIDAÇÃO (YUP)
   ========================================================================== */
const schema = yup.object({
  nome: yup
    .string()
    .required('Nome completo é obrigatório')
    .min(3, 'O nome deve ter no mínimo 3 caracteres'),
  email: yup
    .string()
    .email('E-mail inválido')
    .required('E-mail é obrigatório'),
  senha: yup
    .string()
    .min(6, 'A senha deve ter no mínimo 6 caracteres')
    .required('Senha é obrigatória'),
}).required();

/* ==========================================================================
   3. COMPONENTES ESTILIZADOS
   ========================================================================== */

// Header Styles
const HeaderWrapper = styled.header`
  background-color: #151515;
  width: 100%;
  height: 47px;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const HeaderContainer = styled.div`
  width: 100%;
  max-width: 80%;
  height: 47px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 0 auto;
`;

const HeaderRow = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
`;

const HeaderMenu = styled.a`
  font-size: 14px;
  color: #FFFFFF;
  margin-right: 12px;
  text-decoration: none;
  cursor: pointer;
  &:hover {
    opacity: 0.8;
  }
`;

// Button Component & Styles
const ButtonContainer = styled.button`
  background: #565656;
  border-radius: 22px;
  position: relative;
  color: #FFFFFF;
  padding: 4px 16px;
  min-width: 120px;
  width: 100%;
  border: none;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease-in-out;

  &:hover {
    opacity: 0.85;
  }

  ${({ $variant }) => $variant !== "primary" && css`
    min-width: 167px;
    height: 35px;
    background: #E4105D;

    &::after {
      content: '';
      position: absolute;
      border: 1px solid #E4105D;
      top: -5px;
      left: -6px;
      width: calc(100% + 10px);
      height: calc(100% + 10px);
      border-radius: 22px;
    }
  `}
`;

const Button = ({ title, variant = "primary", onClick, type = "button" }) => (
  <ButtonContainer $variant={variant} onClick={onClick} type={type}>
    {title}
  </ButtonContainer>
);

// Input Component & Styles
const InputWrapper = styled.div`
  width: 100%;
  max-width: 300px;
  margin-bottom: 20px;
`;

const InputContainer = styled.div`
  width: 100%;
  height: 35px;
  border-bottom: 1px solid #3B3450;
  display: flex;
  align-items: center;
`;

const IconContainer = styled.div`
  margin-right: 10px;
  color: #8647AD;
  display: flex;
  align-items: center;
  font-size: 18px;
`;

const InputText = styled.input`
  background: transparent;
  color: #FFFFFF;
  flex: 1;
  border: 0;
  height: 30px;
  font-size: 14px;
  outline: none;

  &::placeholder {
    color: #565656;
  }
`;

const ErrorText = styled.p`
  color: #FF5555;
  font-size: 12px;
  margin-top: 5px;
`;

const Input = ({ leftIcon, name, control, errorMessage, ...rest }) => (
  <InputWrapper>
    <InputContainer>
      {leftIcon && <IconContainer>{leftIcon}</IconContainer>}
      <Controller
        name={name}
        control={control}
        render={({ field }) => <InputText {...field} {...rest} />}
      />
    </InputContainer>
    {errorMessage && <ErrorText>{errorMessage}</ErrorText>}
  </InputWrapper>
);

// Layout Main Container (SignUp Page)
const MainContainer = styled.main`
  width: 100%;
  max-width: 80%;
  margin: 0 auto;
  margin-top: 80px;

  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: flex-start;
  gap: 40px;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
  }
`;

const Column = styled.div`
  flex: 1;
`;

const Title = styled.h2`
  font-weight: 700;
  font-size: 32px;
  width: 380px;
  margin-bottom: 20px;
  line-height: 44px;
  color: #FFFFFF;
`;

const TitleSignUp = styled.p`
  font-weight: 700;
  font-size: 32px;
  line-height: 44px;
  margin-bottom: 8px;
`;

const SubtitleSignUp = styled.p`
  font-weight: 400;
  font-size: 18px;
  line-height: 25px;
  margin-bottom: 35px;
  color: #A0A0A0;
`;

const TermText = styled.p`
  font-size: 14px;
  line-height: 19px;
  color: #FFFFFF;
  margin-top: 27px;
  max-width: 300px;
`;

const LoginText = styled.p`
  font-size: 14px;
  line-height: 19px;
  color: #FFFFFF;
  margin-top: 15px;
  font-weight: 700;

  span {
    color: #23DD7A;
    cursor: pointer;
    margin-left: 5px;
    &:hover {
      text-decoration: underline;
    }
  }
`;

/* ==========================================================================
   4. COMPONENTE PRINCIPAL (APP / SIGNUP)
   ========================================================================== */
export default function App() {
  const {
    control,
    handleSubmit,
    formState: { errors, isValid }
  } = useForm({
    resolver: yupResolver(schema),
    mode: 'onChange',
    defaultValues: {
      nome: '',
      email: '',
      senha: ''
    }
  });

  const onSubmit = (data) => {
    console.log('Dados do formulário submetidos com sucesso:', data);
    alert(`Cadastro realizado com sucesso!\nBem-vindo(a), ${data.nome}!`);
  };

  return (
    <>
      <GlobalStyle />
      
      {/* Cabeçalho */}
      <HeaderWrapper>
        <HeaderContainer>
          <HeaderRow>
            <img 
              src={logoDio} 
              alt="Logo DIO" 
              style={{ height: '25px', marginRight: '20px' }}
              onError={(e) => {
                // Fallback caso a imagem não seja encontrada na pasta
                e.target.style.display = 'none';
              }} 
            />
          </HeaderRow>
          <HeaderRow>
            <HeaderMenu href="#">Home</HeaderMenu>
            <div style={{ display: 'flex', gap: '10px' }}>
              <Button title="Entrar" />
              <Button title="Cadastrar" />
            </div>
          </HeaderRow>
        </HeaderContainer>
      </HeaderWrapper>

      {/* Conteúdo Principal */}
      <MainContainer>
        <Column>
          <Title>
            A plataforma para você aprender com experts, dominar as principais tecnologias e entrar mais rápido nas empresas mais desejadas.
          </Title>
        </Column>

        <Column>
          <TitleSignUp>Comece agora grátis</TitleSignUp>
          <SubtitleSignUp>Crie sua conta e make the change._</SubtitleSignUp>

          <form onSubmit={handleSubmit(onSubmit)}>
            <Input
              name="nome"
              placeholder="Nome completo"
              leftIcon={<MdPerson />}
              control={control}
              errorMessage={errors?.nome?.message}
            />
            <Input
              name="email"
              placeholder="E-mail"
              type="email"
              leftIcon={<MdEmail />}
              control={control}
              errorMessage={errors?.email?.message}
            />
            <Input
              name="senha"
              placeholder="Senha"
              type="password"
              leftIcon={<MdLock />}
              control={control}
              errorMessage={errors?.senha?.message}
            />

            <div style={{ maxWidth: '300px', marginTop: '10px' }}>
              <Button 
                title="Criar minha conta grátis" 
                variant="secondary" 
                type="submit" 
              />
            </div>
          </form>

          <TermText>
            Ao clicar em "criar minha conta grátis", declaro que aceito as Políticas de Privacidade e os Termos de Uso da DIO.
          </TermText>

          <LoginText>
            Já tenho conta. <span>Fazer login</span>
          </LoginText>
        </Column>
      </MainContainer>
    </>
  );
}
```eof

### O que este código faz:
1. **Validação em tempo real:** O **Yup** junto com o **React Hook Form** valida os campos de nome, e-mail e senha exibindo as mensagens de erro em vermelho abaixo de cada input.
2. **Design Fiel à DIO:** Mantém o tema escuro (`#1E192C`), botões em rosa/cinza e a disposição da tela de cadastro.
3. **Ícones Integrados:** Utiliza os ícones do `react-icons` (`MdPerson`, `MdEmail`, `MdLock`).

Para ver a tela funcionando, salve o arquivo e certifique-se de que o comando `npm run dev` esteja rodando no terminal! Se precisar ajustar alguma parte do layout ou das validações, me avise.