import { ReactNode } from "react";

export interface IDataGridProps<T = any> {
  dataSource: T[];
  keyExpr?: string;
  columns: IDataGridColumn[];
  sorting?: IDataGridSort;
  filterRow?: IDataGridFilterRow<T>;
  focusedCell?: IDataGridFocusedCell;
  paging?: IDataGridPaging;
  isLoading?: boolean;
  showLoadingMode?: "inline" | "popup";
  title?: string | React.ReactNode;
  subTitle?: string | React.ReactNode;
  actionComponent?: React.ReactNode;
  searchEnable?: boolean;
  subToolbarElement?: ReactNode | ((filterData: any[]) => ReactNode);
  height?: number;
  isShowRowIdx?: boolean;
  selection?: IDataGridSelectionProps;
  exportConfig?: IExportConfig;
  totalSummary?: ISummaryItem[];
  columnChooserConfig?: IColumnChooserConfig;
  isAltertingRowColor?: boolean;
  grouping?: IDataGridGrouping;
}

export interface IDataGridGrouping {
  enable: boolean;
  groupField: string;
  defaultExpanded?: boolean;
  groupSummary?: ISummaryItem[];
}
export interface IExportConfig {
  enable: boolean;
  fileName?: string;
  onExportClick?: () => void;
  render?: () => ReactNode
}
export interface IColumnChooserConfig {
  enable: boolean;
  cachedKeyName?: string;
  render?: (isHaveHiddenColumns?: boolean) => ReactNode
}

export type ISortingOrder = "asc" | "desc";
export interface IDataGridSort {
  enable: boolean;
  field?: string;
  mode?: ISortingOrder;
  onValueChanged?: (field: string, mode: ISortingOrder) => void;
}
export interface IDataGridFilterRow<T> {
  enable: boolean;
  conditions?: ICondition[];
  onConditionChanged?: (conditions: ICondition[]) => void;
}
export type IComparisonOperator =
  | "equals"
  | "contains"
  | "greaterThan"
  | "lessThan"
  | "greaterThanOrEqual"
  | "lessThanOrEqual"
  | "includes";
export type ILogicOperator = "and" | "or";
export type IExpression = [string, IComparisonOperator, any];
export interface ICondition {
  field: string;
  operator: IComparisonOperator;
  value: any;
}
export interface IDataGridPaging {
  enable: boolean;
  pageSize?: number;
  pageIndex?: number;
  pageSizeItems?: number[];
}
export interface IDataGridSelectionProps {
  mode: "multiple" | "single";
  onSelectionChanged: (keyValues: any[]) => void;
  selectedRowKeys?: any[];
}
export interface IFocusedCell {
  rowData: any;
  dataField: string;
}
export interface IDataGridFocusedCell {
  focusedCell?: IFocusedCell;
  onFocusedCellChanged: (cell?: IFocusedCell) => void;
}

export type IColumnDataType =
  | "string"
  | "number"
  | "date"
  | "datetime"
  | "boolean"
  | "time";

export type IColumnAlignment = "left" | "center" | "right";
export type IColumnFixedPosition = "left" | "right";

export interface IDataGridColumn {
  id?: string;
  dataField?: string;
  caption?: string;
  dataType?: IColumnDataType;

  width?: number;
  minWidth?: number;
  maxWidth?: number;

  allowResizing?: boolean;
  fixed?: IColumnFixedPosition;
  isLastColFixed?: boolean;

  cellRender?: (rowData: any) => React.ReactNode;
  headerRender?: () => React.ReactNode;
  cellFocusedRender?: (rowData: any) => React.ReactNode;

  isMainColumn?: boolean;
  isAllowFocus?: boolean;
  isAllowSort?: boolean;
  isHideZeroValue?: boolean;
  align?: IColumnAlignment;

  columns?: IDataGridColumn[];
  uuid?: string;
  isVisible?: boolean;
  isDisableHederFilter?: boolean;

  isTextWithEllipseLine?: boolean;
  isNoPadding?: boolean
}

export interface ISummaryItem {
  dataField: string;
  summaryType: "sum" | "count" | "min" | "max";
  customizeRender?: (data: any[], sumValue?: any) => React.ReactNode;
}
