import React from 'react';
import { View, Text, Image } from 'react-native';
import { estilos } from './styleSheet/estilos';

function Cabecalho(){
    let img_logo = require('../img/marquinhos.jpg');
    return(
        <View style={estilos.cabecalho}>
            <Image source={img_logo}
                style={{width:300, height:200, resizeMode:"contain",
                borderWidth:3, marginTop:20}} />
            <Text style={estilos.subtitulo}>Vinicius e Vinicius com marquinhos </Text>
        </View>
    );
}

export default Cabecalho;