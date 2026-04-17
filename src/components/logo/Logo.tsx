import React from 'react';
import { View, Image, Text } from 'react-native';
import { styles } from './LogoStyle';

let imagem = require('../../../assets/password.png'); /* ../ para cada pasta que eu saio */

export function Logo() { /*Componente de React começa com letra maiúscula */
  return (
    <View style = {{alignItems: 'center'}}>
        <Image source = {imagem} style= {styles.logo}/>
        <Text style = {styles.titulo}>Gerador de senhas</Text>
    </View>
  );
}