import {SafeAreaView, ScrollView, Text, StyleSheet} from 'react-native';
import CardTarefa from './src/componentes/CardTarefa';

export default function App(){
  return(
    <SafeAreaView style={styles.principal}>
      <ScrollView style={styles.scroll}>
        <CardTarefa 
          titulo={'Prova de React Native'}
          descricao={'Estudar para a prova na terça.'}
          status={'Finalizado'}/>

        <CardTarefa 
          titulo={'Feira da Glória'}
          descricao={'Ir na feira da glória no sábado.'}
          status={'Cancelado'}/>

        <CardTarefa 
          titulo={'Supermercado'}
          descricao={'Promoção da carne.'}
          status={'Em andamento'}/>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  principal: {
    flex: 1,
  }, scroll: {
    padding: 20,
  }
})