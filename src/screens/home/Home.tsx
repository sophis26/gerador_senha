import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import styles from './HomeStyle';
import  Rodape  from '../../components/rodape/Rodape'; /* 2 pontos saio da pasta| 1 ponto estou na pasta  */

export default function Home() {
  return (
    <View style={styles.container}>
      <Text>Meu primeiro componente!</Text>
      <StatusBar style="auto" />
      <Rodape />
    </View>
  );
}
