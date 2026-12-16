import { cn } from "cn";

import { Skeleton } from "@/components/ui/skeleton";
import { TableCell, TableRow } from "@/components/ui/table";

interface TableSkeletonProps {
  columns: number;
  rows?: number;
  label?: string;
}

const widths = ["w-40", "w-28", "w-32", "w-20", "w-24", "w-16", "w-24"];

export function TableSkeleton({
  columns,
  rows = 5,
  label = "Loading data…",
}: TableSkeletonProps) {
  return (
    <>
      <TableRow className="sr-only">
        <TableCell colSpan={columns}>{label}</TableCell>
      </TableRow>
      {Array.from({ length: rows }, (_, rowIndex) => (
        <TableRow
          key={rowIndex}
          aria-hidden="true"
          className="hover:bg-transparent"
        >
          {Array.from({ length: columns }, (_, columnIndex) => (
            <TableCell
              key={columnIndex}
              className={cn("py-4", columnIndex === 0 && "px-4")}
            >
              <Skeleton
                className={cn(
                  "h-4",
                  widths[columnIndex % widths.length],
                  columnIndex === columns - 1 && "ml-auto",
                )}
              />
              {columnIndex === 0 && (
                <Skeleton className="mt-2 h-3 w-24 opacity-70" />
              )}
            </TableCell>
          ))}
        </TableRow>
      ))}
    </>
  );
}
