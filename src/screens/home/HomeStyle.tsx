import { StyleSheet } from 'react-native';
const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    backgroundColor: 'lightgray',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoContainer:{
    flexDirection: 'column', 
    alignSelf: 'center',
    borderColor: 'yellow',
    borderWidth: 2.5,
    justifyContent: 'center',
    alignContent: 'center',
    marginBottom: 50, 
    padding: 20,
    backgroundColor: '#eeeeeec5',
  },
  entradaContainer:{
    width: '80%',
    borderColor: '#473f3ff1', 
    borderWidth: 3,
    alignItems: 'center', 
    flexDirection: 'column', 
  }
});
export default styles; 