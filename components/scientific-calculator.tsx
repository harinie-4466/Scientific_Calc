"use client"

import { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"

type CalculatorMode = "deg" | "rad"

export function ScientificCalculator() {
  const [display, setDisplay] = useState("0")
  const [previousValue, setPreviousValue] = useState<number | null>(null)
  const [operation, setOperation] = useState<string | null>(null)
  const [waitingForOperand, setWaitingForOperand] = useState(false)
  const [mode, setMode] = useState<CalculatorMode>("deg")
  const [memory, setMemory] = useState(0)

  const inputNumber = useCallback(
    (num: string) => {
      if (waitingForOperand) {
        setDisplay(num)
        setWaitingForOperand(false)
      } else {
        setDisplay(display === "0" ? num : display + num)
      }
    },
    [display, waitingForOperand],
  )

  const inputDecimal = useCallback(() => {
    if (waitingForOperand) {
      setDisplay("0.")
      setWaitingForOperand(false)
    } else if (display.indexOf(".") === -1) {
      setDisplay(display + ".")
    }
  }, [display, waitingForOperand])

  const clear = useCallback(() => {
    setDisplay("0")
    setPreviousValue(null)
    setOperation(null)
    setWaitingForOperand(false)
  }, [])

  const performOperation = useCallback(
    (nextOperation: string) => {
      const inputValue = Number.parseFloat(display)

      if (previousValue === null) {
        setPreviousValue(inputValue)
      } else if (operation) {
        const currentValue = previousValue || 0
        let result: number

        switch (operation) {
          case "+":
            result = currentValue + inputValue
            break
          case "-":
            result = currentValue - inputValue
            break
          case "×":
            result = currentValue * inputValue
            break
          case "÷":
            result = inputValue !== 0 ? currentValue / inputValue : 0
            break
          case "^":
            result = Math.pow(currentValue, inputValue)
            break
          case "mod":
            result = currentValue % inputValue
            break
          default:
            return
        }

        setDisplay(String(result))
        setPreviousValue(result)
      }

      setWaitingForOperand(true)
      setOperation(nextOperation)
    },
    [display, previousValue, operation],
  )

  const calculate = useCallback(() => {
    performOperation("=")
    setOperation(null)
    setPreviousValue(null)
    setWaitingForOperand(true)
  }, [performOperation])

  const performFunction = useCallback(
    (func: string) => {
      const inputValue = Number.parseFloat(display)
      let result: number

      switch (func) {
        case "sin":
          result = Math.sin(mode === "deg" ? (inputValue * Math.PI) / 180 : inputValue)
          break
        case "cos":
          result = Math.cos(mode === "deg" ? (inputValue * Math.PI) / 180 : inputValue)
          break
        case "tan":
          result = Math.tan(mode === "deg" ? (inputValue * Math.PI) / 180 : inputValue)
          break
        case "asin":
          result = Math.asin(inputValue)
          if (mode === "deg") result = (result * 180) / Math.PI
          break
        case "acos":
          result = Math.acos(inputValue)
          if (mode === "deg") result = (result * 180) / Math.PI
          break
        case "atan":
          result = Math.atan(inputValue)
          if (mode === "deg") result = (result * 180) / Math.PI
          break
        case "log":
          result = Math.log10(inputValue)
          break
        case "ln":
          result = Math.log(inputValue)
          break
        case "sqrt":
          result = Math.sqrt(inputValue)
          break
        case "x²":
          result = inputValue * inputValue
          break
        case "1/x":
          result = inputValue !== 0 ? 1 / inputValue : 0
          break
        case "x!":
          result = factorial(inputValue)
          break
        case "±":
          result = -inputValue
          break
        case "e^x":
          result = Math.exp(inputValue)
          break
        case "10^x":
          result = Math.pow(10, inputValue)
          break
        default:
          return
      }

      setDisplay(String(result))
      setWaitingForOperand(true)
    },
    [display, mode],
  )

  const factorial = (n: number): number => {
    if (n < 0 || !Number.isInteger(n)) return Number.NaN
    if (n === 0 || n === 1) return 1
    let result = 1
    for (let i = 2; i <= n; i++) {
      result *= i
    }
    return result
  }

  const insertConstant = useCallback((constant: string) => {
    let value: number
    switch (constant) {
      case "π":
        value = Math.PI
        break
      case "e":
        value = Math.E
        break
      default:
        return
    }
    setDisplay(String(value))
    setWaitingForOperand(true)
  }, [])

  const memoryOperation = useCallback(
    (op: string) => {
      const inputValue = Number.parseFloat(display)
      switch (op) {
        case "MC":
          setMemory(0)
          break
        case "MR":
          setDisplay(String(memory))
          setWaitingForOperand(true)
          break
        case "M+":
          setMemory(memory + inputValue)
          break
        case "M-":
          setMemory(memory - inputValue)
          break
        case "MS":
          setMemory(inputValue)
          break
      }
    },
    [display, memory],
  )

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-lg">
      <CardHeader className="pb-4">
        <div className="flex justify-between items-center">
          <div className="flex gap-2">
            <Button variant={mode === "deg" ? "default" : "outline"} size="sm" onClick={() => setMode("deg")}>
              DEG
            </Button>
            <Button variant={mode === "rad" ? "default" : "outline"} size="sm" onClick={() => setMode("rad")}>
              RAD
            </Button>
          </div>
          <div className="text-sm text-muted-foreground">Memory: {memory !== 0 ? memory : "Empty"}</div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Display */}
        <div className="bg-card border rounded-lg p-4">
          <div className="text-right text-3xl font-mono font-bold text-card-foreground min-h-[3rem] flex items-center justify-end overflow-hidden">
            {display}
          </div>
        </div>

        {/* Button Grid */}
        <div className="grid grid-cols-8 gap-2">
          {/* Memory Functions */}
          <Button variant="outline" size="sm" onClick={() => memoryOperation("MC")}>
            MC
          </Button>
          <Button variant="outline" size="sm" onClick={() => memoryOperation("MR")}>
            MR
          </Button>
          <Button variant="outline" size="sm" onClick={() => memoryOperation("M+")}>
            M+
          </Button>
          <Button variant="outline" size="sm" onClick={() => memoryOperation("M-")}>
            M-
          </Button>
          <Button variant="outline" size="sm" onClick={() => memoryOperation("MS")}>
            MS
          </Button>
          <Button variant="outline" size="sm" onClick={clear}>
            C
          </Button>
          <Button variant="outline" size="sm" onClick={() => performFunction("±")}>
            ±
          </Button>
          <Button variant="destructive" size="sm" onClick={() => performOperation("÷")}>
            ÷
          </Button>

          {/* Scientific Functions Row 1 */}
          <Button variant="secondary" size="sm" onClick={() => performFunction("sin")}>
            sin
          </Button>
          <Button variant="secondary" size="sm" onClick={() => performFunction("cos")}>
            cos
          </Button>
          <Button variant="secondary" size="sm" onClick={() => performFunction("tan")}>
            tan
          </Button>
          <Button variant="secondary" size="sm" onClick={() => performFunction("log")}>
            log
          </Button>
          <Button variant="secondary" size="sm" onClick={() => performFunction("ln")}>
            ln
          </Button>
          <Button variant="outline" size="sm" onClick={() => inputNumber("7")}>
            7
          </Button>
          <Button variant="outline" size="sm" onClick={() => inputNumber("8")}>
            8
          </Button>
          <Button variant="outline" size="sm" onClick={() => inputNumber("9")}>
            9
          </Button>

          {/* Scientific Functions Row 2 */}
          <Button variant="secondary" size="sm" onClick={() => performFunction("asin")}>
            asin
          </Button>
          <Button variant="secondary" size="sm" onClick={() => performFunction("acos")}>
            acos
          </Button>
          <Button variant="secondary" size="sm" onClick={() => performFunction("atan")}>
            atan
          </Button>
          <Button variant="secondary" size="sm" onClick={() => performFunction("sqrt")}>
            √
          </Button>
          <Button variant="secondary" size="sm" onClick={() => performFunction("x²")}>
            x²
          </Button>
          <Button variant="outline" size="sm" onClick={() => inputNumber("4")}>
            4
          </Button>
          <Button variant="outline" size="sm" onClick={() => inputNumber("5")}>
            5
          </Button>
          <Button variant="outline" size="sm" onClick={() => inputNumber("6")}>
            6
          </Button>

          {/* Scientific Functions Row 3 */}
          <Button variant="secondary" size="sm" onClick={() => insertConstant("π")}>
            π
          </Button>
          <Button variant="secondary" size="sm" onClick={() => insertConstant("e")}>
            e
          </Button>
          <Button variant="secondary" size="sm" onClick={() => performFunction("e^x")}>
            e^x
          </Button>
          <Button variant="secondary" size="sm" onClick={() => performFunction("10^x")}>
            10^x
          </Button>
          <Button variant="secondary" size="sm" onClick={() => performFunction("1/x")}>
            1/x
          </Button>
          <Button variant="outline" size="sm" onClick={() => inputNumber("1")}>
            1
          </Button>
          <Button variant="outline" size="sm" onClick={() => inputNumber("2")}>
            2
          </Button>
          <Button variant="outline" size="sm" onClick={() => inputNumber("3")}>
            3
          </Button>

          {/* Bottom Row */}
          <Button variant="secondary" size="sm" onClick={() => performFunction("x!")}>
            x!
          </Button>
          <Button variant="secondary" size="sm" onClick={() => performOperation("mod")}>
            mod
          </Button>
          <Button variant="secondary" size="sm" onClick={() => performOperation("^")}>
            x^y
          </Button>
          <Button variant="outline" size="sm" onClick={() => inputNumber("0")} className="col-span-2">
            0
          </Button>
          <Button variant="outline" size="sm" onClick={inputDecimal}>
            .
          </Button>
          <Button variant="primary" size="sm" onClick={() => performOperation("+")}>
            +
          </Button>
          <Button variant="primary" size="sm" onClick={() => performOperation("-")}>
            -
          </Button>

          {/* Operations */}
          <Button variant="primary" size="sm" onClick={() => performOperation("×")} className="col-span-2">
            ×
          </Button>
          <Button variant="primary" size="sm" onClick={calculate} className="col-span-6">
            =
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
