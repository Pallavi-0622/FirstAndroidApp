import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useEffect, useState } from 'react';

const styles = StyleSheet.create({
  buttonView: {
    backgroundColor: 'blue',
    marginTop: 10,
    paddingVertical: 8,
    paddingHorizontal: 24,
    borderRadius: 8,
  },

  buttonText: {
    color: 'white',
    fontSize: 20,
    fontWeight: '900',
  },
});

interface IProps {
  buttonLabel: string;
  buttonColor: string;
  activeOpacity: number;
  buttonTextColor: string;
  buttonWidth: any;
  buttonTextAlign: any;
  buttonAlign: 'left' | 'right' | 'center';
}

const Button: React.FC<IProps> = ({
  buttonLabel,
  buttonColor,
  activeOpacity,
  buttonTextColor,
  buttonWidth,
  buttonTextAlign,
  buttonAlign,
}) => {
  const [convertedbuttonAlign, setconvertedButtonAlign] = useState<any>('');
  
  useEffect(() => {
    switch (buttonAlign) {
      case 'left':
        setconvertedButtonAlign('flex-start');
        break;
      case 'right':
        setconvertedButtonAlign('flex-end');
        break;
      case 'center':
        setconvertedButtonAlign('center');
        break;
      default:
        break;
    }
  }, [buttonAlign]);

  return (
    <TouchableOpacity
      style={{
        ...styles.buttonView,
        width: buttonWidth,
        backgroundColor: buttonColor,
        alignSelf: convertedbuttonAlign,
      }}
      activeOpacity={activeOpacity}
    >
      <Text
        style={{
          ...styles.buttonText,
          color: buttonTextColor,
          textAlign: buttonTextAlign,
        }}
      >
        {buttonLabel}
      </Text>
    </TouchableOpacity>
  );
};

export default Button;
