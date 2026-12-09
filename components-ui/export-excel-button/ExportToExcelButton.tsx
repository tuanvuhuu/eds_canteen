import { DownloadIcon } from "@primer/octicons-react";
// import ExcelJS from "exceljs";
import { useState } from "react";
import Button from "../button";
import { IMyButtonProps } from "../button/Button";
import type { Style } from "exceljs";
interface IExportToExcelButtonProps extends IMyButtonProps {
  fetchDataPromise?: () => any;
  formatDataFunction: (data: any[]) => any;
  fileName: string;
  text?: string;
  teamplate?: boolean;
  teamplateFunction?: (data: any[]) => any;
  excelClumns: any[];
  mergeFields?: string[];
  groupKey?: string;
  data?: any[];
}
const ExportToExcelButton = (props: IExportToExcelButtonProps) => {
  const {
    fetchDataPromise,
    formatDataFunction,
    fileName,
    groupKey = "id",
    mergeFields = [],
    teamplate = false,
    teamplateFunction = () => { },
  } = props;
  const [isLoading, setisLoading] = useState(false);
  const handleExport = async () => {
    setisLoading(true);
    const { Workbook } = await import("exceljs");
    try {
      const data = props.data ?? (fetchDataPromise ? await fetchDataPromise() : undefined);
      if (data) {
        if (teamplate) {
          await teamplateFunction(data);
        } else {
          const formatData = await formatDataFunction(data);

          // const workbook = new ExcelJS.Workbook();
          const workbook = new Workbook();
          const worksheet = workbook.addWorksheet("Sheet1");
          worksheet.columns = props.excelClumns;
          formatData.forEach((row: any) => {
            worksheet.addRow(row);
          });
          // Style Header
          for (let h = 1; h <= 1; h++) {
            const headerRow = worksheet.getRow(h);
            headerRow.eachCell((cell, colNumber) => {
              const column = props.excelClumns[colNumber - 1];
              const style: Partial<Style> = {
                font: { bold: true },
                fill: {
                  type: "pattern",
                  pattern: "solid",
                  fgColor: { argb: "ffffff" },
                },
                alignment: {
                  vertical: "middle",
                  horizontal: "center",
                  wrapText: true,
                },
                border: {
                  top: { style: "thin" },
                  left: { style: "thin" },
                  bottom: { style: "thin" },
                  right: { style: "thin" },
                },
                ...(column.headerStyle || {}),
              };
              Object.assign(cell, { style });
            });
          }

          // Style các cell còn lại
          worksheet.eachRow((row, rowNumber) => {
            if (rowNumber === 1) return;
            row.eachCell((cell, colNumber) => {
              const column = props.excelClumns[colNumber - 1];
              const style: Partial<Style> = {
                alignment: {
                  vertical: "middle",
                  horizontal: "left",
                  wrapText: true,
                },
                border: {
                  top: { style: "thin" },
                  left: { style: "thin" },
                  bottom: { style: "thin" },
                  right: { style: "thin" },
                },
                ...(column.cellStyle || {}),
              };
              Object.assign(cell, { style });
            });
          });
          if (mergeFields.length > 0) {
            // Build map colIndex → key
            const fieldToCol: Record<string, number> = {};

            props.excelClumns.forEach((col, i) => {
              if (mergeFields.includes(col.key)) {
                fieldToCol[col.key] = i + 1; // Excel column index
              }
            });

            // Duyệt từng group theo "code" hoặc field đầu tiên trong mergeFields
            const groupColIdx =
              props.excelClumns.findIndex((c) => c.key === groupKey) + 1;

            let start = 2; // row 1 = header

            while (start <= worksheet.rowCount) {
              const value = worksheet.getCell(start, groupColIdx).value;
              let end = start;

              // Tìm tất cả dòng liên tiếp có cùng giá trị code
              while (
                end + 1 <= worksheet.rowCount &&
                worksheet.getCell(end + 1, groupColIdx).value === value
              ) {
                end++;
              }

              // merge các field cha theo block size
              const groupSize = end - start + 1;

              if (groupSize > 1) {
                Object.values(fieldToCol).forEach((colIdx) => {
                  worksheet.mergeCells(start, colIdx, end, colIdx);

                  const mergedCell = worksheet.getCell(start, colIdx);
                  mergedCell.alignment = {
                    vertical: "middle",
                    horizontal: "left",
                    wrapText: true,
                  };
                });
              }

              start = end + 1;
            }
          }

          const buffer = await workbook.xlsx.writeBuffer();
          const blob = new Blob([buffer], { type: "application/octet-stream" });
          const link = document.createElement("a");
          link.href = URL.createObjectURL(blob);
          link.download = `${props.fileName}.xlsx`;
          link.click();
        }
      }
    } catch (error) {

    }
    setisLoading(false);
  };
  return (
    <Button
      text={props.text ?? "Xuất excel"}
      leadingVisual={DownloadIcon}
      variant="default"
      size="medium"
      onClick={handleExport}
      isLoading={isLoading}
      {...props}
    />
  );
};

export default ExportToExcelButton;
