import React from 'react';
import { Text as RNText, TextProps as RNTextProps } from 'react-native';
import { useTheme } from '../../theme/ThemeProvider';

interface TextProps extends RNTextProps {
  variant?: 'h1' | 'h2' | 'h3' | 'body' | 'caption' | 'label';
  color?: string;
  align?: 'auto' | 'left' | 'right' | 'center' | 'justify';
}

export const Text: React.FC<TextProps> = ({ 
  variant = 'body', 
  color, 
  align = 'auto', 
  style, 
  ...props 
}) => {
  const theme = useTheme();
  
  const textStyle = [
    theme.typography[variant],
    { color: color || theme.colors.textPrimary, textAlign: align },
    style,
  ];

  return <RNText style={textStyle} {...props} />;
};
