import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>MI AGENDA PERSONAL</Text>
      <Text>¡POR JUAN ALVARADO!</Text>
      <Button title="CLASES"
        onPress={() => Alert.alert('Matemáticas', 'Física')} />
      <Button title="ACTIVIDADES"
        onPress={() => Alert.alert('Insumo 1', 'Taller ejercicios')} />
      <Button title="RECORDATORIOS"
        onPress={() => Alert.alert('Sacar la basura', 'Vender empanadas')} />
    </View>
  );
}
