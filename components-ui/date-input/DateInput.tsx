import { AlertIcon, ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon, CalendarIcon } from "@primer/octicons-react";
import { ActionList, ActionMenu, AnchoredOverlay, IconButton, TextInput } from "@primer/react";
import clsx from "clsx";
import moment from "moment";
import { useEffect, useMemo, useState } from "react";
import Button from "../button";
import { IMyTextInputProps } from "../text-input/TextInput";
import styles from "./DateInput.module.css";
interface IDateInputProps extends Omit<IMyTextInputProps, 'value' | 'onValueChanged'> {
    value?: string
    onValueChanged: (ddMMyyyy: string, date: Date) => void;
    width?: any
}

const days = [
    { id: 2, name: "Th 2", name_en: "Mon" },
    { id: 3, name: "Th 3", name_en: "Mon" },
    { id: 4, name: "Th 4", name_en: "Mon" },
    { id: 5, name: "Th 5", name_en: "Mon" },
    { id: 6, name: "Th 6", name_en: "Mon" },
    { id: 7, name: "Th 7", name_en: "Mon" },
    { id: 8, name: "CN", name_en: "Mon" },
]
// HÃ m kiá»ƒm tra ngÃ y thÃ¡ng há»£p lá»‡
const isValidDate = (day: string, month: string, year: string) => {
    const d = parseInt(day, 10);
    const m = parseInt(month, 10);
    const y = parseInt(year, 10);

    if (m < 1 || m > 12) return false;
    const maxDays = new Date(y, m, 0).getDate();
    if (d < 1 || d > maxDays) return false;
    if (y < 1900 || y > 9999) return false;
    return true;
};

