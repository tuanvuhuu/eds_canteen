import styles from "./place-holder.module.css";

interface IPlaceHolderProps {
    lineNumber?: number
    className?: string
    title?: string
    lineHeight?: number
}
const PlaceHolder = (props: IPlaceHolderProps) => {
    const lineNumber = props.lineNumber || 3;
    let lines = [];
    for (let index = 0; index < lineNumber; index++) {
        lines.push(index)
    }
    return (

        <div className={props.className} title={props.title} style={{ lineHeight: props.lineHeight }}>
            {lines.map(x => {
                return (
                    <div key={x} className={styles.loadingLine} style={{ width: `${(x === 1 ? 100 : 50 + Math.random() * 50)}%` }}>
                        <div className={styles.activity}></div>
                    </div>
                )
            })}
        </div>

    )
}
export { PlaceHolder };
