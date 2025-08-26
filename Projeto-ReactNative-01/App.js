import{useState} from 'react';
import{View, Text, Button, StyleSheet} from 'react-native';


export default function App(){
  const[titulo, setTitulo] = useState('Escolha');
  const[corDeFundo, setCorDeFundo] = useState('white')
  
  return(
    <View style = {[styles.container, {backgroundColor: corDeFundo}]}>
      <Text style = {styles.titulo}> {titulo} </Text>

      <View style = {styles.buttonContainer}>
        <Button title = 'Bom dia' onPress = {()=>{alert('Bom dia'); setTitulo('Bom dia'); setCorDeFundo('yellow');}} />
        <Button title = 'Boa tarde' onPress = {()=>{alert('Boa tarde'); setTitulo('Boa tarde'); setCorDeFundo('orange');}} />
        <Button title = 'Boa noite' onPress = {()=>{alert('Boa noite'); setTitulo('Boa noite'); setCorDeFundo('darkblue');}} />
      </View>

    </View>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent:"center",
    alignItems:"center",
    
  },
  titulo: {
    fontSize:50,
    fontWeight:'bold',
    marginBottom: 50,
  },
  buttonContainer: {
    flexDirection: 'column',
    gap: 25,
  }
})
