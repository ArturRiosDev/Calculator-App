import { View } from 'react-native'
import React from 'react'
import { globalStyles } from '@/styles/global-styles'
import ThemeText from '@/components/ThemeText'
import CalculatorButton from '@/components/CalculatorButton'
import { Colors } from '@/constants/theme'
import useCalculator from '@/hooks/useCalculator'


const CalculatorApp = () => {
    const { formula, previousNumber, buildNumber, cleanNumber, deleteLastNumber , divideOperation, multiplyOperation, subtractOperation, addOperation, calculateResult } = useCalculator();
    return (
        <View style={globalStyles.calculatorContainer}>

            {/* Display */}
            <View style={{ paddingHorizontal: 30, paddingBottom: 20 }}>
                <ThemeText numberOfLines={1} adjustsFontSizeToFit>
                    {formula}
                </ThemeText>
                {formula === previousNumber ? (
                    <ThemeText variant='h2'>
                    </ThemeText>
                ) :    <ThemeText variant='h2'>
                    {previousNumber}
                </ThemeText>}

            </View>
            {/* Buttons */}
            <View style={globalStyles.row}>
                <CalculatorButton label='C' onPress={cleanNumber} blackText color={Colors.lightGray} />
                <CalculatorButton label='+/-' onPress={() => { }} blackText color={Colors.lightGray} />
                <CalculatorButton label='del' onPress={deleteLastNumber} blackText color={Colors.lightGray} />
                <CalculatorButton label='%' onPress={divideOperation} color={Colors.orange} />
            </View>
            <View style={globalStyles.row}>
                <CalculatorButton label='7' onPress={() => { buildNumber('7') }} blackText color={Colors.lightGray} />
                <CalculatorButton label='8' onPress={() => { buildNumber('8') }} blackText color={Colors.lightGray} />
                <CalculatorButton label='9' onPress={() => { buildNumber('9') }} blackText color={Colors.lightGray} />
                <CalculatorButton label='X' onPress={multiplyOperation} color={Colors.orange} />
            </View>
            <View style={globalStyles.row}>
                <CalculatorButton label='4' onPress={() => { buildNumber('4') }} blackText color={Colors.lightGray} />
                <CalculatorButton label='5' onPress={() => { buildNumber('5') }} blackText color={Colors.lightGray} />
                <CalculatorButton label='6' onPress={() => { buildNumber('6') }} blackText color={Colors.lightGray} />
                <CalculatorButton label='-' onPress={subtractOperation} color={Colors.orange} />
            </View>
            <View style={globalStyles.row}>
                <CalculatorButton label='1' onPress={() => { buildNumber('1') }} blackText color={Colors.lightGray} />
                <CalculatorButton label='2' onPress={() => { buildNumber('2') }} blackText color={Colors.lightGray} />
                <CalculatorButton label='3' onPress={() => { buildNumber('3') }} blackText color={Colors.lightGray} />
                <CalculatorButton label='+' onPress={addOperation} color={Colors.orange} />
            </View>
            <View style={globalStyles.row}>
                <CalculatorButton label='0' doubleSize onPress={() => { buildNumber('0') }} blackText color={Colors.lightGray} />
                <CalculatorButton label='.' onPress={() => { buildNumber('.') }} blackText color={Colors.lightGray} />
                <CalculatorButton label='=' onPress={ calculateResult } color={Colors.orange} />
            </View>
        </View>
    )
}

export default CalculatorApp