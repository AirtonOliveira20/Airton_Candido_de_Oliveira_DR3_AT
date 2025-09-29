
import { StyleSheet, View } from 'react-native';

import MapView, { Marker } from 'react-native-maps'; 

import { RESTAURANTES_RJ, REGIAO_CENTRO_RJ } from '../infra/restaurantes';


export default function MapaScreen({navigation}) {
        
return(
 <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={REGIAO_CENTRO_RJ}
      >
       {RESTAURANTES_RJ.map(restaurante => (
          <Marker
              key={restaurante.id}
              coordinate={{ latitude: restaurante.lat, longitude: restaurante.lon }}
              title={restaurante.nome}
              description="Toque para ver mais detalhes"
              onPress={() =>
              navigation.navigate('Restaurante', { restaurante })
  }
/>
        ))}
        
      </MapView>
    </View>
      );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width: '100%',
    height: '100%',
   
  },
});