const DateInput = (props: IDateInputProps) => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { onValueChanged, width, value, ...inputProps } = props;
    const [isOpenOverlay, setIsOpenOverlay] = useState(false);
    const [_year, setYear] = useState(new Date().getFullYear());
    const [_monthIdx, setMonth] = useState(new Date().getMonth());
    const [_date, setDate] = useState(new Date().getDate());
    const [tempValue, setTempValue] = useState<string>(props.value ?? "");
    useEffect(() => {
        if (props.value) {
            const digitsOnly = (props.value ?? "").replace(/\D/g, "");

            if (digitsOnly.length === 8) {
                setYear(parseInt(digitsOnly.slice(4, 8)));
                setMonth(parseInt(digitsOnly.slice(2, 4)) - 1);
                setDate(parseInt(digitsOnly.slice(0, 2)));
            }
        }
        setTempValue(props.value ?? "")
    }, [props.value])
    const isShowWarning = useMemo(() => {
        if (tempValue) {
            const formatOk = /^\d{2}\/\d{2}\/\d{4}$/.test(tempValue);
            if (!formatOk) return true;

            const digitsOnly = (tempValue ?? "").replace(/\D/g, "");
            const day = digitsOnly.slice(0, 2);
            const month = digitsOnly.slice(2, 4);
            const year = digitsOnly.slice(4, 8);

            return !isValidDate(day, month, year);
        }
        return false;
    }, [tempValue])
    // HÃ m Ä‘á»‹nh dáº¡ng chuá»—i thÃ nh dd/MM/yyyy khi nháº­p
    const formatDate = (input: string) => {

        if (!input) return "";
        const digitsOnly = input.replace(/\D/g, ""); // Chá»‰ láº¥y sá»‘

        // if (digitsOnly.length <= 2) return digitsOnly; // Chá»‰ ngÃ y
        // if (digitsOnly.length <= 4) {
        //     return `${digitsOnly.slice(0, 2)}/${digitsOnly.slice(2)}`; // NgÃ y/thÃ¡ng
        // }
        if (digitsOnly.length < 2) return digitsOnly;
        if (digitsOnly.length === 2) return `${digitsOnly.slice(0, 2)}/`;
        // if (digitsOnly.length < 4) return digitsOnly;
        if (digitsOnly.length === 4) {
            return `${digitsOnly.slice(0, 2)}/${digitsOnly.slice(2)}/`; // NgÃ y/thÃ¡ng
        }
        return `${digitsOnly.slice(0, 2)}/${digitsOnly.slice(2, 4)}/${digitsOnly.slice(4, 8)}`; // NgÃ y/thÃ¡ng/nÄƒm
    };


    // Xá»­ lÃ½ khi blur Ä‘á»ƒ kiá»ƒm tra há»£p lá»‡
    const handleBlur = () => {
        const digitsOnly = (tempValue ?? "").replace(/\D/g, "");
        if (digitsOnly.length === 8) {
            const day = digitsOnly.slice(0, 2);
            const month = digitsOnly.slice(2, 4);
            const year = digitsOnly.slice(4, 8);

            if (isValidDate(day, month, year)) {
                const formatted = `${day}/${month}/${year}`;
                setTempValue(formatted);
                props.onValueChanged(formatted, new Date(parseInt(year), parseInt(month) - 1, parseInt(day))); // Gá»­i giÃ¡ trá»‹ há»£p lá»‡ vá» parent
            } else {
                setTempValue(""); // reset when invalid on blur
            }
        } else if (digitsOnly.length > 0) {
            setTempValue(""); // reset when invalid on blur
        }
    };
    // Xá»­ lÃ½ khi ngÆ°á»i dÃ¹ng nháº­p
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const rInput = e.target.value;
        const input = e.target.value.replace(/\D/g, ""); // Chá»‰ láº¥y sá»‘
        if (input.length <= 8) { // Giá»›i háº¡n 8 chá»¯ sá»‘

            if (rInput.length >= (tempValue ?? "").length) {
                const formatted = formatDate(input);
                setTempValue(formatted);
            } else {
                setTempValue(rInput);
            }
        }
    };

    const getWeeksInMonth = (year: number, month: number) => {
        // month: 0-11 (0 lÃ  thÃ¡ng 1, 11 lÃ  thÃ¡ng 12)
        const weeks = [];
        const firstDay = new Date((isNaN(year) || isNaN(month)) ? 1 : year, month, 1);
        const lastDay = new Date((isNaN(year) || isNaN(month)) ? 1 : year, month + 1, 0); // NgÃ y cuá»‘i thÃ¡ng

        let currentDay = new Date(firstDay);
        // Báº¯t Ä‘áº§u tá»« thá»© 2 cá»§a tuáº§n Ä‘áº§u tiÃªn
        while (currentDay.getDay() !== 1) {
            currentDay.setDate(currentDay.getDate() - 1);
        }

        while (currentDay <= lastDay) {
            const weekStart = new Date(currentDay);
            const weekEnd = new Date(currentDay);
            weekEnd.setDate(weekEnd.getDate() + 6);

            // Chá»‰ thÃªm tuáº§n náº¿u cÃ³ ngÃ y thuá»™c thÃ¡ng yÃªu cáº§u
            if (weekStart <= lastDay && weekEnd >= firstDay) {
                weeks.push({
                    start: new Date(weekStart),
                    end: new Date(weekEnd > lastDay ? lastDay : weekEnd)
                });
            }

            currentDay.setDate(currentDay.getDate() + 7);
        }

        return weeks;
    }

    const weeks = getWeeksInMonth(_year, _monthIdx);
    return (
        <>

            <AnchoredOverlay
                open={isOpenOverlay}
                onClose={() => {
                    setIsOpenOverlay(false)
                }}
                overlayProps={{
                    role: 'dialog',
                    'aria-modal': true,
                    'aria-label': 'User Card Overlay',

                }}
                focusZoneSettings={{
                    disabled: true
                }}
                renderAnchor={(anchorProps) => {
                    return (
                        <div
                            {...anchorProps}
                            className="relative d-flex items-center"
                            style={{ width: props.width }}
                        >
                            <TextInput
                                {...inputProps}
                                value={tempValue ?? ""}
                                size={props.size}
                                placeholder="dd/MM/yyyy"
                                onBlur={handleBlur}
                                onChange={handleChange}
                                block
                                className={clsx(props.className, styles.input)}
                                disabled={props.disabled}
                            />
                            <IconButton icon={ChevronDownIcon} aria-label="" onClick={() => {
                                setIsOpenOverlay(true)
                            }}
                                variant="invisible"
                                className={styles.toggleButton}
                                disabled={props.disabled}
                            />
                            {(isShowWarning) &&
                                <AlertIcon
                                    size={"small"}
                                    className={styles.warningIcon}
                                />
                            }
                        </div>
                    );
                }}

            >
                <div className="p-3 d-grid gap-2">


                    <div className={styles.nav}>
                        <IconButton icon={ChevronLeftIcon} aria-label="prev"
                            variant="invisible"
                            onClick={() => {
                                setMonth(_monthIdx === 0 ? 11 : _monthIdx - 1)
                                setYear(_monthIdx === 0 ? _year - 1 : _year)
                            }}
                        />
                        <div className="flex-1 d-flex gap-1 justify-center">
                            <TextInput type="number" value={isNaN(_year) ? "" : _year}
                                onChange={(e) => {
                                    const val = e.target.value;

                                    // Cho phÃ©p xÃ³a toÃ n bá»™
                                    if (val === "") {
                                        setYear(NaN); // Táº¡m thá»i set NaN Ä‘á»ƒ khÃ´ng lá»—i
                                        return;
                                    }

                                    const num = parseInt(val, 10);
                                    if (!isNaN(num)) {
                                        setYear(num);
                                    }
                                }}
                                className={styles.yearInput}
                                leadingVisual={<div className={styles.yearLabel}>
                                    Năm
                                </div>}
                            />
                            <ActionMenu>
                                <ActionMenu.Button
                                    size="medium"
                                // variant="invisible"
                                >
                                    Tháng {_monthIdx + 1}
                                </ActionMenu.Button>
                                <ActionMenu.Overlay width="auto">
                                    <ActionList selectionVariant="single">
                                        {[
                                            "Tháng 1",
                                            "Tháng 2",
                                            "Tháng 3",
                                            "Tháng 4",
                                            "Tháng 5",
                                            "Tháng 6",
                                            "Tháng 7",
                                            "Tháng 8",
                                            "Tháng 9",
                                            "Tháng 10",
                                            "Tháng 11",
                                            "Tháng 12",
                                        ].map((month, index) => (
                                            <ActionList.Item key={index}
                                                value={index} onSelect={() => {
                                                    setMonth(index)
                                                }}
                                                selected={_monthIdx === index}
                                            >
                                                {month}
                                            </ActionList.Item>
                                        ))}
                                    </ActionList>
                                </ActionMenu.Overlay>
                            </ActionMenu>

                        </div>

                        <IconButton icon={ChevronRightIcon} aria-label="next"
                            variant="invisible"
                            onClick={() => {
                                setMonth(_monthIdx === 11 ? 0 : _monthIdx + 1)
                                setYear(_monthIdx === 11 ? _year + 1 : _year)
                            }}
                        />
                    </div>
                    <div id="calendar" className={styles.calendar}>
                        <div className={styles.week}>
                            {days.map(day => {
                                return (<div className={styles.dayName} key={day.id}>
                                    {day.name}
                                </div>);
                            })}
                        </div>
                        {weeks.map(week => {

                            return (
                                <div className={styles.week} key={week.start.getTime()}>
                                    {days.map(day => {
                                        const date = moment(week.start).add("days", day.id - 2);
                                        const isCurrentMonth = date.month() === _monthIdx;
                                        const isSelected = date.format("DD/MM/YYYY") === props.value
                                        return (
                                            <Button className={clsx(
                                                styles.day,
                                                !isCurrentMonth && styles.dayOutside,
                                                isCurrentMonth && styles.dayCurrent,
                                                isSelected && styles.daySelected,
                                            )}
                                                // size="medium"
                                                key={day.id}
                                                variant="invisible"
                                                text={`${moment(week.start).add("days", day.id - 2).date()}`}
                                                onClick={() => {
                                                    props.onValueChanged(date.format("DD/MM/YYYY"), date.toDate())
                                                }}
                                            />

                                        );
                                    })}
                                </div>
                            );
                        })}
                    </div>
                    <div className={styles.footer}>
                        <Button text={`Hôm nay ${moment().format("DD/MM/YYYY")}`}
                            variant="invisible"
                            // trailingVisual={CalendarIcon}
                            onClick={() => {
                                props.onValueChanged(moment().format("DD/MM/YYYY"), moment().toDate())
                            }}
                        />
                    </div>
                </div>

            </AnchoredOverlay >
        </>
    );
};

export default DateInput;



