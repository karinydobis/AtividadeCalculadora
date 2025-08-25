import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';

const CalculadoraSoma = () => {
  const [numero1, setNumero1] = useState('');
  const [numero2, setNumero2] = useState('');
  const [resultado, setResultado] = useState('');

  const somar = () => {
    const num1 = parseFloat(numero1);
    const num2 = parseFloat(numero2);
    
    if (isNaN(num1) || isNaN(num2)) {
      setResultado('Por favor, insira números válidos');
    } else {
      setResultado(`Resultado: ${num1 + num2}`);
    }
  };

  const limpar = () => {
    setNumero1('');
    setNumero2('');
    setResultado('');
  };

  return (
    <View>
      <TextInput
        placeholder="Digite o primeiro número"
        value={numero1}
        onChangeText={setNumero1}
        keyboardType="numeric"
      />
      
      <TextInput
        placeholder="Digite o segundo número"
        value={numero2}
        onChangeText={setNumero2}
        keyboardType="numeric"
      />
      
      <Button
        title="Somar"
        onPress={somar}
      />
      
      <Button
        title="Limpar"
        onPress={limpar}
      />
      
      <Text>{resultado || 'Aguardando cálculo...'}</Text>
    </View>
  );
};

export default CalculadoraSoma;