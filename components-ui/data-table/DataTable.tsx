import { Checkbox } from "@primer/react";
import clsx from "clsx";
import React, {
  createContext,
  ReactNode,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Column, useTable } from "react-table";

import { useDebounce } from "use-debounce";
import { useCommonContext } from "../../contexts/common";
import styles from "./DataTable.module.css";
import { dynamicSort, handleFilter, handleSearch } from "./DataTableHelper";
import Header from "./Header";
import Loading from "./Loading";
import Paging from "./Paging";
import Rows from "./Rows";
import Toolbar from "./Toolbar";
export enum eSortMode {
  ASC = "asc",
  DESC = "desc",
}

export interface IFocusCell {
  rowData: any;
  dataField: string;
}
export interface ISelectionProps {
  keyExpr?: string;
  mode: "multiple" | "single";
  onSelectionChanged: (keys: number[]) => void;
  selectedRowKeys?: number[];
}
export interface IFoucsedRow {
  keyExpr?: string;
  onFocusedRowChanged: (id: number) => void;
  focuseddRowKey?: number;
}
interface ISortConfig {
  enable: boolean;
  field?: string;
  mode: eSortMode;
  onValueChanged?: (field: string, mode: eSortMode) => void;
}
export interface IPaging {
  enable: boolean;
  pageSize?: number;
  pageSizeItems?: number[];
}

export interface IGroupingColumn {
  dataField: string;
  groupRender?: (data: any) => JSX.Element;
}

export interface IColumn {
  caption?: string;
  dataField?: string;
  isMainColumn?: boolean;
  fixed?: boolean;
  id?: string;
  cellRender?: (data: any) => JSX.Element;
  headerRender?: (data: any) => ReactNode;
  renderSearch?: (data: any) => ReactNode;
  columns?: IColumn[];
  width?: number | string | undefined;
  minWidth?: number | string | undefined;
  maxWidth?: number | string | undefined;
  align?: "left" | "center" | "right";
  isAllowFocus?: boolean;
  isHideZeroValue?: boolean;
  isVisible?: boolean;
}
export interface ICheckDontSaveChange {
  fields: string[];
  rootDataSource: any[];
}
export interface IRangeSelectionKeyDownData {
  keyCode: string;
  rowKeys: any;
  dataFields: string[];
}
export interface IRangeSelectionProps {
  onKeyDown: (data: IRangeSelectionKeyDownData) => void;
}
interface IFilterRowConfig {
  enable: boolean;
  onConditionChanged?: (cond: any) => void;
}
type IComparisonOperator =
  | "equals"
  | "contains"
  | "greaterThan"
  | "lessThan"
  | "greaterThanOrEqual"
  | "lessThanOrEqual";
