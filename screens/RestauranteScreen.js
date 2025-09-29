import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';

export default function RestauranteScreen({ route }) {
  const { restaurante } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.nome}>{restaurante.nome}</Text>
      <Text style={styles.endereco}>{restaurante.endereco}</Text>

      <Text style={styles.tituloCardapio}> Cardápio:</Text>
      <FlatList
        data={restaurante.cardapio} 
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.itemNome}>{item.nome}</Text>
            <Text style={styles.itemPreco}>R$ {item.preco}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  nome: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  endereco: {
    fontSize: 16,
    marginBottom: 20,
    color: '#555',
  },
  tituloCardapio: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  item: {
    padding: 15,
    marginVertical: 5,
    backgroundColor: '#4CAF50',
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  itemNome: {
    color: '#fff',
    fontSize: 16,
  },
  itemPreco: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
