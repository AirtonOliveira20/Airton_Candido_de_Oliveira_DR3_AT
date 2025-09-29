import {useState} from 'react';
import { Text, StyleSheet, TextInput, View, Button } from 'react-native';
import {authenticateUser} from '../infra/auth';

export default function LoginScreen({navigation }) {

  const [user, setUser] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleLogin = async() =>{
    setMessage('');
    try{
      const response = await authenticateUser(user, password);
      navigation.replace('Fluxo', {
          screen: 'PerfilTab',
          params: { nome: response.name, email: response.email }
      });

    } catch(error){
      setMessage(error.message);
    }
  };

  return(
    <View style={styles.container}>
      <Text style={styles.label}>Login:</Text>
      <TextInput 
        style={styles.input}
        placeholder='Usuário'
        value={user}
        onChangeText={setUser} 
        autoCapitalize='none'
      />

      <Text style={styles.label}>Senha:</Text>
      <TextInput 
        style={styles.input}
        placeholder='Senha'
        value={password}
        onChangeText={setPassword} 
        secureTextEntry
        autoCapitalize='none'
      />

      <Button title='Entrar' onPress={handleLogin} />
      {message ? <Text style={styles.message}>{message}</Text> : null}
    </View>
  )
}
const styles = StyleSheet.create({
  container: {flex: 1, justifyContent: 'center', padding: 16},
  label: {fontSize: 24, marginBottom: 8},
  input: {borderWidth: 1, borderColor: 'darkslategrey', padding: 8, borderRadius: 8,marginBottom: 8 },
  message: {color: 'red', fontSize: 24, textAlign: 'center', marginTop: 16}

})
