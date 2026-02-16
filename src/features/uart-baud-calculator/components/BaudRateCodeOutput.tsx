import { useMemo } from "react";
import { Tab, Tabs } from "@heroui/tabs";
import { Card, CardBody } from "@heroui/card";
import Editor from "@monaco-editor/react";
import { generateBaudRateCode } from "../utils";
import { Oversampling } from "../types";
import { useAppTheme } from "@/context/theme";

interface BaudRateCodeOutputProps {
    instance: string;
    brr: number;
    desiredBaud: number;
    uartClockHz: number;
    oversampling: Oversampling;
}

export function BaudRateCodeOutput({
    instance,
    brr,
    desiredBaud,
    uartClockHz,
    oversampling,
}: BaudRateCodeOutputProps) {
    const { theme } = useAppTheme();
    const editorTheme = theme === "light" ? "vs" : "vs-dark";

    const { hal, register } = useMemo(
        () => generateBaudRateCode(instance, brr, desiredBaud, uartClockHz, oversampling),
        [instance, brr, desiredBaud, uartClockHz, oversampling]
    );

    return (
        <Tabs aria-label="Code output" className="w-full">
            <Tab key="hal" title="HAL Init">
                <Card>
                    <CardBody>
                        <div className="mb-2 text-sm text-default-600">
                            Use in your <span className="font-mono">MX_{instance}_Init()</span> or UART init.
                        </div>
                        <Editor
                            height="30vh"
                            defaultLanguage="c"
                            value={hal}
                            theme={editorTheme}
                            options={{
                                readOnly: true,
                                minimap: { enabled: false },
                                fontSize: 13,
                                lineNumbers: "on",
                                scrollBeyondLastLine: false,
                            }}
                        />
                    </CardBody>
                </Card>
            </Tab>
            <Tab key="register" title="Register (BRR)">
                <Card>
                    <CardBody>
                        <div className="mb-2 text-sm text-default-600">
                            Direct BRR register setup (e.g. for low-level or custom init).
                        </div>
                        <Editor
                            height="30vh"
                            defaultLanguage="c"
                            value={register}
                            theme={editorTheme}
                            options={{
                                readOnly: true,
                                minimap: { enabled: false },
                                fontSize: 13,
                                lineNumbers: "on",
                                scrollBeyondLastLine: false,
                            }}
                        />
                    </CardBody>
                </Card>
            </Tab>
        </Tabs>
    );
}
