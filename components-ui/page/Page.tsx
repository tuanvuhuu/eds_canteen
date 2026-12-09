import clsx from 'clsx';
import React from 'react';
import { Helmet } from 'react-helmet';
import { useCommonContext } from '../../contexts/common';
import { useWindowSize } from '../../hooks/useWindowSize';
import styles from './Page.module.css';
export interface IPageProps {
    height?: number
    title?: string
    className?: string
    style?: React.CSSProperties
    children?: React.ReactNode
}
const Page = (props: IPageProps) => {
    const { height } = useWindowSize();
    const { translate } = useCommonContext();
    return (
        <>
            <Helmet>
                <title>{translate(props.title)}</title>
            </Helmet>
            <div
                className={clsx(styles.page, props.className)}
                style={{ '--page-min-height': `${height - 54}px`, ...props.style } as React.CSSProperties}
            >
                {props.children}
            </div>
        </>
    );
};

export default Page;
