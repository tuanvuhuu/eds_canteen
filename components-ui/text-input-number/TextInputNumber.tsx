import { useEffect, useState } from "react";
import { NumericFormat } from "react-number-format";
import TextInput from "../text-input";
import { IMyTextInputProps } from "../text-input/TextInput";

interface ITextInputNumberProps
    extends Omit<IMyTextInputProps, "value" | "onValueChanged"> {
    // value: number;
    value?: number | string | null;
    onValueChanged: (value: number) => void;
    isSoAm?: boolean;
    isAlignRight?: boolean;
    isZeroNumber?: boolean;
    isAllowReturnUndefinedValue?: boolean
}

const TextInputNumber = (props: ITextInputNumberProps) => {
    const {
        value,
        onValueChanged,
        isSoAm,
        isAlignRight,
        isZeroNumber,
        disabled,
        ...rest
    } = props;

    const [internalValue, setInternalValue] = useState<number | string | undefined>(
        value ?? (isZeroNumber ? 0 : undefined)
    );

    useEffect(() => {
        setInternalValue(value ?? (isZeroNumber ? 0 : undefined));
    }, [value, isZeroNumber]);
    console.log({
        internalValue,
        x: value
    });


    return (
        <NumericFormat
            //   {...rest}
            customInput={TextInput}
            value={internalValue}
            thousandSeparator=" "
            decimalSeparator=","
            decimalScale={2}
            allowNegative={!!isSoAm}
            inputMode="decimal"
            className={isAlignRight ? "input-align-right" : undefined}
            disabled={disabled}
            onValueChange={(values) => {
                // Chỉ lưu tạm
                setInternalValue(values.value === "" ? undefined : values.floatValue);
            }}
            onBlur={() => {
                if (internalValue === undefined || internalValue === null || internalValue === "") {
                    onValueChanged(props.isAllowReturnUndefinedValue ? undefined as any : 0);
                } else {
                    if (Number(internalValue) !== Number(props.value))
                        onValueChanged(Number(internalValue));
                }
            }}
        />
    );
};

export default TextInputNumber;