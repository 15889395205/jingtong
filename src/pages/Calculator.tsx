import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { Delete } from 'lucide-react';

interface CalculatorProps {
  voiceEnabled: boolean;
  vibrationEnabled: boolean;
}

export default function Calculator({ voiceEnabled, vibrationEnabled }: CalculatorProps) {
  const [display, setDisplay] = useState('0');
  const [history, setHistory] = useState('');
  const [isScientific, setIsScientific] = useState(false);
  const [previousInput, setPreviousInput] = useState('');
  const [operation, setOperation] = useState<string | null>(null);
  const [shouldResetDisplay, setShouldResetDisplay] = useState(false);
  const { addRecord } = useApp();

  const vibrate = useCallback(() => {
    if (vibrationEnabled && navigator.vibrate) {
      navigator.vibrate(10);
    }
  }, [vibrationEnabled]);

  const speak = useCallback((text: string) => {
    if (voiceEnabled && window.speechSynthesis) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'zh-CN';
      utterance.rate = 1.2;
      window.speechSynthesis.speak(utterance);
    }
  }, [voiceEnabled]);

  const getOpSymbol = (op: string) => {
    switch (op) {
      case '+': return '+';
      case '-': return '−';
      case '*': return '×';
      case '/': return '÷';
      default: return op;
    }
  };

  const updateDisplay = (value: string) => {
    setDisplay(value);
  };

  const appendNum = useCallback((num: string) => {
    vibrate();
    speak(num);
    if (shouldResetDisplay) {
      setDisplay(num === '.' ? '0.' : num);
      setShouldResetDisplay(false);
    } else {
      if (num === '.' && display.includes('.')) return;
      if (display === '0' && num !== '.') {
        setDisplay(num);
      } else {
        setDisplay(display + num);
      }
    }
  }, [display, shouldResetDisplay, vibrate, speak]);

  const setOp = useCallback((op: string) => {
    vibrate();
    speak(getOpSymbol(op));
    if (operation !== null && !shouldResetDisplay) {
      calculate();
    }
    setPreviousInput(display);
    setOperation(op);
    setShouldResetDisplay(true);
    setHistory(`${display} ${getOpSymbol(op)}`);
  }, [display, operation, shouldResetDisplay, vibrate, speak]);

  const clearAll = useCallback(() => {
    vibrate();
    setDisplay('0');
    setPreviousInput('');
    setOperation(null);
    setShouldResetDisplay(false);
    setHistory('');
  }, [vibrate]);

  const handleOp = useCallback((op: string) => {
    vibrate();
    if (op === '+/-') {
      setDisplay((parseFloat(display) * -1).toString());
    } else if (op === '%') {
      setDisplay((parseFloat(display) / 100).toString());
    }
  }, [display, vibrate]);

  const backspace = useCallback(() => {
    vibrate();
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay('0');
    }
  }, [display, vibrate]);

  const sciOp = useCallback((type: string) => {
    vibrate();
    const val = parseFloat(display);
    let result: number;
    let symbol: string;

    try {
      switch(type) {
        case 'sin': result = Math.sin(val * Math.PI / 180); symbol = `sin(${val}°)`; break;
        case 'cos': result = Math.cos(val * Math.PI / 180); symbol = `cos(${val}°)`; break;
        case 'tan': result = Math.tan(val * Math.PI / 180); symbol = `tan(${val}°)`; break;
        case 'log': result = Math.log10(val); symbol = `log(${val})`; break;
        case 'ln': result = Math.log(val); symbol = `ln(${val})`; break;
        case 'sqrt': result = Math.sqrt(val); symbol = `√(${val})`; break;
        default: return;
      }

      if (isNaN(result) || !isFinite(result)) throw new Error("Invalid Input");

      const process = `${symbol} = ${result}`;
      addRecord({
        expression: symbol,
        result: result.toString(),
        type: 'scientific',
      });
      setHistory(`${symbol} =`);
      setDisplay(result.toString().length > 12 ? result.toPrecision(8) : result.toString());
      setShouldResetDisplay(true);
    } catch (e) {
      setDisplay("Error");
      setShouldResetDisplay(true);
    }
  }, [display, addRecord, vibrate]);

  const calculate = useCallback(() => {
    if (operation === null || shouldResetDisplay) return;
    vibrate();

    const prev = parseFloat(previousInput);
    const current = parseFloat(display);
    let result: number;

    try {
      switch (operation) {
        case '+': result = prev + current; break;
        case '-': result = prev - current; break;
        case '*': result = prev * current; break;
        case '/': 
          if (current === 0) throw new Error("Div by 0");
          result = prev / current; 
          break;
        default: return;
      }

      addRecord({
        expression: `${previousInput} ${getOpSymbol(operation)} ${current}`,
        result: result.toString(),
        type: isScientific ? 'scientific' : 'basic',
      });

      setHistory(`${previousInput} ${getOpSymbol(operation)} ${current} =`);
      setDisplay(result.toString().length > 12 ? result.toPrecision(8) : result.toString());
      setOperation(null);
      setShouldResetDisplay(true);
    } catch (e) {
      setDisplay("Error");
      setShouldResetDisplay(true);
    }
  }, [display, previousInput, operation, shouldResetDisplay, isScientific, addRecord, vibrate]);

  const basicButtons = [
    { label: 'AC', action: clearAll, class: 'bg-gray-100 text-[#333333] text-xl font-bold' },
    { label: '+/-', action: () => handleOp('+/-'), class: 'bg-gray-100 text-[#333333] text-xl font-bold' },
    { label: '%', action: () => handleOp('%'), class: 'bg-gray-100 text-[#333333] text-xl font-bold' },
    { label: '÷', action: () => setOp('/'), class: 'bg-orange-100 text-orange-600 text-2xl font-bold' },
    { label: '7', action: () => appendNum('7'), class: 'bg-white border border-gray-100 text-[#333333] text-2xl font-medium shadow-sm' },
    { label: '8', action: () => appendNum('8'), class: 'bg-white border border-gray-100 text-[#333333] text-2xl font-medium shadow-sm' },
    { label: '9', action: () => appendNum('9'), class: 'bg-white border border-gray-100 text-[#333333] text-2xl font-medium shadow-sm' },
    { label: '×', action: () => setOp('*'), class: 'bg-orange-100 text-orange-600 text-2xl font-bold' },
    { label: '4', action: () => appendNum('4'), class: 'bg-white border border-gray-100 text-[#333333] text-2xl font-medium shadow-sm' },
    { label: '5', action: () => appendNum('5'), class: 'bg-white border border-gray-100 text-[#333333] text-2xl font-medium shadow-sm' },
    { label: '6', action: () => appendNum('6'), class: 'bg-white border border-gray-100 text-[#333333] text-2xl font-medium shadow-sm' },
    { label: '−', action: () => setOp('-'), class: 'bg-orange-100 text-orange-600 text-2xl font-bold' },
    { label: '1', action: () => appendNum('1'), class: 'bg-white border border-gray-100 text-[#333333] text-2xl font-medium shadow-sm' },
    { label: '2', action: () => appendNum('2'), class: 'bg-white border border-gray-100 text-[#333333] text-2xl font-medium shadow-sm' },
    { label: '3', action: () => appendNum('3'), class: 'bg-white border border-gray-100 text-[#333333] text-2xl font-medium shadow-sm' },
    { label: '+', action: () => setOp('+'), class: 'bg-orange-100 text-orange-600 text-2xl font-bold' },
    { label: '0', action: () => appendNum('0'), class: 'bg-white border border-gray-100 text-[#333333] text-2xl font-medium shadow-sm' },
    { label: '.', action: () => appendNum('.'), class: 'bg-white border border-gray-100 text-[#333333] text-2xl font-medium shadow-sm' },
    { label: '⌫', action: backspace, class: 'bg-white border border-gray-100 text-[#333333] text-2xl font-medium shadow-sm', icon: true },
    { label: '=', action: calculate, class: 'bg-red-500 text-white text-3xl font-bold shadow-lg shadow-red-200' },
  ];

  const scientificButtons = [
    { label: 'sin', action: () => sciOp('sin'), class: 'bg-blue-50 text-blue-600 text-base font-bold' },
    { label: 'cos', action: () => sciOp('cos'), class: 'bg-blue-50 text-blue-600 text-base font-bold' },
    { label: 'tan', action: () => sciOp('tan'), class: 'bg-blue-50 text-blue-600 text-base font-bold' },
    { label: 'AC', action: clearAll, class: 'bg-gray-100 text-[#333333] text-lg font-bold' },
    { label: 'log', action: () => sciOp('log'), class: 'bg-blue-50 text-blue-600 text-base font-bold' },
    { label: 'ln', action: () => sciOp('ln'), class: 'bg-blue-50 text-blue-600 text-base font-bold' },
    { label: '√', action: () => sciOp('sqrt'), class: 'bg-blue-50 text-blue-600 text-lg font-bold' },
    { label: '÷', action: () => setOp('/'), class: 'bg-orange-100 text-orange-600 text-xl font-bold' },
    { label: '7', action: () => appendNum('7'), class: 'bg-white border border-gray-100 text-[#333333] text-xl font-medium shadow-sm' },
    { label: '8', action: () => appendNum('8'), class: 'bg-white border border-gray-100 text-[#333333] text-xl font-medium shadow-sm' },
    { label: '9', action: () => appendNum('9'), class: 'bg-white border border-gray-100 text-[#333333] text-xl font-medium shadow-sm' },
    { label: '×', action: () => setOp('*'), class: 'bg-orange-100 text-orange-600 text-xl font-bold' },
    { label: '4', action: () => appendNum('4'), class: 'bg-white border border-gray-100 text-[#333333] text-xl font-medium shadow-sm' },
    { label: '5', action: () => appendNum('5'), class: 'bg-white border border-gray-100 text-[#333333] text-xl font-medium shadow-sm' },
    { label: '6', action: () => appendNum('6'), class: 'bg-white border border-gray-100 text-[#333333] text-xl font-medium shadow-sm' },
    { label: '−', action: () => setOp('-'), class: 'bg-orange-100 text-orange-600 text-xl font-bold' },
    { label: '1', action: () => appendNum('1'), class: 'bg-white border border-gray-100 text-[#333333] text-xl font-medium shadow-sm' },
    { label: '2', action: () => appendNum('2'), class: 'bg-white border border-gray-100 text-[#333333] text-xl font-medium shadow-sm' },
    { label: '3', action: () => appendNum('3'), class: 'bg-white border border-gray-100 text-[#333333] text-xl font-medium shadow-sm' },
    { label: '=', action: calculate, class: 'bg-red-500 text-white text-3xl font-bold shadow-lg shadow-red-200' },
  ];

  const buttons = isScientific ? scientificButtons : basicButtons;

  return (
    <div className="h-full flex flex-col" style={{ backgroundColor: '#f3f4f6' }}>
      <header className="py-4 text-center">
        <h1 className="text-[#333333] text-xl font-bold tracking-tight">精算大师</h1>
      </header>

      <div className="px-5 mb-4">
        <div className="bg-gray-100 p-1 rounded-xl flex">
          <motion.button
            onClick={() => { vibrate(); setIsScientific(false); }}
            className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${
              !isScientific ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500'
            }`}
            whileTap={{ scale: 0.98 }}
          >
            通用计算器
          </motion.button>
          <motion.button
            onClick={() => { vibrate(); setIsScientific(true); }}
            className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${
              isScientific ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500'
            }`}
            whileTap={{ scale: 0.98 }}
          >
            科学计算器
          </motion.button>
        </div>
      </div>

      <div className="mx-5 p-6 rounded-2xl h-44 flex flex-col justify-end items-end shadow-inner" style={{ backgroundColor: '#1e293b' }}>
        <div className="text-slate-400 text-lg h-8 overflow-hidden">{history}</div>
        <div className={`font-semibold tracking-tighter truncate w-full text-right text-white ${
          display.length > 10 ? 'text-3xl' : 'text-5xl'
        }`}>
          {display}
        </div>
      </div>

      <main className="flex-1 p-5 grid grid-cols-4 gap-3">
        <AnimatePresence mode="wait">
          <motion.div
            key={isScientific ? 'sci' : 'basic'}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="contents"
          >
            {buttons.map((btn, idx) => (
              <motion.button
                key={btn.label + idx}
                onClick={btn.action}
                className={`btn-press ${btn.class} rounded-2xl h-16 flex items-center justify-center`}
                whileTap={{ scale: 0.92 }}
                style={{
                  gridColumn: btn.label === '0' && !isScientific ? 'span 1' : undefined,
                }}
              >
                {btn.icon ? <Delete size={24} /> : btn.label}
              </motion.button>
            ))}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
