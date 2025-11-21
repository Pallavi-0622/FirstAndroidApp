import React from 'react';
import { Text, View } from 'react-native';
import Button from './src/Button';

const App = () => {
  return (
    <>
      <Text style={{ fontSize: 30, backgroundColor: 'white' }}>
        Hello Text component
      </Text>
      <Text style={{ fontSize: 20, backgroundColor: 'white' }}>
        Hello Text component
      </Text>
      <Text style={{ fontSize: 15, backgroundColor: 'white' }}>
        Hello Text component
      </Text>
      <Button
        buttonLabel="Press Me"
        buttonColor="green"
        activeOpacity={0.8}
        buttonTextColor="white"
        buttonWidth={'50%'}
        buttonTextAlign={'left'}
        buttonAlign='center'
      />
      <Button
        buttonLabel="Me too"
        buttonColor="yellow"
        activeOpacity={0.2}
        buttonTextColor="orange"
        buttonWidth={'50%'}
        buttonTextAlign={'right'}
        buttonAlign='left'
      />
      <Button
        buttonLabel="I am also"
        buttonColor="blue"
        activeOpacity={1}
        buttonTextColor="black"
        buttonWidth={'50%'}
        buttonTextAlign={'center'}
        buttonAlign='right'
      />
    </>
  );
};

export default App;
