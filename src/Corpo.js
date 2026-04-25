import React, { useState } from "react";
import { View, Text, TouchableHighlight } from "react-native";
import { estilos } from "./styleSheet/estilos";

function Conteudo() {

  const [corFundo, setCorFundo] = useState("white");
  const [enunciado, setEnunciado] = useState("Clique no botão para ver a mágica");
  const [descricao, setDescricao] = useState("Assim tu consegue ver");

  function alteraState() {
    setCorFundo(corFundo === "white" ? "black" : "white");
    setDescricao("Deu certinho parceiro");
  }

  return(
    <View style={[estilos.conteudo, { backgroundColor: corFundo }]}>
      <Text style={estilos.titulo}>Aula sexta</Text>
      <Text>{enunciado}</Text>

      <TouchableHighlight
        onPress={alteraState}
        style={{ backgroundColor: 'darkred', padding: 20, borderRadius: 25 }}
      >
        <Text style={{ color: 'white', fontWeight: 'bold' }}>
          Clique pra ver a mágica 
        </Text>
      </TouchableHighlight>

      <Text>{descricao}</Text>
    </View>
  );
}

export default Conteudo;