type ILogicOperator = "and" | "or";
export type IExpression = [string, IComparisonOperator, any];
interface IExportConfig {
  enable: boolean;
  fileName?: string;
  onExportClick?: () => void;
}
export interface ICondition {
  field: string;
  operator: IComparisonOperator;
  value: any;
}
export interface IColumnChooser {
  tableName: string;
}
interface IDataTableProps {
  width?: string;
  columns: IColumn[];
  data: any[];
  height?: string;
  title?: string;
  titleComponent?: React.ReactNode;
  subTitle?: string;
  subTitleComponent?: React.ReactNode;
  actionComponent?: React.ReactNode;
  isLoading?: boolean;
  paging?: IPaging;
  searchEnable?: boolean;
  sortConfig?: ISortConfig;
  exportEnable?: boolean;
  selection?: ISelectionProps;
  focusedRow?: IFoucsedRow;
  onFocuseCellChanged?: (data: IFocusCell) => void;
  focusedCell?: IFocusCell;
  isHideenBorderWhenFocused?: boolean;
  checkDontSaveChange?: ICheckDontSaveChange;
  emptyComponent?: React.ReactNode;
  rangeSelection?: IRangeSelectionProps;
  isNoPaddingCell?: boolean;
  filterRow?: IFilterRowConfig;
  groups?: IGroupingColumn[];
  isShowRowIdx?: boolean;
  actionMoreComponent?: React.ReactNode;
  contentTableComponent?: React.ReactNode;
  exportConfig?: IExportConfig;
  subToolbarElement?: ReactNode;
}
export interface IDataTableContext {
  props: IDataTableProps;
  searchKey?: string;
  setSearchKey?: (searchKey: string) => void;
  sortConfig?: ISortConfig;
  setSortConfig?: (sortConfig: ISortConfig) => void;
  sortByField: string;
  headerGroups: any[];
  allColumns: any[];
  conditions: ICondition[];
  setConditions: (conditions: ICondition[]) => void;
  getTableBodyProps: any;
  pagedData: any[];
  filterdData: any[];
  rows: any[];
  prepareRow: any;
  selectedCells: any;
  setSelectedCells: any;
  isSelecting: boolean;
  setIsSelecting: (isSelecting: boolean) => void;
  startCell: any;
  setStartCell: (startCell: any) => void;
  pageIndex: number;
  setPageIndex: (pageIndex: number) => void;
  pageSize: number;
  setPageSize: (pageSize: number) => void;
  pageCount: number;
  focusedRow?: IFoucsedRow;
  expandedGroupValue?: any[];
  setExpandedGroupValue?: (data: any[]) => void;
  wrapperRef?: React.MutableRefObject<any>;
  exportConfig?: IExportConfig;
  isHideenBorderWhenFocused?: boolean;
}
export const DataTableContainerContext = createContext<IDataTableContext>({
  props: {} as any,
  sortByField: "",
  headerGroups: [],
  allColumns: [],
  conditions: [],
  setConditions: {} as any,
  getTableBodyProps: {} as any,
  pagedData: [],
  filterdData: [],
  rows: [],
  prepareRow: {} as any,
  selectedCells: {},
  setSelectedCells: {},
  isSelecting: false,
  setIsSelecting: {} as any,
  startCell: {},
  setStartCell: {} as any,
  pageIndex: 0,
  setPageIndex: {} as any,
  pageSize: 0,
  setPageSize: {} as any,
  pageCount: 0,
  isHideenBorderWhenFocused: false,
});
const DataTable = (props: IDataTableProps) => {

  const { data, isLoading, paging, groups } = props;
  const _wrapperRef = useRef<any>();
  const [logicOperator, setLogicOperator] = useState<ILogicOperator>("and");
  const { translate } = useCommonContext();
  const [_searchKeyDelayed, _setSearchKeyDelayed] = useState("");
  const [_pageIndex, _setPageIndex] = useState(0);
  const [_pageSize, _setPageSize] = useState(props.paging?.pageSize ?? 20);

  const [_sortConfig, _setSortConfig] = useState(props.sortConfig);
  const [_expandedGroupValue, _setExpandedGroupValue] = useState<any[]>([]);

  // Trạng thái vùng được chọn
  const [_selectedCells, _setSelectedCells] = useState(new Set());
  const [_isSelecting, _setIsSelecting] = useState(false);
  const [_startCell, _setStartCell] = useState<any>(null);
  const [_conditions, _setConditions] = useState<ICondition[]>([]);
  const _selectedRowKeys = useMemo(() => {
    return new Set(props.selection?.selectedRowKeys ?? []);
  }, [props.selection?.selectedRowKeys]);
  const sortByField = useMemo(() => {
    return _sortConfig?.field ?? "";
  }, [_sortConfig]);
  const _sortMode = _sortConfig?.mode ?? eSortMode.DESC;

  const filterdData: any[] = useMemo(() => {
    let resultData: any[] = [...data];

    if (_searchKeyDelayed) {
      resultData = handleSearch(props.columns, data, _searchKeyDelayed);
    }
    if (sortByField) {
      resultData = resultData.sort(dynamicSort(sortByField, _sortMode));
    }
    if (_conditions.length > 0) {
      resultData = handleFilter(_conditions, resultData, logicOperator);
    }
    return resultData;
  }, [
    _searchKeyDelayed,
    data,
    props.columns,
    sortByField,
    _sortMode,
    _conditions,
  ]);

  const pageCount = useMemo(() => {
    if (_pageSize <= 0) return filterdData.length;
    const c = Math.floor(filterdData.length / _pageSize);
    if (c * _pageSize < filterdData.length) return c + 1;
    return c;
  }, [filterdData.length, _pageSize]);

  const pagedData = useMemo(() => {
    let result: any[] = [];
    if (paging?.enable === true) {
      const data = filterdData.slice(
        _pageSize * _pageIndex,
        _pageSize * _pageIndex + _pageSize,
      );
      result = data;
    } else {
      result = filterdData;
    }

    if (groups && groups.length > 0) {
      let resultGrouped: any[] = [];
      groups.forEach((group) => {
        const groupValues = Array.from(
          new Set(result.map((x) => x[group.dataField])),
        );
        groupValues.forEach((groupValue) => {
          const groupData = result.filter(
            (x) => x[group.dataField] === groupValue,
          );
          if (groupData.length > 0) {
            let groupRowData: any = {
              id: groupValue,
              rowDisplayType: "group",
              groupValue: groupValue,
              groupValueField: group.dataField,
            };

            groupRowData[group.dataField] = groupData[0][group.dataField];
            resultGrouped.push(groupRowData);
            if (_expandedGroupValue.includes(groupValue)) {
              resultGrouped.push(...groupData);
            }
          }
        });
      });
      return resultGrouped;
    }
    return result;
    //   if (paging?.enable === true) {
    //     const data = filterdData.slice(
    //       _pageSize * _pageIndex,
    //       _pageSize * _pageIndex + _pageSize
    //     );
    //     return data;
    //   }
    //   return filterdData;
  }, [
    paging?.enable,
    filterdData,
    groups,
    _pageSize,
    _pageIndex,
    _expandedGroupValue,
  ]);

  useEffect(() => {
    if (props.paging) {
      _setPageSize(props.paging.pageSize ?? 20);
    }
  }, [props.paging]);
  useEffect(() => {
    _setPageIndex(0);
  }, [sortByField]);
  useEffect(() => {
    const handleKeyDown = (e: any) => {
      if (_selectedCells.size > 0 && rows.length > 0) {
        let rowIndexs: number[] = [];
        let colIndexs: number[] = [];
        _selectedCells.forEach((cell: any) => {
          const [rowIndx, colIndex] = cell
            .split("-")
            .map((c: any) => parseInt(c));
          if (!rowIndexs.includes(rowIndx)) rowIndexs.push(rowIndx);
          if (!colIndexs.includes(colIndex)) colIndexs.push(colIndex);
        });
        rowIndexs = Array.from(new Set(rowIndexs));
        colIndexs = Array.from(new Set(colIndexs));
        let rowKeys: number[] = [];
        let dataFields: string[] = [];
        rowIndexs.forEach((rowIndex) => {
          const rowData = rows[rowIndex].original;
          if (rowData) rowKeys.push(rowData.id);
        });
        colIndexs.forEach((colIndex) => {
          const cell = rows[0].cells[colIndex];
          if (cell) {
            const column: any = cell.column;
            dataFields.push(column?.dataField ?? "");
          }
        });

        if (props.rangeSelection && props.rangeSelection.onKeyDown) {
          props.rangeSelection.onKeyDown({
            dataFields,
            rowKeys,
            keyCode: e.key,
          });
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    // Dọn dẹp sự kiện khi component unmount
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [_selectedCells]);

  // Kết thúc chọn vùng
  const handleMouseUp = () => {
    _setIsSelecting(false);
    _setStartCell(null);
  };

  const settingColum = (column: IColumn): Column => {
    const col: any = {
      ...column,
      width: column.width,
      minWidth: column.minWidth,
      columns:
        column.columns && column.columns.length > 0
          ? column.columns.map((x) => settingColum(x))
          : undefined,
      Header: column.caption ? translate(column.caption) : "",
      accessor: column.dataField ?? column.id ?? "",
    };
    return col;
  };
  const columns: any[] = useMemo(() => {
    let col = props.columns
      .filter((x) => x.isVisible !== false)
      .map((x) => {
        return settingColum(x);
      });

    let fixCol = [];
    if (props.isShowRowIdx !== false) {
      const idxCol: any = {
        id: "col_idx",
        width: "40px",
        align: "center",
        // fixed: true,
        caption: "STT",
        Header: "STT",
      };
      fixCol.push(idxCol);
    }
    if (props.selection?.mode === "multiple") {
      const selectionCol: any = {
        id: "selection",
        width: "40px",
        align: "center",
        // fixed: true,
        cellRender: (data: any) => {
          const id = data.id;
          return (
            <Checkbox
              checked={_selectedRowKeys.has(id)}
              disabled={data.disabled}
              onChange={(e) => {
                if (e.target.checked) {
                  props.selection?.onSelectionChanged([
                    ...(props.selection?.selectedRowKeys ?? []),
                    id,
                  ]);
                } else {
                  props.selection?.onSelectionChanged([
                    ...(props.selection?.selectedRowKeys ?? []).filter(
                      (x) => x !== id,
                    ),
                  ]);
                }
              }}
            />
          );
        },
        headerRender: () => {
          return (
            <Checkbox
              checked={
                filterdData.filter((g) => !g.disabled).length > 0 &&
                filterdData
                  .filter((g) => !g.disabled)
                  .find(
                    (x) =>
                      !(props.selection?.selectedRowKeys ?? []).includes(x.id),
                  ) === undefined
              }
              onChange={(e) => {
                const ids = filterdData
                  .filter((g) => !g.disabled)
                  ?.map((x) => x.id);
                if (e.target.checked) {
                  props.selection?.onSelectionChanged(
                    Array.from(
                      new Set([
                        ...(props.selection?.selectedRowKeys ?? []),
                        ...ids,
                      ]),
                    ),
                  );
                } else {
                  props.selection?.onSelectionChanged(
                    Array.from(
                      new Set(
                        (props.selection?.selectedRowKeys ?? []).filter(
                          (x) => !ids.includes(x),
                        ),
                      ),
                    ),
                  );
                }
              }}
            />
          );
        },
      };
      fixCol.push(selectionCol);
      // return [selectionCol, ...col];
    }
    return [...fixCol, ...col];
  }, [props.columns, props.selection?.mode]);

  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    rows,
    prepareRow,
    allColumns,
  } = useTable<any>({ columns, data: pagedData });
  const contextValue: IDataTableContext = {
    props,
    searchKey: _searchKeyDelayed,
    setSearchKey: _setSearchKeyDelayed,
    sortConfig: _sortConfig,
    setSortConfig: _setSortConfig,
    sortByField,
    headerGroups,
    allColumns,
    conditions: _conditions,
    setConditions: _setConditions,
    getTableBodyProps,
    pagedData,
    filterdData: filterdData,
    rows,
    prepareRow,
    selectedCells: _selectedCells,
    setSelectedCells: _setSelectedCells,
    isSelecting: _isSelecting,
    setIsSelecting: _setIsSelecting,
    setStartCell: _setStartCell,
    startCell: _startCell,
    pageIndex: _pageIndex,
    pageSize: _pageSize,
    setPageIndex: _setPageIndex,
    setPageSize: _setPageSize,
    pageCount,
    focusedRow: props.focusedRow,
    expandedGroupValue: _expandedGroupValue,
    setExpandedGroupValue: _setExpandedGroupValue,
    wrapperRef: _wrapperRef,
    isHideenBorderWhenFocused: props.isHideenBorderWhenFocused ?? false,
  };
  const [isShowLoading] = useDebounce(isLoading, 100);
  return (
    <div
      className="overflow-auto"
    >
      <DataTableContainerContext.Provider value={contextValue}>
        <Toolbar />
        {props.subToolbarElement && <>{props.subToolbarElement}</>}
        <div
          id="warpper"
          className={clsx(styles.dataTable_warpper, (paging?.enable === true) ? styles.dataTable_warpper_pagingEnable : styles.dataTable_warpper_notPagingEnable)}
          ref={_wrapperRef}
        >
          <div style={{ height: (props.height ?? "auto") }}
            className={clsx(styles.container, paging?.enable === true && pageCount > 0
                ? styles.containerHasPaging
                : "", styles.dataTable_container)}
          >
            <table
              {...getTableProps()}
              className={clsx(
                styles.myTable,
                props.isNoPaddingCell ? styles.noPadding : undefined,
                props.rangeSelection ? styles.rangeSelection : undefined,
                paging?.enable === true ? styles.hasPaging : "",
              )}
              onMouseUp={props.rangeSelection ? handleMouseUp : undefined}
            >
              <Header />
              {isShowLoading && <Loading />}
              {!isShowLoading && (
                <>
                  <Rows />
                </>
              )}
            </table>
          </div>
          {paging?.enable === true && pageCount > 0 && <Paging />}
        </div>
      </DataTableContainerContext.Provider>
    </div>
  );
};
DataTable.Toolbar = Toolbar;
DataTable.Header = Header;
DataTable.Loading = Loading;
DataTable.Rows = Rows;
DataTable.Paging = Paging;
export default DataTable;
