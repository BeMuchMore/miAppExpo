import { View, Text, Button } from 'react-native';
import { Link } from 'expo-router';

export default function Index() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
      
      <Text style={{ fontSize: 18, textAlign: 'center', marginBottom: 20 }}>
        Expo es una herramienta que facilita el desarrollo de aplicaciones móviles
        usando React Native, permitiendo crear, probar y ejecutar apps de manera rápida
        sin configuraciones complicadas.
      </Text>

      <Link href="/home" asChild>
        <Button title="Ir a Home" />
      </Link>

      <Link href="/profile/friends" asChild>
        <Button title="Ir a Friends" />
      </Link>

    </View>
  );
}