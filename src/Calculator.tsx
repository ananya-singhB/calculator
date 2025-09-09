import React, { useState } from "react";

type Operation = "+" | "-" | "×" | "÷" | "=" | null;

interface ButtonProps {
  className: string;
  onClick: () => void;
  children: React.ReactNode;
}

const Calculator: React.FC = () => {
  const [display, setDisplay] = useState<string>("0");
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<Operation>(null);
  const [waitingForNewValue, setWaitingForNewValue] = useState<boolean>(false);

  const inputNumber = (num: number): void => {
    if (waitingForNewValue) {
      setDisplay(String(num));
      setWaitingForNewValue(false);
    } else {
      setDisplay(display === "0" ? String(num) : display + num);
    }
  };

  const inputDecimal = (): void => {
    if (waitingForNewValue) {
      setDisplay("0.");
      setWaitingForNewValue(false);
    } else if (display.indexOf(".") === -1) {
      setDisplay(display + ".");
    }
  };

  const clear = (): void => {
    setDisplay("0");
    setPreviousValue(null);
    setOperation(null);
    setWaitingForNewValue(false);
  };

  const toggleSign = (): void => {
    setDisplay(String(parseFloat(display) * -1));
  };

  const percentage = (): void => {
    setDisplay(String(parseFloat(display) / 100));
  };

  const performOperation = (nextOperation: Operation): void => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const currentValue = previousValue || 0;
      const newValue = calculate(currentValue, inputValue, operation);

      setDisplay(String(newValue));
      setPreviousValue(newValue);
    }

    setWaitingForNewValue(true);
    setOperation(nextOperation);
  };

  const calculate = (
    firstValue: number,
    secondValue: number,
    operation: Operation,
  ): number => {
    switch (operation) {
      case "+":
        return firstValue + secondValue;
      case "-":
        return firstValue - secondValue;
      case "×":
        return firstValue * secondValue;
      case "÷":
        return firstValue / secondValue;
      case "=":
        return secondValue;
      default:
        return secondValue;
    }
  };

  const performEquals = (): void => {
    const inputValue = parseFloat(display);

    if (previousValue !== null && operation !== null) {
      const newValue = calculate(previousValue, inputValue, operation);
      setDisplay(String(newValue));
      setPreviousValue(null);
      setOperation(null);
      setWaitingForNewValue(true);
    }
  };

  const Button: React.FC<ButtonProps> = ({ className, onClick, children }) => {
    return (
      <button
        className={`h-16 text-lg font-medium rounded-xl transition-all duration-200 transform active:scale-95 ${className}`}
        onClick={onClick}
      >
        {children}
      </button>
    );
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 min-w-full">
      <div className="bg-black/90 backdrop-blur-xl p-6 rounded-3xl shadow-2xl w-full max-w-xs">
        <div className="bg-calculator-display rounded-2xl p-4 mb-4 min-h-24 flex items-end justify-end">
          <div className="text-white text-4xl font-light tracking-wider overflow-hidden">
            {display}
          </div>
        </div>

        <div className="grid grid-cols-4 gap-3">
          <Button
            className="bg-calculator-clear hover:bg-calculator-clear-hover text-white col-span-2"
            onClick={clear}
          >
            Clear
          </Button>
          <Button
            className="bg-calculator-clear hover:bg-calculator-clear-hover text-white"
            onClick={toggleSign}
          >
            +/-
          </Button>
          <Button
            className="bg-calculator-operator hover:bg-calculator-operator-hover text-white"
            onClick={() => performOperation("÷")}
          >
            ÷
          </Button>

          <Button
            className="bg-calculator-button hover:bg-calculator-button-hover text-white"
            onClick={() => inputNumber(7)}
          >
            7
          </Button>
          <Button
            className="bg-calculator-button hover:bg-calculator-button-hover text-white"
            onClick={() => inputNumber(8)}
          >
            8
          </Button>
          <Button
            className="bg-calculator-button hover:bg-calculator-button-hover text-white"
            onClick={() => inputNumber(9)}
          >
            9
          </Button>
          <Button
            className="bg-calculator-operator hover:bg-calculator-operator-hover text-white"
            onClick={() => performOperation("×")}
          >
            ×
          </Button>

          <Button
            className="bg-calculator-button hover:bg-calculator-button-hover text-white"
            onClick={() => inputNumber(4)}
          >
            4
          </Button>
          <Button
            className="bg-calculator-button hover:bg-calculator-button-hover text-white"
            onClick={() => inputNumber(5)}
          >
            5
          </Button>
          <Button
            className="bg-calculator-button hover:bg-calculator-button-hover text-white"
            onClick={() => inputNumber(6)}
          >
            6
          </Button>
          <Button
            className="bg-calculator-operator hover:bg-calculator-operator-hover text-white"
            onClick={() => performOperation("-")}
          >
            −
          </Button>

          <Button
            className="bg-calculator-button hover:bg-calculator-button-hover text-white"
            onClick={() => inputNumber(1)}
          >
            1
          </Button>
          <Button
            className="bg-calculator-button hover:bg-calculator-button-hover text-white"
            onClick={() => inputNumber(2)}
          >
            2
          </Button>
          <Button
            className="bg-calculator-button hover:bg-calculator-button-hover text-white"
            onClick={() => inputNumber(3)}
          >
            3
          </Button>
          <Button
            className="bg-calculator-operator hover:bg-calculator-operator-hover text-white"
            onClick={() => performOperation("+")}
          >
            +
          </Button>

          <Button
            className="bg-calculator-button hover:bg-calculator-button-hover text-white col-span-2"
            onClick={() => inputNumber(0)}
          >
            0
          </Button>
          <Button
            className="bg-calculator-button hover:bg-calculator-button-hover text-white"
            onClick={inputDecimal}
          >
            .
          </Button>
          <Button
            className="bg-calculator-equals hover:bg-calculator-equals-hover text-white"
            onClick={performEquals}
          >
            =
          </Button>
        </div>

        <div className="mt-3">
          <Button
            className="bg-calculator-clear hover:bg-calculator-clear-hover text-white w-full"
            onClick={percentage}
          >
            %
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Calculator;
