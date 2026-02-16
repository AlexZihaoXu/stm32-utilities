import DefaultLayout from "@/layouts/default";
import { UartBaudCalculator } from "@/features/uart-baud-calculator";

export default function UartBaudCalculatorPage() {
    return (
        <DefaultLayout>
            <UartBaudCalculator />
        </DefaultLayout>
    );
}
