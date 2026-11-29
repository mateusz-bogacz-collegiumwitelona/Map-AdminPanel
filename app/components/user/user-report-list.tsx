import { useMemo, useState } from "react";
import {
  type ColumnDef,
  createColumnHelper,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";
import { ArrowDownWideNarrow, ArrowUpNarrowWide } from "lucide-react";
import { Button } from "~/components/ui/button";
import { ResponsiveDataTable } from "~/components/table/responsive-data-table";
import { QueryErrorBanner } from "~/components/basic/query-error-banner";
import { ReportStatusBadge } from "~/components/reports/report-status-badge";
import { ReportDetailDialog } from "~/components/reports/report-detail-dialog";
import { useGetUserReportList } from "~/hooks/use-user";
import { formatDateTime } from "~/lib/date";
import type { UserReportListItem } from "~/types/user";

const _features = tableFeatures({});
const columnHelper = createColumnHelper<typeof _features, UserReportListItem>();

type UserReportListProps = {
  userId: string;
};

export function UserReportList({ userId }: UserReportListProps) {
  const [pageNumber, setPageNumber] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [sortBy, setSortBy] = useState<string>("createdAt");
  const [sortDescending, setSortDescending] = useState<boolean>(true);
  const [selectedReportId, setSelectedReportId] = useState<string | null>(null);

  const {
    data,
    isLoading,
    isFetching,
    isError,
    error: queryError,
  } = useGetUserReportList(userId, {
    pageNumber,
    pageSize,
    sortBy,
    sortDescending,
  });

  const columns = useMemo(
    () =>
      [
        columnHelper.accessor("reason", {
          header: "Powód zgłoszenia",
          cell: (info) => (
            <p
              className="line-clamp-2 max-w-xs min-w-44 text-foreground/90 sm:max-w-sm"
              title={info.getValue()}
            >
              {info.getValue()}
            </p>
          ),
        }),
        columnHelper.accessor("status", {
          header: "Status",
          cell: (info) => <ReportStatusBadge status={info.getValue()} />,
        }),
        columnHelper.accessor("createdAt", {
          header: "Data zgłoszenia",
          cell: (info) => (
            <span className="whitespace-nowrap text-muted-foreground">
              {formatDateTime(info.getValue())}
            </span>
          ),
        }),
        columnHelper.accessor("resolvedAt", {
          header: "Data rozpatrzenia",
          cell: (info) => {
            const value = info.getValue();
            if (!value) {
              return (
                <span className="whitespace-nowrap text-muted-foreground/70 italic">
                  Nierozpatrzone
                </span>
              );
            }
            return (
              <span className="whitespace-nowrap text-muted-foreground">
                {formatDateTime(value)}
              </span>
            );
          },
        }),
        columnHelper.display({
          id: "actions",
          header: "Akcje",
          cell: (info) => (
            <button
              type="button"
              onClick={() => setSelectedReportId(info.row.original.id)}
              className="cursor-pointer font-medium whitespace-nowrap text-primary underline-offset-4 hover:underline"
            >
              Szczegóły
            </button>
          ),
        }),
      ] as ColumnDef<typeof _features, UserReportListItem, unknown>[],
    [],
  );

  const reports = useMemo(() => data?.items || [], [data]);
  const totalPages = data?.totalPages || 1;
  const totalItems = data?.totalCount ?? reports.length;

  const table = useTable<typeof _features, UserReportListItem>({
    features: _features,
    data: reports,
    columns,
  });

  return (
    <section aria-label="Zgłoszenia użytkownika" className="space-y-4">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            Historia zgłoszeń
          </h2>
          <p className="text-sm text-muted-foreground">
            Zgłoszenia naruszeń powiązane z tym kontem.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden text-sm text-muted-foreground sm:block">
            Sortuj po:
          </span>
          <select
            value={sortBy}
            onChange={(e) => {
              setSortBy(e.target.value);
              setPageNumber(1);
            }}
            className="h-9 rounded-md border border-input bg-background px-3 text-sm text-foreground shadow-xs focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            <option value="createdAt">Data zgłoszenia</option>
            <option value="resolvedAt">Data rozpatrzenia</option>
            <option value="status">Status</option>
          </select>

          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => {
              setSortDescending(!sortDescending);
              setPageNumber(1);
            }}
            aria-label={sortDescending ? "Sortuj rosnąco" : "Sortuj malejąco"}
            className="shrink-0"
          >
            {sortDescending ? (
              <ArrowDownWideNarrow className="h-4 w-4" />
            ) : (
              <ArrowUpNarrowWide className="h-4 w-4" />
            )}
          </Button>
        </div>
      </div>

      <QueryErrorBanner
        error={queryError}
        fallbackMessage="Nie udało się pobrać zgłoszeń użytkownika."
      />

      <ResponsiveDataTable
        table={table}
        isLoading={isLoading}
        isError={isError}
        isFetching={isFetching}
        pageNumber={data?.pageNumber ?? pageNumber}
        pageSize={pageSize}
        totalPages={totalPages}
        totalItems={totalItems}
        onPageSizeChange={(newSize) => {
          setPageSize(newSize);
          setPageNumber(1);
        }}
        onPageChange={setPageNumber}
        emptyMessage="Ten użytkownik nie ma żadnych zgłoszeń."
        loadingMessage="Wczytywanie zgłoszeń użytkownika..."
      />

      <ReportDetailDialog
        reportId={selectedReportId}
        onClose={() => setSelectedReportId(null)}
      />
    </section>
  );
}
