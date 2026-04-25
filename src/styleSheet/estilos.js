import { StyleSheet } from "react-native";

const estilos = StyleSheet.create({
    fundo:{
        flex:1, marginTop:30,
        alignItems:'center', justifyContent:'space-around'
    },
    cabecalho:{
        backgroundColor:'gray', flex:0.4, width:'60%',
        borderBottomLeftRadius:5, borderBottomRightRadius:5,
        marginHorizontal:5, alignItems:'center', justifyContent:'center'
    },
    conteudo:{
        flex:0.5,
        justifyContent:'space-around', alignItems:'center'
    },
    titulo:{
        fontSize:50, color:'red', textAlign:'center'
    },
    subtitulo:{
        marginVertical:30, fontSize:20, fontWeight:'bold', color:'black'
    }
});

export {estilos};