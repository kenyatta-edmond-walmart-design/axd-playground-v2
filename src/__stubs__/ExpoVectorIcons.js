import React from 'react';
import { Text } from 'react-native';
const Icon = ({ name, size = 24, color = 'black', ...props }) =>
  React.createElement(Text, { style: { fontSize: size, color }, ...props }, '●');
export const Ionicons = Icon;
export const MaterialIcons = Icon;
export const FontAwesome = Icon;
export const AntDesign = Icon;
export default Icon;
