import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, ImageBackground } from 'react-native';

export default function App() {
  // Alterado de 'dadosPartida' para 'listaJogos'
  const listaJogos = [
    {
      "id": 1,
      "fase": "Fase de grupos",
      "grupo": "GRUPO A",
      "data_et": "2026-06-11",
      "hora_et": "15:00",
      "data_brasilia": "2026-06-11",
      "hora_brasilia": "16:00",
      "time_casa": "México",
      "sigla_casa": "MEX",
      "time_fora": "África do Sul",
      "sigla_fora": "RSA",
      "confronto": "México x África do Sul",
      "estadio": "Estádio Azteca",
      "cidade": "Cidade do México",
      "pais": "México"
    },
    {
      "id": 2,
      "fase": "Fase de grupos",
      "grupo": "GRUPO A",
      "data_et": "2026-06-11",
      "hora_et": "22:00",
      "data_brasilia": "2026-06-11",
      "hora_brasilia": "23:00",
      "time_casa": "Coreia do Sul",
      "sigla_casa": "KOR",
      "time_fora": "Tchéquia",
      "sigla_fora": "CZE",
      "confronto": "Coreia do Sul x Tchéquia",
      "estadio": "Estádio Akron",
      "cidade": "Guadalajara",
      "pais": "México"
    }
  ];

  return (
    <View style={estilos.telaPrincipal}>
      <ImageBackground 
        source={require('./assets/bg-overlay.png')} 
        resizeMode="cover"
        style={estilos.fundoImagem}
      >
        <View>
          <Image
            style={estilos.logotipo}
            source={require('./assets/unicopa.png')}
          />
        </View>
        <Text style={estilos.tituloPagina}>CALENDÁRIO</Text>

        <View style={estilos.cartaoJogo}>
          <Text style={estilos.dataDestaque}>{listaJogos[0].data_brasilia}</Text>

          {/* Jogo 1 */}
          <View style={estilos.cabecalhoPartida}>
            <Text style={estilos.textoGrupo}>{listaJogos[0].grupo}</Text>
            <Text style={estilos.textoConfronto}>{listaJogos[0].confronto}</Text>
          </View>

          <View style={estilos.areaPlacar}>
            <View style={estilos.blocoEquipe}>
              <Image source={require('./assets/mexico.png')} style={estilos.bandeira} />
              <Text style={estilos.siglaTime}>{listaJogos[0].sigla_casa}</Text>
            </View>

            <View style={estilos.blocoHorario}>
              <Text style={estilos.textoHora}>{listaJogos[0].hora_brasilia}</Text>
              <Text style={estilos.textoVersus}>VS</Text>
            </View>

            <View style={estilos.blocoEquipe}>
              <Text style={estilos.siglaTime}>{listaJogos[0].sigla_fora}</Text>
              <Image source={require('./assets/southafrica.png')} style={estilos.bandeira} />
            </View>
          </View>

          <View style={estilos.rodapeLocal}>
            <Text style={estilos.textoLocal}>{listaJogos[0].estadio}</Text>
            <Text style={estilos.textoLocal}>{listaJogos[0].cidade} * {listaJogos[0].pais}</Text>
          </View>

          {/* Jogo 2 */}
          <View style={estilos.cabecalhoPartida}>
            <Text style={estilos.textoGrupo}>{listaJogos[1].grupo}</Text>
            <Text style={estilos.textoConfronto}>{listaJogos[1].confronto}</Text>
          </View>

          <View style={estilos.areaPlacar}>
            <View style={estilos.blocoEquipe}>
              <Image source={require('./assets/south korea.png')} style={estilos.bandeira} />
              <Text style={estilos.siglaTime}>{listaJogos[1].sigla_casa}</Text>
            </View>

            <View style={estilos.blocoHorario}>
              <Text style={estilos.textoHora}>{listaJogos[1].hora_brasilia}</Text>
              <Text style={estilos.textoVersus}>VS</Text>
            </View>

            <View style={estilos.blocoEquipe}>
              <Text style={estilos.siglaTime}>{listaJogos[1].sigla_fora}</Text>
              <Image source={require('./assets/czech republic.png')} style={estilos.bandeira} />
            </View>
          </View>

          <View style={estilos.rodapeLocal}>
            <Text style={estilos.textoLocal}>{listaJogos[1].estadio}</Text>
            <Text style={estilos.textoLocal}>{listaJogos[1].cidade} * {listaJogos[1].pais}</Text>
          </View>
        </View> 
      </ImageBackground> 
      <StatusBar style="light" />
    </View>
  );
}

const estilos = StyleSheet.create({
  telaPrincipal: {
    flex: 1,
    backgroundColor: '#040b13',
  },
  fundoImagem: {
    flex: 1, 
    width: '100%', 
    alignItems: 'center', 
  },
  logotipo: {
    width: 200,
    height: 45,
    marginTop: 50, 
  },
  tituloPagina: {
    color: '#fff',
    fontSize: 30,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 20,
  },
  cartaoJogo: {
    marginTop: 30,
    backgroundColor: '#071524',
    borderRadius: 10,
    padding: 20,
    width: '90%', 
  },
  dataDestaque: {
    color: '#c2c51e',
    fontWeight: '700',
    fontSize: 20,
    marginBottom: 10,
  },
  cabecalhoPartida: {
    flexDirection: 'row',
    marginBottom: 15,
    borderTopWidth: 1,
    borderTopColor: '#1e2d3e',
    paddingTop: 15,
  },
  textoGrupo: {
    color: '#8c98a5',
    fontWeight: 'bold',
    marginRight: 10,
  },
  textoConfronto: {
    color: '#fff',
  },
  areaPlacar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',        
  },
  blocoEquipe: {
    flexDirection: 'row',        
    alignItems: 'center',        
  },
  bandeira: {
    width: 30,  
    height: 30, 
    borderRadius: 15, 
    marginHorizontal: 8, 
  },
  siglaTime: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  blocoHorario: {
    alignItems: 'center', 
  },
  textoHora: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },
  textoVersus: {
    color: '#8c98a5',
    fontSize: 12,
    marginTop: 2,
  },
  rodapeLocal: {
    flexDirection: 'row',
    justifyContent: 'space-between', 
    marginTop: 20,                   
    paddingTop: 15,                  
    borderTopWidth: 1,               
    borderTopColor: '#1e2d3e',       
  },
  textoLocal: {
    color: '#8c98a5',                
    fontWeight: '500',
  },
});