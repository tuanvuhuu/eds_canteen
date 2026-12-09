import React from 'react';
import styles from './card.module.css';
import clsx from 'clsx';
interface ICardProps extends React.HTMLAttributes<HTMLDivElement> {

}
const Card = (props: ICardProps) => {
    return (
        <div
            {...props}
            className={clsx("rounded-3 p-3 border", props.className)}

        >
            {props.children}
        </div>
    );
};

export default Card;