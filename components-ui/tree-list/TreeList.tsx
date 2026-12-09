import { ChevronDownIcon, ChevronRightIcon, PlusIcon, SearchIcon } from '@primer/octicons-react';
import { IconButton } from '@primer/react';

import { useCommonSelectedHook } from '@/hooks/useCommonSelectedHook';
import { ReactNode, useCallback, useMemo, useState } from 'react';
import Button from '../button';
import { IDataGridFocusedCell } from '../data-grid/type/IDataGridProps';
import { IPaging } from '../data-table/DataTable';
import Text from '../text';
import TextInput from '../text-input';
import TextWithEllipse from '../text-with-ellipse';
import styles from './tree-list.module.css';
import clsx from 'clsx';
export interface ITreeListColumn {
    caption?: string,
    dataField?: string,
    isMainColumn?: boolean,
    cellRender?: (data: any) => JSX.Element,
    headerRender?: () => ReactNode,
    width?: string;
    align?: "left" | "center" | "right" | undefined;
    left?: number;
    right?: number;
    isAllowFocus?: boolean;

}

interface ITreeListProps {
    data: any[],
    columns: ITreeListColumn[],
    parentIdFieldName: string,
    editingData?: any,
    onAddOrEditClick?: (data: any) => void,
    addOrEditComponentRender?: (data: any, level?: number) => ReactNode,
    selectedId?: number,
    onSelectedIdChanged?: (id: number) => void,
    isAllowInsert?: boolean,
    isAllowDelete?: boolean,
    isAllowUpdate?: boolean,
    paging?: IPaging;
    title?: string;
    titleComponent?: React.ReactNode;
    subTitle?: string;
    subTitleComponent?: React.ReactNode;
    actionComponent?: React.ReactNode;
    height?: string;
    searchEnable?: boolean;
    focusedCell?: IDataGridFocusedCell
}
interface IRowsProps {
    data: any[],
    parentId: number,
    columns: ITreeListColumn[],
    level: number,
    editingData?: any,
    selectedId?: number
    addOrEditComponentRender?: (data: any, level?: number) => ReactNode,
    onAddOrEditClick?: (data: any) => void,
    onSelectedIdChanged?: (id: number) => void;
    focusedCell?: IDataGridFocusedCell;
    mainColor?: string;
    isAllowInsert?: boolean,
    isAllowDelete?: boolean,
    isAllowUpdate?: boolean,
    parentIdFieldName?: string,

}
interface IRowProps {
    data: any,
    parentId: number,
    columns: ITreeListColumn[],
    level: number,
    editingData?: any,
    addOrEditComponentRender?: (data: any, level?: number) => ReactNode,
    onAddOrEditClick?: (data: any) => void,
    selectedId?: number,
    onSelectedIdChanged?: (id: number) => void,
    focusedCell?: IDataGridFocusedCell;
    mainColor?: string;
    isAllowInsert?: boolean,
    isAllowDelete?: boolean,
    isAllowUpdate?: boolean,
    parentIdFieldName?: string,

}
const Rows = (props: IRowsProps) => {
    const { data, editingData, addOrEditComponentRender, onAddOrEditClick } = props;
    // console.log({
    //     rowsisAllowInsert: props.isAllowInsert
    // });

    return (
        <>
            {data.map(rowData => {
                return (
                    <Row
                        key={rowData.id}
                        data={rowData}
                        columns={props.columns}
                        level={props.level}
                        parentId={rowData.id}
                        editingData={editingData}
                        addOrEditComponentRender={addOrEditComponentRender}
                        onAddOrEditClick={onAddOrEditClick}
                        selectedId={props.selectedId}
                        onSelectedIdChanged={props.onSelectedIdChanged}
                        focusedCell={props.focusedCell}
                        mainColor={props.mainColor}
                        isAllowInsert={props.isAllowInsert}
                        parentIdFieldName={props.parentIdFieldName}
                    />
                )
            })}
        </>
    );
}
const Row = (props: IRowProps) => {
    const { data, editingData, addOrEditComponentRender, onAddOrEditClick, focusedCell } = props;
    const rowData = data;
    const [isExpanded, setIsExpanded] = useState(true);
    const gridTemplateColumns = props.columns.map(col => col.width ?? "1fr").join(" ")
    const isHaveChild = rowData.items && rowData.items.length > 0;
    const isEditing = editingData && editingData.id === props.data.id;
    const backgroundColor = rowData.id === props.selectedId ? "#fbefff" : "#ffff";
    // console.log({
    //     row: props.parentIdFieldName
    // });
    const mainColumn = props.columns.find(x => x.isMainColumn);
    const mainText = mainColumn && mainColumn.dataField ? props.data[mainColumn.dataField] : undefined;
    const handleFocus = (col: ITreeListColumn) => {
        // debugger
        focusedCell?.onFocusedCellChanged?.({
            rowData: rowData,
            dataField: col.dataField ?? "",
        })
    }
    return (
        <>

            <div style={{ gridTemplateColumns: gridTemplateColumns, backgroundColor: backgroundColor }} key={rowData.id}
                className="d-grid"
                onClick={() => {
                    props.onSelectedIdChanged?.(rowData.id)
                }}
            >

                {props.columns.map((col, idxCol) => {
                    const isLastCol = idxCol === props.columns.length - 1;
                    const isFocused =
                        col.isAllowFocus &&
                        rowData["id"] === props.focusedCell?.focusedCell?.rowData["id"] &&
                        props.focusedCell?.focusedCell?.dataField === col.dataField;
                    return (
                        <div key={idxCol} style={{ left: col.left, right: col.right, backgroundColor: backgroundColor, outline: (isFocused
                                    ? `2px solid ${props.mainColor ?? "rgb(9, 105, 218)"}`
                                    : undefined) }}
                            onFocus={() => {
                                handleFocus(col)
                            }}
                            tabIndex={col.isAllowFocus ? 0 : undefined}
                            className={clsx(styles.row_box2, ((col.left !== undefined || col.right !== undefined)) && styles.row_box2_leftRight, !isLastCol && styles.row_box2_isLastCol, col.isMainColumn && "fw-bold", isFocused && styles.row_box2_isFocused)}>
                            {col.isMainColumn &&
                                <div style={{ gridTemplateColumns: (`${(props.level + 1) * 20}px 1fr`) }} className="d-grid gap-2">
                                    <div className={styles.row_box4}>
                                        {isHaveChild &&
                                            <IconButton icon={isExpanded ? ChevronDownIcon : ChevronRightIcon} aria-label='Expand'
                                                variant='invisible'
                                                className={styles.row_iconButton}
                                                onClick={() => {
                                                    setIsExpanded(!isExpanded)
                                                }}
                                            />
                                        }
                                    </div>

                                    <div>
                                        {col.cellRender ?
                                            col.cellRender(rowData)
                                            : <>
                                                {col.dataField && rowData &&
                                                    <>
                                                        <TextWithEllipse text={rowData[col.dataField]} lineNumber={1} />

                                                    </>
                                                }
                                            </>
                                        }
                                    </div>
                                </div>
                            }
                            {!col.isMainColumn &&
                                <>
                                    {col.cellRender ?
                                        col.cellRender(rowData)
                                        : <>
                                            {col.dataField && rowData &&
                                                <>
                                                    <TextWithEllipse text={rowData[col.dataField]} lineNumber={1} />

                                                </>
                                            }
                                        </>
                                    }
                                </>
                            }

                        </div>
                    );
                })}
            </div>

            {isEditing &&
                <div>
                    {props.addOrEditComponentRender?.(props.data, props.level)}
                </div>
            }
            {isExpanded && rowData.items && rowData.items.length > 0 &&
                <Rows columns={props.columns}
                    data={rowData.items}
                    parentId={rowData.id}
                    level={props.level + 1}
                    editingData={editingData}
                    addOrEditComponentRender={addOrEditComponentRender}
                    onAddOrEditClick={onAddOrEditClick}
                    selectedId={props.selectedId}
                    onSelectedIdChanged={props.onSelectedIdChanged}
                    focusedCell={props.focusedCell}
                    mainColor={props.mainColor}
                    isAllowInsert={props.isAllowInsert}
                />
            }
            {(!editingData || editingData.parentIdFieldName === props.data.id) && props.data.id === props.selectedId && props.isAllowInsert &&
                <div style={{ paddingLeft: (`${((props.level + 2) * 30)}px`) }} className={styles.row_box5}>
                    <Button tooltip={mainText} variant='invisible' leadingVisual={PlusIcon}
                            onClick={() => {
                                props.onAddOrEditClick?.({
                                    parentIdFieldName: props.data.id
                                })
                            }}
                        >
                            <TextWithEllipse text={`Thêm cho ${mainText}`} />
                        </Button>

                </div>
            }
            {
                editingData && editingData.parentIdFieldName === props.data.id &&
                <div>
                    {props.addOrEditComponentRender?.(editingData, props.level + 1)}
                </div>
            }

        </>
    );
}

