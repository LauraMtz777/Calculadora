import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Dimensions,
} from 'react-native';
// Importar   iconos  luna,sol desde la libreria  react native 
import Icon from 'react-native-vector-icons/Feather';
// Obtener dimensiones de la pantalla los  calculos de  botones,pantalla de  resultado,etc
const screenWidth = Dimensions.get('window').width;
const screenHeigth = Dimensions.get('window').height;
// margen horizontal/vertical de  icono luna sol
const IconHeigth = screenHeigth*.05;
const IconMoonSunHeigthPosition= screenHeigth*.01;
const IconMoonSunMarginRigth= screenWidth*.1;
// Obtener dimensiones para los botones rectangulares ancho alto  basado en el tamanio  de  la pantalla 
const buttonWidth = (screenWidth -(screenWidth/4))/4; // margen horizontal + 4 columnas
const buttonHeight = screenHeigth*.08;
const ResultBoxHeigth = screenHeigth*.25;
//Contenedor de botones -
const buttonContainerMarginBottom =  screenHeigth*.1;
const buttonContainerMarginLeftRigth =  screenWidth*.1;
const buttonMarginLeftRigth =  screenWidth*.01;
//Contenedor de salida
const ResultContainerMarginBottom =  screenHeigth*.05;//30;
const ResultContainerMarginLeftRigth =  screenWidth*.1;
//
const BorderRatioforMainCointainer =80;
const BorderRatio2 =50;
const BorderRatioforButton =20;
const MainBoxPadding =16;
const ResultBoxPadding =40;
//
const Calculator = () => {
const [input, setInput] = useState('');
const [isDarkMode, setIsDarkMode] = useState(true);
const handlePress = (value) => {
    if (value === 'C') {
      setInput('');
    } else if (value === '=') {
      try {
        const result = eval(input);
        setInput(result.toString());
      } catch (error) {
        console.error(error); // 
        setInput('Error');
      }
    } else {
      setInput(input + value);
    }
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const buttons = [
    ['7', '8', '9', '/'],
    ['4', '5', '6', '*'],
    ['1', '2', '3', '-'],
    ['0', 'C', '=', '+'],
  ];

  const backgroundColor = isDarkMode ? '#000' : '#f0f0f0';
  const textColor = isDarkMode ? '#fff' : '#000';

  return (
    <SafeAreaView style={[styles.container, { backgroundColor }]}>
      {/* Header con icono luna/sol para  cambiar  calculador  a  blanco /negro */}
      <View style={styles.header}>    
        <TouchableOpacity onPress={toggleTheme}>
          <Icon name={isDarkMode ? 'sun' : 'moon'} size={IconHeigth} color={textColor} />
        </TouchableOpacity>
      </View>

      {/* Caja de salida */}
      <View style={styles.ResultBox}>
        <Text style={styles.outputText}>{input || '0'}</Text>
      </View>

      {/* Botones */}
      <View style={styles.buttonContainer}>
        {buttons.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.row}>
            {row.map((btnValue) => (
              <TouchableOpacity
                key={btnValue}
                style={[
                  styles.button,
                  {
                    width: buttonWidth,
                    height: buttonHeight,
                  },
                  isOperator(btnValue)
                    ? styles.operatorButton
                    : styles.numberButton,
                ]}
                onPress={() => handlePress(btnValue)}
              >
                <Text style={styles.buttonText}>{btnValue}</Text>
              </TouchableOpacity>
            ))}
          </View>
        ))}
      </View>
    </SafeAreaView>
  );
};
/* Operadores */
const isOperator = (val) => ['+', '-', '*', '/', '=', 'C'].includes(val);
export default Calculator;
// Estilos 
/* Contenedor principal de la  calculadora */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: MainBoxPadding,
    justifyContent: 'flex-end',
    borderRadius: BorderRatioforMainCointainer,
  },
/* Contenedor de los iconos luna/sol */
  header: {
    justifyContent: 'center',
    alignItems: 'flex-end',
    marginBottom: IconMoonSunHeigthPosition,
    marginRight:IconMoonSunMarginRigth,
  },
  /* Contenedor de caja de  salida de  resultados */

  ResultBox: {
    backgroundColor: '#90bde7ff',
    height: ResultBoxHeigth,
    borderRadius: BorderRatio2,
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingHorizontal:ResultBoxPadding,
    marginBottom: ResultContainerMarginBottom,
    marginLeft:ResultContainerMarginLeftRigth,
    marginRight:ResultContainerMarginLeftRigth,
  },
 
  outputText: {
    fontSize: 80,
    color: '#000',
  },
  /* Contenedor de botones  */
  buttonContainer: {
  marginBottom: buttonContainerMarginBottom,
  marginLeft:  buttonContainerMarginLeftRigth ,
  marginRight:  buttonContainerMarginLeftRigth ,
  alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
    /* Botones  */
  button: {
    borderRadius: BorderRatioforButton,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft:  buttonMarginLeftRigth ,
    marginRight: buttonMarginLeftRigth ,
  },
  /* Botones numericos  */
  numberButton: {
    backgroundColor: '#2196F3',
  },
    /* Botones de operadores  */
  operatorButton: {
    backgroundColor: '#FF9800',
  },
  /* Texto en  botones   */
  buttonText: {
    color: '#fff',
    fontSize: 40,
    fontWeight: 'bold',
  },
});

