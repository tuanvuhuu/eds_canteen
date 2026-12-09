import React, { createContext, useContext, useMemo, useRef, useState } from 'react';
import Draggable from 'react-draggable';
import styles from './drag-container.module.css';
import clsx from 'clsx';
interface IDraggingId {
    id: any,
    x: number,
    y: number,
    width: number,
    height: number,

}
interface IDragContainerContext {
    onStart: (e: any, elementData: any, data: any, id?: any) => void
    onDrag: (e: any, elementData: any, data: any) => void
    onStop: (e: any, elementData: any, data: any) => void,
    dropElementRef: any,
    hoverKey?: string,
    draggingId?: IDraggingId
}
const DragContainerContext = createContext<IDragContainerContext>({
    onStart: () => { },
    onDrag: () => { },
    onStop: () => { },
    dropElementRef: {},
});
interface IDragContainerProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactElement,
    onDropped: (data: any, key: string) => void
}
interface IDragContainerDraggableProps {
    id: string,
    data: any,
    children: React.ReactNode,
    dragRender?: () => React.ReactNode
}
interface IDragContainerDropableProps extends React.HTMLAttributes<HTMLDivElement> {
    id: string,
    data: any
}
const DragContainerDraggable = (props: IDragContainerDraggableProps) => {
    const { onDrag, onStart, onStop, draggingId } = useContext<IDragContainerContext>(DragContainerContext);
    const isDragging = useMemo(() => {
        if (draggingId && props.id === draggingId?.id) {
            return true;
        }
        return false;
    }, [props.id, draggingId])
    const style = useMemo(() => {
        if (draggingId && props.id === draggingId?.id) {
            return {
                zIndex: 1000,
                position: "fixed",
                top: draggingId.y,
                left: draggingId.x,
                width: draggingId.width,
                height: draggingId.height
            }
        }
        return undefined;
    }, [props.id, draggingId])
   

    if (isDragging && props.dragRender) {
        return (
            <Draggable key={props.id}
                onStart={(e, elementData) => { onStart(e, elementData, props.data, props.id) }}
                onStop={(e, elementData) => { onStop(e, elementData, props.data) }}
                onDrag={(e, elementData) => { onDrag(e, elementData, props.data) }}
                position={{ x: 0, y: 0 }}
            >
                <div>
                    {props.dragRender()}
                </div>
            </Draggable>
        );
    }

    return (
        <Draggable key={props.id}
            onStart={(e, elementData) => { onStart(e, elementData, props.data, props.id) }}
            onStop={(e, elementData) => { onStop(e, elementData, props.data) }}
            onDrag={(e, elementData) => { onDrag(e, elementData, props.data) }}
            position={{ x: 0, y: 0 }}
        >

            {props.children}


        </Draggable>
    );
}
const DragContainerDropable = (props: IDragContainerDropableProps) => {
    const { dropElementRef, hoverKey } = useContext<IDragContainerContext>(DragContainerContext);

    return (
        <div {...props}
            ref={(el) => (
                dropElementRef.current[props.id] = el
            )}
            className={clsx("rounded-2", ((props.id === hoverKey && hoverKey)) && styles.dragContainerDropable_box_idHoverKey, props.className)}
        >

        </div>
    );
}
const DragContainer = (props: IDragContainerProps) => {
    const [hoverKey, setHoverKey] = useState<string>();
    const [draggingId, setDraggingId] = useState<IDraggingId | undefined>({
        id: "", x: 0, y: 0, width: 0,
        height: 0
    });
    const _dropElementRef = useRef<any>({});

    const handleStart = (e: any, elementData: any, data: any, id?: any) => {
        const r = elementData.node.getBoundingClientRect();
        const x = r.left
        const y = r.top;

        setDraggingId({
            id: id ?? "",
            x,
            y,
            width: r.width,
            height: r.height,
        });


    };
    const handleDrag = (e: any, elementData: any, data: any) => {
        const r = elementData.node.getBoundingClientRect();
        const x = r.left + elementData.node.offsetWidth / 2;
        const y = r.top + elementData.node.offsetHeight / 2;
        const keys = (Object.keys(_dropElementRef.current));
        const keys1 = keys.filter(x => x.split("_")[2] !== "0");
        let targeKey = keys1.find(key => {
            const el = _dropElementRef.current[key.toString()];
            if (!el) return false;
            const rect = el.getBoundingClientRect();

            const isTarget = x >= rect.left &&
                x <= rect.right &&
                y >= rect.top &&
                y <= rect.bottom;
            return isTarget;
        })
        if (!targeKey) {
            targeKey = keys.find(key => {
                const el = _dropElementRef.current[key.toString()];
                if (!el) return false;
                const rect = el.getBoundingClientRect();

                const isTarget = x >= rect.left &&
                    x <= rect.right &&
                    y >= rect.top &&
                    y <= rect.bottom;
                return isTarget;
            })
        }


        if (targeKey) {
            setHoverKey(targeKey);
        }
        else {
            setHoverKey(undefined);
        }

    };
    const handleStop = (e: any, elementData: any, data: any) => {
        // const x = data.x + data.node.offsetWidth / 2; 
        // const y = data.y + data.node.offsetHeight / 2;
        setDraggingId(undefined)
        const r = elementData.node.getBoundingClientRect();
        const x = r.left + elementData.node.offsetWidth / 2;
        const y = r.top + elementData.node.offsetHeight / 2;
        const keys = Object.keys(_dropElementRef.current);
        let targeKey: any = "";
        if (!targeKey) {
            targeKey = keys.find(key => {
                const el = _dropElementRef.current[key.toString()];
                if (!el) return false;
                const rect = el.getBoundingClientRect();

                const isTarget = x >= rect.left &&
                    x <= rect.right &&
                    y >= rect.top &&
                    y <= rect.bottom;
                return isTarget;
            })
        }

        if (targeKey) {
          
            props.onDropped(data, targeKey)
            
        }
        elementData.node.style.transform = 'translate(0px, 0px)';
        setHoverKey(undefined);
        return;
    };
    const contextValue: IDragContainerContext = {
        onDrag: handleDrag,
        onStart: handleStart,
        onStop: handleStop,
        dropElementRef: _dropElementRef,
        hoverKey,
        draggingId
    };

    return (

        <DragContainerContext.Provider value={contextValue}>
            <div
                {...props}
            >
                {props.children}
            </div >
        </DragContainerContext.Provider>
    );
};
DragContainer.Draggable = DragContainerDraggable;
DragContainer.Dropable = DragContainerDropable;

export default DragContainer;