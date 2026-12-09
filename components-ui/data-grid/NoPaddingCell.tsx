import React, { useEffect, useRef } from 'react';
import styles from "./DataGrid.module.css";
import clsx from 'clsx';

interface INoPaddingCellProps extends React.HTMLAttributes<HTMLDivElement> {
}

const NoPaddingCell = (props: INoPaddingCellProps) => {
   
    return (
        <div
            {...props}
            className={clsx(styles.noPaddingCell,  props.className)}
        >
        </div>
    );
};

export default NoPaddingCell;