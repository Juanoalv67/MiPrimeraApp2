import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>ALVAAPP</Text>
      <Text>Menú principal</Text>
      <Button title="Soy Alvarado, y estos son mis cursos"
        onPress={() => Alert.alert('Cursos', 'Aquí estarán tus cursos')} />
      <Button title="Tareas buenas"
        onPress={() => Alert.alert('Tareas', 'Aquí estarán tus tareas')} />
      <Button title="Perfil vamos"
        onPress={() => Alert.alert('Perfil', 'Aquí estará tu perfil')} />
    </View>
  );
}
