import React from 'react';
import { Text, View } from 'react-native';
import Button from './src/Button';

let age = 6;
var email = 'pal@gmail.com';

function fruit() {
  return 'mango';
}

const App = () => {
  const name = 'pal';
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
      {/* <Button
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
      /> */}
      <View>
        <Text style={{ fontSize: 45, paddingHorizontal: 45 ,color: 'white' }}>{name}</Text>
        <Text style={{ fontSize: 18, paddingHorizontal: 18,backgroundColor:'white' }}>
          {age === 3 ? 'above 30' : 'Unknown age'}
        </Text>
        <Text style={{ fontSize: 15, paddingHorizontal: 90,backgroundColor:'blue' }}>{email}</Text>
        <Text style={{ fontSize: 35, paddingHorizontal: 35, color:'yellow' }}>{fruit()}</Text>
      </View>
    </>
  );
};

export default App;
