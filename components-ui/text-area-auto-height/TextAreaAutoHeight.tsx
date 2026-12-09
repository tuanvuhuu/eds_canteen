import { Textarea, TextareaProps } from '@primer/react';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

import clsx from 'clsx';
import useAutosizeTextArea from '../../hooks/useAutosizeTextArea';
import styles from './TextAreaAutoHeight.module.css';
interface ITextAreaAutoHeightProps extends TextareaProps {
    isAutoFocus?: boolean,
    onValueChanged?: (value: string) => void,
    isNoBorder?: boolean
}
const TextAreaAutoHeight = (props: ITextAreaAutoHeightProps) => {

    const [value, setValue] = useState("");
    const textAreaRef = useRef<HTMLTextAreaElement>(null);
    useAutosizeTextArea(textAreaRef.current, value);
    useLayoutEffect(() => {
        if (props.defaultValue) {
            setValue(props.defaultValue.toString())

        }
        if (props.isAutoFocus) {
            textAreaRef.current?.focus()
        }
    }, [props.defaultValue, props.isAutoFocus])
    useEffect(() => {
        if (textAreaRef.current) {
            textAreaRef.current.value = props.defaultValue?.toString() ?? ""
        }
    }, [props.defaultValue])
    // Textarea v38 gắn className lên span bọc ngoài (nơi sx cũ áp vào), không phải <textarea>
    const { className, ...textareaProps } = props;
    const handleChange = (evt: React.ChangeEvent<HTMLTextAreaElement>) => {
        const val = evt.target?.value;
        setValue(val);
        if (props.onChange) {
            props.onChange(evt);
        }
    };
    return (
        <>
            <Textarea
                rows={props.rows ?? 1}
                {
                ...textareaProps
                }
                resize='none'
                className={clsx(styles.textarea, props.isNoBorder && styles.noBorder, className)}
                defaultValue={props.defaultValue}
                ref={textAreaRef}
                onChange={handleChange}
                onBlur={(e) => {
                    if (props.onValueChanged) {
                        props.onValueChanged(e.target.value)
                    }
                    props.onBlur?.(e)

                }}

            />
        </>
    );
};

export default TextAreaAutoHeight;