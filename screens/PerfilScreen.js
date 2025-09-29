import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';

export default function PerfilScreen({ route }) {
  const { nome, email } = route.params || {}; 

  return (
    <View style={styles.container}>
      
      <View style={styles.avatarContainer}>
        <Icon name="user-circle" size={100} color="#4CAF50" />
      </View>

     
      <Text style={styles.title}>Meu Perfil</Text>
      
      <View style={styles.infoCard}>
        <View style={styles.infoRow}>
          <Icon name="user" size={20} color="#757575" style={styles.icon} />
          <View>
            <Text style={styles.label}>Nome:</Text>
            <Text style={styles.value}>{nome}</Text>
          </View>
        </View>

        <View style={styles.infoRow}>
          <Icon name="envelope" size={20} color="#757575" style={styles.icon} />
          <View>
            <Text style={styles.label}>Email:</Text>
            <Text style={styles.value}>{email}</Text>
          </View>
        </View>
      </View>
      
      <Text style={styles.versionText}>App Versão 1.0.0</Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    paddingTop: 40,
  },
  avatarContainer: {
    marginBottom: 30,
    backgroundColor: '#E8F5E9',
    borderRadius: 60,
    padding: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
  infoCard: {
    width: '90%',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
  },
  icon: {
    marginRight: 15,
  },
  label: {
    fontSize: 14,
    color: '#757575',
    fontWeight: '500',
  },
  value: {
    fontSize: 18,
    color: '#333',
    fontWeight: '600',
    marginTop: 2,
  },
  versionText: {
    marginTop: 'auto',
    marginBottom: 20,
    fontSize: 12,
    color: '#AAA',
  }
});