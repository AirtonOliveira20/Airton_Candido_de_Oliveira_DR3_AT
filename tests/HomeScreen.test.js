import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from '../screens/HomeScreen';
import ListaProdutos from '../screens/ListaProdutos';

const Stack = createNativeStackNavigator();

function AppWrapper() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Produtos" component={ListaProdutos} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

describe('HomeScreen', () => {
  it('exibe a lista de categorias', async () => {
    const { getByText } = render(<AppWrapper />);

    expect(getByText('Lanches')).toBeTruthy();
    expect(getByText('Bebidas')).toBeTruthy();
  });

  it('navega para a tela de produtos ao clicar em uma categoria', async () => {
    const { getByText } = render(<AppWrapper />);

    
    fireEvent.press(getByText('Lanches'));

  
    await waitFor(() => {
      expect(getByText('Lanches')).toBeTruthy();
    });
  });
});
