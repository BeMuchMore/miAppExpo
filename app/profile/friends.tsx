import { View, Text, Button } from 'react-native';
import { Link } from 'expo-router';

export default function Friends() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      
      <Text style={{ fontSize: 20, marginBottom: 20 }}>
        Lista de amigos (Friends)
      </Text>

      <Link href="/" asChild>
        <Button title="Volver al inicio" />
      </Link>

    </View>
  );
}