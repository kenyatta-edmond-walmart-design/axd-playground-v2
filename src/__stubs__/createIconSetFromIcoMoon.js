import React from 'react';
import { Text } from 'react-native';
const createIconSetFromIcoMoon = () => {
  const Icon = ({ name, size = 24, color = 'black', ...props }) =>
    React.createElement(Text, { style: { fontSize: size, color }, ...props }, '●');
  return Icon;
};
export default createIconSetFromIcoMoon;
