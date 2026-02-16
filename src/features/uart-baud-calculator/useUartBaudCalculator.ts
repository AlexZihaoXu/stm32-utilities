import { useMemo, useState } from "react";
import { calculateBaudRate } from "./utils";
import { Oversampling } from "./types";

export interface UseUartBaudCalculatorReturn {
    sysClockMhz: number;
    setSysClockMhz: (value: number) => void;
    apbPrescaler: number;
    setApbPrescaler: (value: number) => void;
    desiredBaud: number;
    setDesiredBaud: (value: number) => void;
    oversampling: Oversampling;
    setOversampling: (value: Oversampling) => void;
    selectedInstance: string;
    setSelectedInstance: (value: string) => void;
    result: ReturnType<typeof calculateBaudRate>;
    uartClockHz: number;
}

export function useUartBaudCalculator(): UseUartBaudCalculatorReturn {
    const [sysClockMhz, setSysClockMhz] = useState<number>(72);
    const [apbPrescaler, setApbPrescaler] = useState<number>(1);
    const [desiredBaud, setDesiredBaud] = useState<number>(115200);
    const [oversampling, setOversampling] = useState<Oversampling>("16");
    const [selectedInstance, setSelectedInstance] = useState<string>("USART1");

    const uartClockHz = useMemo(
        () => (sysClockMhz * 1_000_000) / apbPrescaler,
        [sysClockMhz, apbPrescaler]
    );

    const result = useMemo(
        () => calculateBaudRate(uartClockHz, desiredBaud, oversampling),
        [uartClockHz, desiredBaud, oversampling]
    );

    return {
        sysClockMhz,
        setSysClockMhz,
        apbPrescaler,
        setApbPrescaler,
        desiredBaud,
        setDesiredBaud,
        oversampling,
        setOversampling,
        selectedInstance,
        setSelectedInstance,
        result,
        uartClockHz,
    };
}
