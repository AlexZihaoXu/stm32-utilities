import { Route, Routes } from "react-router-dom";

import IndexPage from "@/pages/index";
import PWMCalculator from "./pages/pwm_calculator";
import UartBaudCalculatorPage from "./pages/uart_baud_calculator";

function App() {
  return (
    <Routes>
      <Route element={<IndexPage />} path="/" />
      <Route element={<PWMCalculator />} path="/pwm-calculator" />
      <Route element={<UartBaudCalculatorPage />} path="/uart-baud-calculator" />
    </Routes>
  );
}

export default App;
