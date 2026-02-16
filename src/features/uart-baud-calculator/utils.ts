import { BaudRateResult, Oversampling } from "./types";

/**
 * Compute USART BRR and actual baud rate for STM32.
 * BRR stores USARTDIV with 4 fractional bits: BRR = (mantissa << 4) | fraction.
 * 16x oversampling: Baud = fCK / (16 * USARTDIV) => USARTDIV = fCK / (16 * Baud)
 * 8x oversampling:  Baud = fCK / (8 * USARTDIV)  => USARTDIV = fCK / (8 * Baud)
 */
export function calculateBaudRate(
    uartClockHz: number,
    desiredBaud: number,
    oversampling: Oversampling
): BaudRateResult | null {
    if (desiredBaud <= 0 || uartClockHz <= 0) {
        return null;
    }

    const divisor = oversampling === "16" ? 16 : 8;
    const usartDiv = uartClockHz / (divisor * desiredBaud);

    // BRR: 12-bit on many STM32 (BRR[11:4] = mantissa, BRR[3:0] = fraction)
    // USARTDIV = mantissa + fraction/16
    const mantissa = Math.floor(usartDiv);
    const fracPart = usartDiv - mantissa;
    const fraction = Math.round(fracPart * 16) & 0x0f;

    // If rounding fraction to 16 would overflow mantissa, clamp and recompute
    let finalMantissa = mantissa;
    let finalFraction = fraction;
    if (finalMantissa >= 0x1000) {
        // BRR is 12-bit max; mantissa is 8 bits (BRR[11:4]), fraction 4 bits
        return null;
    }

    const brr = (finalMantissa << 4) | finalFraction;
    const effectiveDiv = finalMantissa + finalFraction / 16;
    const actualBaud = uartClockHz / (divisor * effectiveDiv);
    const errorPercent = ((actualBaud - desiredBaud) / desiredBaud) * 100;

    return {
        brr,
        mantissa: finalMantissa,
        fraction: finalFraction,
        actualBaud,
        errorPercent,
        usartDiv: effectiveDiv,
    };
}

/** Extract HAL handle suffix (e.g. USART1 -> 1, UART4 -> 4). */
function getInstanceNum(instance: string): string {
    const match = instance.match(/(\d+)$/);
    return match ? match[1] : "1";
}

/**
 * Generate C code snippet for initializing USART baud rate (HAL or register).
 */
export function generateBaudRateCode(
    instance: string,
    brr: number,
    desiredBaud: number,
    uartClockHz: number,
    oversampling: Oversampling
): { hal: string; register: string } {
    const instanceLower = instance.toLowerCase();
    const num = getInstanceNum(instance);

    const hal = `/* ${instance} Baud Rate Configuration */
/* UART Clock: ${(uartClockHz / 1_000_000).toFixed(2)} MHz, Target: ${desiredBaud} baud, Oversampling: ${oversampling}x */

huart${num}.Instance = ${instance};
huart${num}.Init.BaudRate = ${desiredBaud};
huart${num}.Init.OverSampling = ${oversampling === "8" ? "UART_OVERSAMPLING_8" : "UART_OVERSAMPLING_16"};
// ... other init (WordLength, StopBits, Parity, Mode, etc.) ...
// HAL computes BRR from BaudRate; equivalent manual BRR = 0x${brr.toString(16).toUpperCase().padStart(3, "0")}
`;

    const register = `/* ${instance} - Direct BRR (clock ${(uartClockHz / 1_000_000).toFixed(2)} MHz, ${desiredBaud} baud, ${oversampling}x oversampling) */
#define ${instance}_BRR_VALUE  0x${brr.toString(16).toUpperCase().padStart(3, "0")}  /* Mantissa=${(brr >> 4) & 0xff}, Fraction=${brr & 0x0f} */

h${instanceLower}.Instance->BRR = ${instance}_BRR_VALUE;
`;
    return { hal, register };
}
