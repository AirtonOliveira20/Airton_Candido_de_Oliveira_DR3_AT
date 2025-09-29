import { View, Text, FlatList, StyleSheet, Button } from 'react-native';

export default function ListaProdutos({ route, addToCart, navigation }) {
  const { produtos, nomeCategoria } = route.params;

  return (
    <View style={{ flex: 1, padding: 10 }}>
      <Text style={styles.titulo}>{nomeCategoria}</Text>
      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.texto}>{item.nome}</Text>
            <Button color="#4CAF50"  title="Adicionar ao carrinho" onPress={() => addToCart(item)} />
          </View>
        )}
        
      />

      <Button
          title="Ir para o carrinho"
          onPress={() => navigation.navigate('Carrinho')}
        />
    </View>
  );
}

const styles = StyleSheet.create({
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  item: {
    padding: 15,
    marginVertical: 5,
    backgroundColor: '#FF2C2C',
    borderRadius: 10,
    alignItems: 'center',
  },
  texto: {
    color: '#fff',
    fontSize: 18,
  },
});
