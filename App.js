import React from "react";
import { View, Text } from "react-native";
import Cabecalho from "./src/Cabecalho";
import Corpo from "./src/Corpo";
import { estilos } from "./src/styleSheet/estilos";

function App(){
  return(
    <View style={estilos.fundo}>
      <Cabecalho />
      <Corpo /> 
    </View>
  )
}

export default App;