import { useState } from 'react';
import { View, Text, Button } from 'react-native';

export default function App() {
  const [n, setN] = useState(0);
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 24 }}>Нажатий: {n}</Text>
      <Button title="Нажми" onPress={() => setN(n + 1)} />
    </View>
  );
}
