import { SelectOption } from "./types";

export const COMMON_BAUD_RATES: SelectOption[] = [
    { key: "300", label: "300" },
    { key: "1200", label: "1200" },
    { key: "2400", label: "2400" },
    { key: "4800", label: "4800" },
    { key: "9600", label: "9600" },
    { key: "19200", label: "19200" },
    { key: "38400", label: "38400" },
    { key: "57600", label: "57600" },
    { key: "115200", label: "115200" },
    { key: "230400", label: "230400" },
    { key: "460800", label: "460800" },
    { key: "921600", label: "921600" },
    { key: "1000000", label: "1000000" },
    { key: "2000000", label: "2000000" },
    { key: "3000000", label: "3000000" },
];

export const APB_PRESCALER_OPTIONS: SelectOption[] = [
    { key: "1", label: "1 (no division)" },
    { key: "2", label: "2" },
    { key: "4", label: "4" },
    { key: "8", label: "8" },
    { key: "16", label: "16" },
];

export const USART_INSTANCES: SelectOption[] = [
    { key: "USART1", label: "USART1" },
    { key: "USART2", label: "USART2" },
    { key: "USART3", label: "USART3" },
    { key: "UART4", label: "UART4" },
    { key: "UART5", label: "UART5" },
    { key: "USART6", label: "USART6" },
];