const TreeList = (props: ITreeListProps) => {
    const { columns, data, editingData, title, titleComponent, subTitle, subTitleComponent, actionComponent, searchEnable } = props;
    const gridTemplateColumns = columns.map(col => col.width ?? "1fr").join(" ")
    const { mainColor } = useCommonSelectedHook();

    const buildTree = useCallback((items: any) => {
        const map = new Map<any, any>();
        const tree: any[] = [];

        items.forEach((item: any) => {
            map.set(item.id, { ...item, items: [] })
        });

        items.forEach((item: any) => {
            const objNode = map.get(item.id);
            if (objNode) {
                if (item[props.parentIdFieldName] === 0) {
                    tree.push(objNode);
                } else {
                    const objParentNode = map.get(item[props.parentIdFieldName]);
                    if (objParentNode) {
                        objParentNode.items.push(objNode);
                    }
                }
            }
        });
        return tree;
    }, [props.parentIdFieldName])


    const structedData = useMemo(() => {
        return buildTree(data);
    }, [buildTree, data])


    return (
        <div>
            <div id="toolbar" className="d-flex mb-1">
                <div
                    id="left"
                    className="flex-1"
                >
                    {title && (
                        <Text
                            text={title}
                            className={styles.treeList_text}
                        />
                    )}
                    {titleComponent && <div>{titleComponent}</div>}
                    {(subTitle || subTitleComponent) &&
                        <div>
                            {subTitle && <Text text={subTitle} className={styles.treeList_text2} />
                            }
                            {subTitleComponent && <>{subTitleComponent}</>}
                        </div>
                    }


                </div>
                <div
                    id="actions"
                    className="d-flex items-start"
                >
                    {actionComponent}
                    {searchEnable && (
                        <div className="ml-2">
                            <TextInput
                                leadingVisual={SearchIcon}
                                placeholder={`Search`}
                                onValueDelayChanged={(value) => {

                                }}
                            ></TextInput>
                        </div>
                    )}

                </div>
            </div>
            <div style={{ height: props.height }} className={styles.treeList_box2}>

                <div style={{ gridTemplateColumns: gridTemplateColumns }} id='header'
                    className={styles.treeList_header}
                >

                    {props.columns.map((col, idxCol) => {
                        const isLastCol = idxCol === props.columns.length - 1;
                        return (
                            <div key={idxCol} style={{ left: col.left, right: col.right, textAlign: (col.align ?? "left") }} className={clsx(styles.treeList_box3, ((col.left !== undefined || col.right !== undefined)) && styles.treeList_box3_leftRight, !isLastCol && styles.treeList_box3_isLastCol)}>
                                {col.caption ?
                                    <>{col.caption}</> :
                                    <>{col.headerRender?.()}</>
                                }
                            </div>
                        );
                    })}
                </div>
                <Rows columns={props.columns}
                    data={structedData}
                    level={0}
                    parentId={0}
                    editingData={editingData}
                    addOrEditComponentRender={props.addOrEditComponentRender}
                    onAddOrEditClick={props.onAddOrEditClick}
                    selectedId={props.selectedId}
                    onSelectedIdChanged={props.onSelectedIdChanged}
                    focusedCell={props.focusedCell}
                    mainColor={mainColor}
                    isAllowInsert={props.isAllowInsert}
                    parentIdFieldName={props.parentIdFieldName}
                />
                {!editingData && props.isAllowInsert &&
                    <div className={styles.treeList_box4}>
                        <Button text='Thêm nội dung' variant='invisible' leadingVisual={PlusIcon}
                            onClick={() => {
                                props.onAddOrEditClick?.({
                                    id: 0
                                })
                            }}
                        />
                    </div>
                }
                {editingData && editingData.id === 0 &&
                    <>
                        {props.addOrEditComponentRender?.(editingData, 0)}
                    </>
                }
            </div>
        </div>
    );
};

export default TreeList;