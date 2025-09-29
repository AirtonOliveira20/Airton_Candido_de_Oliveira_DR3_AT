import { FlatList, View, Text, StyleSheet, TouchableOpacity, Button } from 'react-native';


export default function HomeScreen({navigation, route}) {


const DATA = [
 { 
    id: "1", 
    nome: "Lanches", 
    produtos: [
      { id: "p1", nome: "Hambúrguer" },
      { id: "p2", nome: "Batata Frita" },
      { id: "p3", nome: "Sanduíche Natural" },
    ] 
  },
  { 
    id: "2", 
    nome: "Bebidas", 
    produtos: [
      { id: "p4", nome: "Suco" },
      { id: "p5", nome: "Refrigerante" },
      { id: "p6", nome: "Água Mineral" },
    ] 
  },
  { 
    id: "3", 
    nome: "Sobremesas", 
    produtos: [
      { id: "p7", nome: "Pudim" },
      { id: "p8", nome: "Bolo de Chocolate" },
      { id: "p9", nome: "Sorvete" },
    ] 
  },
];

 const handleCategoriaPress = (categoria) => {
   console.log(categoria);
    navigation.navigate('Produtos', { produtos: categoria.produtos, nomeCategoria: categoria.nome });
    
  };



  return (

    <View style={styles.mainContainer}>    
      
    <FlatList 
      data={DATA} 
      keyExtractor={item => item.id} 
      renderItem={({item}) => (
      <TouchableOpacity onPress={() => handleCategoriaPress(item)}>
      <View style={styles.item}>
         <Text style={styles.texto}>{item.nome}</Text>
          
      </View>  
      </TouchableOpacity>
      )}
     />
      <Button
        title="Ver Mapa de Restaurantes"
        onPress={() => navigation.navigate('Mapa')}
      />
    </View>
 );

}
const styles = StyleSheet.create({
   mainContainer: {
        flex: 1, 
        padding: 10,
    },
  item: {
    marginTop: 10,
    paddingVertical: 20,
    marginBottom: 12,
    backgroundColor: "#FF2C2C",
    borderRadius: 12,
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000", 
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  texto: {
    fontSize: 18,
  },
});
