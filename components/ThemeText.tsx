import {  Text, TextProps } from 'react-native'
import React from 'react'
import { globalStyles } from '@/styles/global-styles'


interface ThemeTextProps  extends TextProps{
    variant?: 'h1' |'h2'
}
export default function ThemeText({ children, variant = 'h1', ...rest }: ThemeTextProps) {
  return (
      <Text style={[{color: 'white'}, variant === 'h1' && globalStyles.mainResult, variant === 'h2' && globalStyles.subResult]} {...rest}>{children}</Text>
  )
}