import {
  Table as ShadcnTable,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";

export default function TableComponent({ headers = [], rows = [] }) {
  return (
    <div className="overflow-x-auto rounded-lg border">
      <ShadcnTable className="min-w-full text-sm sm:text-base">
        <TableHeader>
          <TableRow>
            {headers.map((h, idx) => (
              <TableHead key={idx} className="px-4 py-2">
                {h}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row, rIdx) => (
            <TableRow key={rIdx} className="hover:bg-muted/40">
              {row.map((cell, cIdx) => (
                <TableCell key={cIdx} className="px-4 py-2">
                  {cell}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </ShadcnTable>
    </div>
  );
}
