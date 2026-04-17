import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import styles from './HomeStyle';
import  Rodape  from '../../components/rodape/Rodape'; /* 2 pontos saio da pasta| 1 ponto estou na pasta  */
import {Logo} from '../../components/logo/Logo'; /* Coloca chaves quando não tem default na funcao de exportação  */

export default function Home() {
  return (
    <View style={styles.appContainer}>
      <View style={styles.logoContainer}>
        <Logo />
      </View>
      <View style={styles.entradaContainer} >
         <Text>Meu primeiro componente!</Text>
         <Text>Versão 2.0</Text>
      </View>
      <StatusBar style="auto" />
    </View>
  );
}
