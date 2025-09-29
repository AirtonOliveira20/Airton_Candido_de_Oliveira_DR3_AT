import React, { useState } from "react";
import { View, Text, TextInput, Button, FlatList, Alert, StyleSheet, ScrollView } from "react-native";
import * as Notifications from 'expo-notifications';

export default function CheckoutScreen({ navigation }) {
  const [pedidoConfirmado, setPedidoConfirmado] = useState(false);

  const enviarNotificacao = async (mensagem) => {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: "Status do Pedido",
      body: mensagem,
      sound: true,
    },
    trigger: { seconds: 1 },
  });
};
  

  const DATA = [
 { 
    id: "1",
    nome: "Hambúrguer",
    preco: 25.90,
    quantidade: 2,
    restaurante: "Lanchonete do João",
    categoria: "Lanches",
  },
  {
    id: "2",
    nome: "Batata Frita",
    preco: 12.50,
    quantidade: 1,
    restaurante: "Lanchonete do João",
    categoria: "Acompanhamentos",
  },
  {
    id: "3",
    nome: "Refrigerante Lata",
    preco: 6.00,
    quantidade: 3,
    restaurante: "Lanchonete do João",
    categoria: "Bebidas",
  },
];
    const cart = DATA;

  const [nome, setNome] = useState("");
  const [endereco, setEndereco] = useState("");
  const [cidade, setCidade] = useState("");
  const [cep, setCep] = useState("");
  const [pagamento, setPagamento] = useState("Cartão de Crédito");

  const PAYMENT_METHODS = ["Cartão de Crédito", "Boleto", "Pix"];

  const calcularTotal = () => {
    return cart.reduce((total, item) => total + item.preco * item.quantidade, 0).toFixed(2);
  };

  const finalizarPedido = () => {
    if (!nome || !endereco || !cidade || !cep) {
      Alert.alert("Erro", "Preencha todos os campos obrigatórios!");
      return;
    }
     setPedidoConfirmado(true);

      enviarNotificacao("Seu pedido foi confirmado!");

 
    setTimeout(() => enviarNotificacao("Seu pedido está sendo preparado"), 5000);
    setTimeout(() => enviarNotificacao("Pedido a caminho"), 10000);


    setTimeout(() => {
    Alert.alert(
      "Pedido Finalizado",
      `Total: R$ ${calcularTotal()}\nMétodo de Pagamento: ${pagamento}`,
      [{ text: "OK", onPress: () => navigation.goBack() }]
    );
    setPedidoConfirmado(false); 
  }, 500);
};

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Revisar Pedido</Text>

      <FlatList
        data={DATA}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text>{item.nome} x {item.quantidade}</Text>
            <Text>R$ {(item.preco * item.quantidade).toFixed(2)}</Text>
          </View>
        )}
      />
      <Text style={styles.total}>Total: R$ {calcularTotal()}</Text>

      <Text style={styles.subtitle}>Endereço de Entrega</Text>
      <TextInput placeholder="Nome" value={nome} onChangeText={setNome} style={styles.input} />
      <TextInput placeholder="Endereço" value={endereco} onChangeText={setEndereco} style={styles.input} />
      <TextInput placeholder="Cidade" value={cidade} onChangeText={setCidade} style={styles.input} />
      <TextInput placeholder="CEP" value={cep} onChangeText={setCep} style={styles.input} keyboardType="numeric" />

      <Text style={styles.subtitle}>Método de Pagamento</Text>
      {PAYMENT_METHODS.map((method) => (
        <Button
          key={method}
          title={method}
          onPress={() => setPagamento(method)}
          color={pagamento === method ? "green" : "gray"}
        />
      ))}
      <View style={{ marginTop: 20 }}>
        <Button title={pedidoConfirmado ? "Pedido Confirmado!" : "Finalizar Pedido"}
        onPress={finalizarPedido}
        color={pedidoConfirmado ? "#4CAF50" : "#2196F3"} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    padding: 16, 
    backgroundColor: "#fff" 
    },

  title: { 
    fontSize: 22,
    fontWeight: "bold",
     marginBottom: 16 
     },
  subtitle: { 
    fontSize: 18, 
    fontWeight: "600", 
    marginTop: 20, 
    marginBottom: 8 
    },
  item: { 
    flexDirection: "row", 
    justifyContent: "space-between", 
    marginBottom: 8, 
    padding: 8, 
    backgroundColor: "#f2f2f2", 
    borderRadius: 5 
    },
  total: { 
    fontSize: 18, 
    fontWeight: "bold", 
    marginTop: 8 
    },
  input: { 
    borderWidth: 1, 
    borderColor: "#ccc", 
    padding: 10, borderRadius: 5, 
    marginBottom: 10 
    },
});
