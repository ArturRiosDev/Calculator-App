import { Text, Pressable } from 'react-native'
import React from 'react'
import { globalStyles } from '@/styles/global-styles'
import { Colors } from '@/constants/theme'
import * as Haptics from 'expo-haptics';


interface CalculatorButtonProps {
    label: string
    color?: string
    blackText?: boolean
    doubleSize?: boolean
    onPress: () => void
}

const CalculatorButton = ({ label, color = Colors.darkGray, blackText = false, doubleSize = false, onPress }: CalculatorButtonProps) => {
    return (
        <Pressable style={({ pressed }) => ({ ...globalStyles.button, backgroundColor: pressed ? Colors.lightGray : color, opacity: pressed ? 0.8 : 1, width: doubleSize ? '45%' : '20%' })}
            onPress={() => {
                Haptics.selectionAsync();
                onPress();
            }}
        >
            <Text style={{ ...globalStyles.buttonText, color: blackText ? 'black' : 'white' }}>{label}</Text>
        </Pressable>
    )
}

export default CalculatorButton