export type Oversampling = "16" | "8";

export interface SelectOption {
    key: string;
    label: string;
}

export interface BaudRateResult {
    brr: number;
    mantissa: number;
    fraction: number;
    actualBaud: number;
    errorPercent: number;
    usartDiv: number;
}
