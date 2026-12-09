import { Checkbox, FormControl, TreeView } from '@primer/react';
import React, { useMemo } from 'react';
import styles from './treeview-selection.module.css';
export interface ITreeViewItem {
    id: any,
    data: any,
    text?: any,
    leadingVisualRender?: (data: any) => React.ReactNode,
    trailingVisualRender?: (data: any) => React.ReactNode,
    itemRender?: (data: any) => React.ReactNode,
    subItems?: ITreeViewItem[],
    childIds?: any[]

}
interface ITreeViewSelectionProps {
    selectedIds: any[],
    onSelectionChanged: (ids: any[]) => void,
    items: ITreeViewItem[]
}
interface ITreeViewItemRenderProps {
    item: ITreeViewItem,
    selectedIds: any[],
    onSelectionChanged: (ids: any[]) => void,
}
const TreeViewItemRender = (props: ITreeViewItemRenderProps) => {
    const { item, selectedIds, onSelectionChanged } = props;
    const isHaveSubItems = (item.subItems ?? []).length > 0;
    const childIds = item.childIds ?? [];
    const isSelected = useMemo(() => {
        if (!isHaveSubItems) {
            return selectedIds.includes(item.id);
        } else {
            if (childIds.length === 0) return false;
            const unSelecedItem = childIds.find(s => !selectedIds.includes(s))
            return unSelecedItem ? false : true;
        }
    }, [selectedIds, isHaveSubItems, childIds])
    const onChanged = (checked: boolean) => {
        // debugger
        if (!checked) {
            if (isHaveSubItems) {
                const newIds = selectedIds.filter(x => !childIds.includes(x));
                onSelectionChanged([...Array.from(new Set(newIds))])
            } else {
                onSelectionChanged(selectedIds.filter(x => x !== item.id))
            }
        } else {
            if (isHaveSubItems) {
                const newIds = [...selectedIds, ...childIds]
                onSelectionChanged([...Array.from(new Set(newIds))])
            } else {
                onSelectionChanged([...selectedIds, item.id])
            }
        }
    }
    return (
        <TreeView.Item id={item.id.toString()}>
            <div className="d-flex gap-2">
                {item.leadingVisualRender && <>{item.leadingVisualRender(item.data)}</>}
                <div className="flex-1 d-flex gap-2"                >
                    <FormControl>
                        <FormControl.Label className={styles.treeViewItemRender_label}>
                            {item.itemRender ? item.itemRender(item.data) : item.text}
                        </FormControl.Label>
                        <Checkbox checked={isSelected}
                            onChange={(e) => {
                                onChanged(e.target.checked)
                            }}
                        />
                    </FormControl>


                </div>
                {item.trailingVisualRender && <>{item.trailingVisualRender(item.data)}</>}
            </div>
            {isHaveSubItems &&
                <TreeView.SubTree>
                    {(item.subItems ?? []).map(subItem => {
                        return (
                            <TreeViewItemRender item={subItem}
                                selectedIds={selectedIds}
                                onSelectionChanged={onSelectionChanged}
                            />
                        );
                    })}
                </TreeView.SubTree>
            }
        </TreeView.Item>
    );
}
const SetChildIds = (item: ITreeViewItem): ITreeViewItem => {
    if (!item.subItems) return { ...item, childIds: [item.id] };
    if (item.subItems.length === 0) return { ...item, childIds: [item.id] };
    let result = {
        ...item
    }
    result.subItems = (result.subItems ?? []).map(s => SetChildIds(s))
    result.childIds = (result.subItems ?? []).flatMap(s => s.childIds)

    return result;
}
const GetChildIds = (item: ITreeViewItem): any[] => {
    if (!item.subItems) return [item.id];
    if (item.subItems.length === 0) return [item.id];
    return item.subItems.flatMap(s => GetChildIds(s))
}
const TreeViewSelection = (props: ITreeViewSelectionProps) => {
    const { items, selectedIds, onSelectionChanged } = props;
    const dataSource = useMemo(() => {
        return items.map(item => SetChildIds(item));
    }, [items])
    console.log({
        dataSource,
        selectedIds
    });
    const isSelectedAll = useMemo(() => {
        const unSelected = dataSource.find(item => {
            const isUnSelected = (item.childIds ?? []).find(id => !selectedIds.includes(id))
            return isUnSelected !== undefined;
        })
        return unSelected === undefined
    }, [selectedIds, dataSource])
    const onChanged = (checked: boolean) => {
        if (checked) {
            onSelectionChanged(dataSource.flatMap(i => i.childIds))
        } else {
            onSelectionChanged([])
        }
    }

    return (
        <div className="d-grid gap-2">

            <div>
                <FormControl>
                    <FormControl.Label>Chọn tất cả</FormControl.Label>
                    <Checkbox checked={isSelectedAll} onChange={(e) => {
                        onChanged(e.target.checked)
                    }} />
                </FormControl>
            </div>
            {/* <Box>
                <TextInput block
                    trailingVisual={SearchIcon}
                    placeholder='Tìm kiếm'
                />
            </Box> */}
            <nav aria-label="Class">
                <TreeView aria-label="Files changed">
                    {dataSource.map(item => {
                        return (
                            <TreeViewItemRender item={item}
                                selectedIds={selectedIds}
                                onSelectionChanged={onSelectionChanged}
                            />
                        );
                    })}
                </TreeView>
            </nav>
        </div>
    );
};

export default TreeViewSelection;