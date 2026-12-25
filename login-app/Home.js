import { View, Text, Button } from 'react-native';

export default function Home({ user, onLogout }) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 24, marginBottom: 16 }}>Привет, {user}!</Text>
      <Button title="Выйти" onPress={onLogout} />
    </View>
  );
}
