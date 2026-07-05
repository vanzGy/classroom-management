import {
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";

type Column<T> = {
  key: keyof T;
  label: string;
  align?: "left" | "center" | "right";
  width?: string | number;
  render?: (row: T) => React.ReactNode;
};

type CustomTableProps<T> = {
  columns: Column<T>[];
  rows: T[];
  tableType?: boolean;
};

const CustomTable = <T,>({ columns, rows, tableType }: CustomTableProps<T>) => {
  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell sx={{ fontWeight: "bold", width: 80 }}>#</TableCell>
            {columns.map((column) => (
              <TableCell
                key={String(column.key)}
                align={column.align ?? "left"}
                sx={{
                  fontWeight: "bold",
                  width: column.width,
                }}
              >
                {column.label}
              </TableCell>
            ))}
            {tableType && (
              <TableCell
                sx={{
                  fontWeight: "bold",
                  width: columns[0].width,
                }}
              >
                Action
              </TableCell>
            )}
          </TableRow>
        </TableHead>

        <TableBody>
          {rows.map((row, rowIndex) => (
            <TableRow key={rowIndex}>
              <TableCell>{rowIndex + 1}</TableCell>
              {columns.map((column) => (
                <TableCell
                  key={String(column.key)}
                  align={column.align ?? "left"}
                >
                  {column.render
                    ? column.render(row)
                    : String(row[column.key] ?? "")}
                </TableCell>
              ))}

              {tableType && (
                <TableCell align={columns[0].align ?? "left"}>
                  <Button> Edit Teacher </Button>
                </TableCell>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default CustomTable;
