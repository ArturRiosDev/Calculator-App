import { useEffect, useRef, useState } from 'react'

enum Operator {
  Add = '+',
  Subtract = '-',
  Multiply = '*',
  Divide = '/',
}

const useCalculator = () => {

  const lastOperation = useRef<Operator | undefined>(undefined);
  const [formula, setFormula] = useState<string>('0');
  const [number, setNumber] = useState<string>('0');
  const [previousNumber, setPreviousNumber] = useState<string>('0');

  useEffect(() => {
    if(lastOperation.current){
      const firstFormula = formula.split(' ')[0];
      setFormula(`${firstFormula} ${lastOperation.current} ${number}`);
    } else {
      setFormula(number);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [number]);

  useEffect(() => {
    const subResult = calculateSubResult();
    setPreviousNumber(subResult.toString());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formula]);

  const setLastNumber = () => {
    calculateResult();
    if (number.endsWith('.')) {
      setPreviousNumber(number.slice(0, -1));
    }
    setPreviousNumber(number);
    setNumber('0');
  }


  const divideOperation = () => {
    setLastNumber();
    lastOperation.current = Operator.Divide;
  }

  const multiplyOperation = () => {
    setLastNumber();
    lastOperation.current = Operator.Multiply;
  }
  const subtractOperation = () => {
    setLastNumber();
    lastOperation.current = Operator.Subtract;
  }
  const addOperation = () => {
    setLastNumber();
    lastOperation.current = Operator.Add;
  }


const calculateSubResult = () => {
  
    const [firstNumber, operator, secondNumber] = formula.split( ' ');   

    const num1 = Number(firstNumber);
    const num2 = Number(secondNumber);

    if (!operator || secondNumber === undefined) {
      return num1; 
    }
    switch (operator) {
      case Operator.Add:
        return num1 + num2;
      case Operator.Subtract:
        return num1 - num2;
      case Operator.Multiply:
        return num1 * num2;
      case Operator.Divide:
        return num1 / num2;
    }
    return 0;
}

const calculateResult = () => {
  const result = calculateSubResult();
  setPreviousNumber(result.toString());
  setFormula(result.toString());
  setNumber(result.toString());
  setPreviousNumber('0');
  lastOperation.current = undefined;
}


const buildNumber = (numberString: string) => {
  // Ya hay punto decimal
  if (numberString === '.' && number.includes('.')) return;
  if (number.startsWith('0') || number.startsWith('-0')) {
    // Permitir 0. / -0.
    if (numberString === '.') {
      return setNumber(number + numberString);
    }
    // Ceros después del punto: 0.0, 0.05, etc.
    if (numberString === '0' && number.includes('.')) {
      return setNumber(number + numberString);
    }
    // Reemplazar el 0 inicial: 0 + 5 → 5
    if (numberString !== '0' && !number.includes('.')) {
      return setNumber(number.startsWith('-') ? '-' + numberString : numberString);
    }
    // Evitar 0000
    if (numberString === '0' && !number.includes('.')) return;
    return setNumber(number + numberString);
  }
  // Número normal: concatenar
  setNumber(number + numberString);
};

  const cleanNumber = () => {
    setNumber('0');
    setFormula('0');
    setPreviousNumber('0');
    lastOperation.current = undefined;
  }

  const toggleSign = () => {
    if (number.includes('-')) {
      setNumber(number.replace('-', ''));
    } else {
      setNumber('-' + number);
    }
  }

  const deleteLastNumber = () => {
    let currentSign = '';
    let temporalNumber = number;

    if (number.startsWith('-')) {
      currentSign = '-';
      temporalNumber = number.substring(1);
    }

    if (temporalNumber.length > 1) {
      return setNumber(currentSign + temporalNumber.slice(0, -1));
    }

    setNumber('0');
  }



  return {

    //Props
    formula,
    number,
    previousNumber,

    //Methods
    buildNumber,
    cleanNumber,
    toggleSign,
    deleteLastNumber, 
    divideOperation,
    multiplyOperation,
    subtractOperation,
    addOperation,
    calculateSubResult,
    calculateResult,
  }
}

export default useCalculator