import { Input } from "@heroui/input";
import { Select, SelectItem } from "@heroui/select";
import { Divider } from "@heroui/divider";
import { useUartBaudCalculator } from "./useUartBaudCalculator";
import { BaudRateCodeOutput } from "./components/BaudRateCodeOutput";
import {
    APB_PRESCALER_OPTIONS,
    COMMON_BAUD_RATES,
    USART_INSTANCES,
} from "./constants";

export function UartBaudCalculator() {
    const {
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
    } = useUartBaudCalculator();

    return (
        <>
            <h1>UART Baud Rate Calculator</h1>
            <p className="mt-4 text-lg text-default-700">
                Compute USART BRR (Baud Rate Register) values for STM32. Enter your UART clock and target baud rate to get the BRR value, actual baud rate, and error.
            </p>

            <div className="mt-8 flex flex-col gap-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <Input
                        isRequired
                        label="System Clock (MHz)"
                        type="number"
                        value={sysClockMhz.toString()}
                        onValueChange={(v) => setSysClockMhz(Number(v))}
                        min="1"
                        max="500"
                    />
                    <Select
                        label="APB Prescaler (UART clock = SysClk / prescaler)"
                        selectedKeys={[apbPrescaler.toString()]}
                        onSelectionChange={(keys) => {
                            const k = Array.from(keys)[0];
                            if (k) setApbPrescaler(Number(k));
                        }}
                    >
                        {APB_PRESCALER_OPTIONS.map((opt) => (
                            <SelectItem key={opt.key} textValue={opt.label}>
                                {opt.label}
                            </SelectItem>
                        ))}
                    </Select>
                    <Input
                        isRequired
                        label="Desired Baud Rate"
                        type="number"
                        value={desiredBaud.toString()}
                        onValueChange={(v) => setDesiredBaud(Number(v))}
                        min="1"
                    />
                    <Select
                        label="Common baud rates"
                        selectedKeys={desiredBaud.toString()}
                        onSelectionChange={(keys) => {
                            const k = Array.from(keys)[0];
                            if (k) setDesiredBaud(Number(k));
                        }}
                        description="Quick select"
                    >
                        {COMMON_BAUD_RATES.map((opt) => (
                            <SelectItem key={opt.key} textValue={opt.label}>
                                {opt.label}
                            </SelectItem>
                        ))}
                    </Select>
                    <Select
                        label="Oversampling"
                        selectedKeys={[oversampling]}
                        onSelectionChange={(keys) => {
                            const k = Array.from(keys)[0];
                            if (k === "8" || k === "16") setOversampling(k);
                        }}
                        description="16x = standard, 8x = higher baud range"
                    >
                        <SelectItem key="16" textValue="16x">
                            16x (standard)
                        </SelectItem>
                        <SelectItem key="8" textValue="8x">
                            8x
                        </SelectItem>
                    </Select>
                    <Select
                        label="USART Instance"
                        selectedKeys={[selectedInstance]}
                        onSelectionChange={(keys) => {
                            const k = Array.from(keys)[0];
                            if (typeof k === "string") setSelectedInstance(k);
                        }}
                        description="For code generation"
                    >
                        {USART_INSTANCES.map((opt) => (
                            <SelectItem key={opt.key} textValue={opt.label}>
                                {opt.label}
                            </SelectItem>
                        ))}
                    </Select>
                </div>

                <div className="border border-default-200 rounded-lg p-4 bg-default-50">
                    <h3 className="text-lg font-semibold mb-3">UART Clock & Result</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <div className="flex justify-between items-center py-1.5 border-b border-default-200 gap-4">
                                <span className="text-sm text-default-700">UART clock</span>
                                <span className="font-mono font-semibold">
                                    {(uartClockHz / 1_000_000).toFixed(2)} MHz
                                </span>
                            </div>
                        </div>
                        {result ? (
                            <>
                                <div className="flex justify-between items-center py-1.5 border-b border-default-200 gap-4">
                                    <span className="text-sm text-default-700">BRR value</span>
                                    <span className="font-mono font-semibold">
                                        0x{result.brr.toString(16).toUpperCase().padStart(3, "0")} ({result.brr})
                                    </span>
                                </div>
                                <div className="flex justify-between items-center py-1.5 border-b border-default-200 gap-4">
                                    <span className="text-sm text-default-700">Mantissa / Fraction</span>
                                    <span className="font-mono font-semibold">
                                        {result.mantissa} / {result.fraction}
                                    </span>
                                </div>
                                <div className="flex justify-between items-center py-1.5 border-b border-default-200 gap-4">
                                    <span className="text-sm text-default-700">Actual baud rate</span>
                                    <span className="font-mono font-semibold">
                                        {result.actualBaud.toLocaleString(undefined, { maximumFractionDigits: 2 })} baud
                                    </span>
                                </div>
                                <div className="flex justify-between items-center py-1.5 border-b border-default-200 gap-4">
                                    <span className="text-sm text-default-700">Error</span>
                                    <span
                                        className={`font-mono font-semibold ${
                                            Math.abs(result.errorPercent) > 2
                                                ? "text-danger"
                                                : Math.abs(result.errorPercent) > 0.5
                                                  ? "text-warning"
                                                  : "text-success"
                                        }`}
                                    >
                                        {result.errorPercent >= 0 ? "+" : ""}
                                        {result.errorPercent.toFixed(3)}%
                                    </span>
                                </div>
                            </>
                        ) : (
                            <p className="text-default-500 col-span-2">Invalid parameters (e.g. baud too high for clock).</p>
                        )}
                    </div>
                </div>

                <Divider className="my-2" />

                {result && (
                    <>
                        <h2 className="text-2xl font-bold">Generated Code</h2>
                        <p className="text-default-600 mb-4">
                            Use these snippets in your STM32 project to configure the UART baud rate.
                        </p>
                        <BaudRateCodeOutput
                            instance={selectedInstance}
                            brr={result.brr}
                            desiredBaud={desiredBaud}
                            uartClockHz={uartClockHz}
                            oversampling={oversampling}
                        />
                    </>
                )}
            </div>
        </>
    );
}
