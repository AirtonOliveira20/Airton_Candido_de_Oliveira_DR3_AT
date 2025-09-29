import React, { useState } from 'react';
import { Switch } from 'react-native';
import styled, { ThemeProvider } from 'styled-components/native';
import { lightTheme, darkTheme } from '../styles/themes'; 

const Container = styled.View`
  flex: 1;
  padding: 20px;
  background-color: ${(props) => props.theme.background};
`;

const Titulo = styled.Text`
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 30px;
  text-align: center;
  color: ${(props) => props.theme.text};
`;

const LinhaConfiguracao = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding-vertical: 15px;
  border-bottom-width: 1px;
  border-bottom-color: ${(props) => props.theme.border};
`;

const Label = styled.Text`
  font-size: 18px;
  color: ${(props) => props.theme.text};
`;



const ConfiguracoesTema = () => {

  const [themeName, setThemeName] = useState('light');
  

  const currentTheme = themeName === 'light' ? lightTheme : darkTheme;


  const toggleTheme = () => {
    setThemeName(prevName => (prevName === 'light' ? 'dark' : 'light'));
  };

  return (

    <ThemeProvider theme={currentTheme}>
  <Container>
    <Titulo>Configurações de Tema</Titulo>
    <LinhaConfiguracao>
      <Label>Tema {themeName === 'light' ? 'Claro' : 'Escuro'}</Label>
      <Switch
        value={themeName === 'dark'}
        onValueChange={toggleTheme}
        trackColor={{ 
          false: currentTheme.switchTrack, 
          true: darkTheme.switchTrack
        }}
        thumbColor={currentTheme.text}
      />
    </LinhaConfiguracao>
  </Container>
</ThemeProvider>

  );
};

export default ConfiguracoesTema;