import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>La UNIDAD EDUCATIVA TÉCNICO SALESIANO</Text>
      <Text>¡BIENVENIDO A MI COLEGIO!</Text>
      <Button title="Ofertas Académicas"
        onPress={() => Alert.alert('Academicas', '53645$')} />
      <Button title="Horarios"
        onPress={() => Alert.alert('Horarios', '1 am - 10 pm')} />
      <Button title="Contactos"
        onPress={() => Alert.alert('Contactos', '097654218 -500')} />
    </View>
  );
}
