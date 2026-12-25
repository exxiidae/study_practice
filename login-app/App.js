import { useEffect, useState } from 'react';
import { View, Text, TextInput, Button, Alert, StyleSheet, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Home from './Home';

// Alert.alert не работает в вебе
const show = (text) => (Platform.OS === 'web' ? window.alert(text) : Alert.alert(text));

export default function App() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [user, setUser] = useState(null);

  useEffect(() => {
    AsyncStorage.getItem('session').then(setUser);
  }, []);

  // Учебная замена сервера: пользователи хранятся на устройстве
  async function submit(isSignup) {
    const name = username.trim();
    if (!name || password.length < 6) return show('Введите логин и пароль от 6 символов');
    const users = JSON.parse((await AsyncStorage.getItem('users')) || '{}');
    const exists = Object.prototype.hasOwnProperty.call(users, name);
    if (isSignup && exists) return show('Такой пользователь уже есть');
    if (!isSignup && (!exists || users[name] !== password)) return show('Неверный логин или пароль');
    if (isSignup) {
      users[name] = password;
      await AsyncStorage.setItem('users', JSON.stringify(users));
    }
    await AsyncStorage.setItem('session', name);
    setPassword('');
    setUser(name);
  }

  async function logout() {
    await AsyncStorage.removeItem('session');
    setUser(null);
  }

  if (user) return <Home user={user} onLogout={logout} />;

  return (
    <View style={styles.screen}>
      <TextInput style={styles.input} placeholder="Логин" autoCapitalize="none"
        value={username} onChangeText={setUsername} />
      <TextInput style={styles.input} placeholder="Пароль" secureTextEntry
        value={password} onChangeText={setPassword} />
      <Button title="Регистрация" onPress={() => submit(true)} />
      <View style={{ height: 8 }} />
      <Button title="Вход" onPress={() => submit(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, justifyContent: 'center', padding: 24 },
  input: { borderWidth: 1, borderRadius: 6, padding: 10, marginBottom: 12 },
});
