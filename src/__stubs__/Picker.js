import React from 'react';
import { View, Text } from 'react-native';
export const Picker = ({ children, ...props }) => React.createElement(View, props, children);
Picker.Item = ({ label }) => React.createElement(Text, null, label);
export default Picker;
