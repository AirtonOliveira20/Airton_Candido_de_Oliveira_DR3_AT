import { View, Text, FlatList, StyleSheet, Button } from 'react-native';

export default function CarrinhoScreen({ cart, navigation }) {
  const total = cart.reduce(
    (soma, item) => soma + item.quantidade * item.preco,
    0
  );

  return (
    <View style={{ flex: 1, padding: 10 }}>
      <Text style={styles.titulo}>Meu Carrinho</Text>

      <FlatList
        data={cart}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.texto}>
              {item.nome} x{item.quantidade} — R$ {item.quantidade * item.preco}
            </Text>
          </View>
        )}
      />

      <Text style={styles.total}>Total: R$ {total}</Text>
      <Button
        title="Finalizar Compra"
        onPress={() => navigation.navigate('Checkout')}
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
    backgroundColor: '#FF9800',
    borderRadius: 10,
  },
  texto: {
    fontSize: 18,
    color: '#fff',
  },
  total: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 20,
    textAlign: 'center',
  },
});
