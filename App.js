import React, { useState } from 'react'; 

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import * as Notifications from 'expo-notifications';
import { useEffect } from 'react';


import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';
import PerfilScreen from './screens/PerfilScreen';
import ListaProdutos from './screens/ListaProdutos'; 
import ConfigScreen from './screens/ConfigScreen';
import CarrinhoScreen from './screens/CarrinhoScreen';
import MapaScreen from './screens/MapaScreen';
import RestauranteScreen from './screens/RestauranteScreen';
import CheckoutScreen from './screens/CheckoutScreen';

import Icon from 'react-native-vector-icons/FontAwesome'; 

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();
 


function Menu01() {
  const [cart, setCart] = useState([]);

  const addToCart = (produto) => {
    setCart((prev) => {
      const existente = prev.find((p) => p.id === produto.id);
      if (existente) {
        return prev.map((p) =>
          p.id === produto.id ? { ...p, quantidade: p.quantidade + 1 } : p
        );
      }
      return [...prev, { ...produto, quantidade: 1, preco: 10 }]; 
    });
  };
    return (
        <Stack.Navigator 
            initialRouteName="Categorias"
            screenOptions={{ 
                headerStyle: { backgroundColor: '#FF2C2C' }, 
                headerTintColor: '#fff', 
                headerBackTitleVisible: false 
              }}
            >
            <Stack.Screen
              name="Categorias"
              options={{ title: 'Escolha uma Categoria' }}
           >
             {(props) => <HomeScreen {...props} />}
           </Stack.Screen>
            <Stack.Screen
              name="Produtos"
              options={({ route }) => ({ title: route.params.nomeCategoria })}
            >
              {(props) => <ListaProdutos {...props} addToCart={addToCart} />}
          </Stack.Screen>
             <Stack.Screen
              name="Carrinho"
              options={{ title: 'Meu Carrinho' }}
            >
             {(props) => <CarrinhoScreen {...props} cart={cart} />}
           </Stack.Screen>
            <Stack.Screen
              name="Mapa"
              component={MapaScreen}
              options={{ title: 'Mapa de Restaurantes' }}
            />

            <Stack.Screen
              name="Restaurante"
              component={RestauranteScreen}
              options={{ title: 'Detalhes do Restaurante' }}
              />
            <Stack.Screen
              name="Checkout"
              component={CheckoutScreen}
              options={{ title: 'Checkout' }}
              
              />
              </Stack.Navigator>
    );
}

function Menu02() {
    return (
        <Tab.Navigator
            screenOptions={{
                tabBarActiveTintColor: '#FF2C2C',
                tabBarInactiveTintColor: 'gray',
                headerShown: false,
            }}
        >
            <Tab.Screen 
                name="HomeTab" 
                component={Menu01} 
                options={{
                    title: 'Início',
                    tabBarIcon: ({ color, size }) => (
                        <Icon name="cutlery" size={size} color={color} />
                    )
                }}
            />
            <Tab.Screen 
                name="PerfilTab" 
                component={PerfilScreen}
                options={{
                    title: 'Perfil',
                    tabBarIcon: ({ color, size }) => (
                        <Icon name="user" size={size} color={color} />
                    )
                }}
            />
            <Tab.Screen 
                name="Config" 
                component={ConfigScreen}
                options={{
                    title: 'Config',
                    tabBarIcon: ({ color, size }) => (
                        <Icon name="cog" size={size} color={color} />
                    )
                }}
            />
         
        </Tab.Navigator>
    );
}

export default function App() {

   useEffect(() => {

    const registerNotifications = async () => {
      const { status } = await Notifications.requestPermissionsAsync();
      if (status !== 'granted') {
        alert('Permissão para notificações não concedida!');
      }
    };

    registerNotifications();


    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
      }),
    });
  }, []);
  
    return (
        <NavigationContainer>
            <Stack.Navigator 
                initialRouteName='Login'
                screenOptions={{ headerShown: false }} 
            >
                
                <Stack.Screen name='Login' component={LoginScreen} />
                
                
                <Stack.Screen name='Fluxo' component={Menu02} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}