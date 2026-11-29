import {
  type ColumnDef,
  createColumnHelper,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";
import type { UserListItem, UserSortField } from "~/types/user";
import { useMemo, useState } from "react";
import { useDebounce } from "~/hooks/use-debounce";
import { useUserList } from "~/hooks/use-user";
import { Link } from "react-router";
import { formatDateTime } from "~/lib/date";
import { Input } from "~/components/ui/input";
import { Button } from "~/components/ui/button";
import { ArrowDownWideNarrow, ArrowUpNarrowWide, Filter } from "lucide-react";
import { QueryErrorBanner } from "~/components/basic/query-error-banner";
import { ResponsiveDataTable } from "~/components/table/responsive-data-table";
import { UserRoleBadge } from "~/components/user/user-role-badges";
import { UserStatusBadge } from "~/components/user/user-status-badges";

const _features = tableFeatures({});
const columnHelper = createColumnHelper<typeof _features, UserListItem>();

const SORT_OPTIONS: { value: UserSortField; label: string }[] = [
  { value: "createdAt", label: "Data rejestracji" },
  { value: "firstName", label: "Imię" },
  { value: "lastName", label: "Nazwisko" },
  { value: "email", label: "Email" },
];

export default function UserList() {
  const [pageNumber, setPageNumber] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState<UserSortField>("createdAt");
  const [sortDescending, setSortDescending] = useState<boolean>(true);
  const [includeBanned, setIncludeBanned] = useState<boolean>(false);
  const [includeAdmins, setIncludeAdmins] = useState<boolean>(false);
  const [showFilters, setShowFilters] = useState(false);

  const debounceSearch = useDebounce(searchTerm, 300);

  const {
    data,
    isLoading,
    isFetching,
    isError,
    error: queryError,
  } = useUserList({
    pageNumber,
    pageSize,
    searchTerm: debounceSearch,
    sortBy,
    sortDescending,
    includeBanned,
    includeAdmins,
  });

  const hasActiveFilters = includeBanned || includeAdmins;

  const columns = useMemo(
    () =>
      [
        columnHelper.accessor((row) => `${row.firstName} ${row.lastName}`, {
          id: "fullName",
          header: "Użytkownik",
          cell: (info) => {
            const row = info.row.original;
            return (
              <Link
                to={`/user/${row.id}`}
                className="font-medium whitespace-nowrap text-foreground underline-offset-4 hover:text-primary hover:underline"
              >
                {row.firstName} {row.lastName}
              </Link>
            );
          },
        }),
        columnHelper.accessor("role", {
          header: "Rola",
          cell: (info) => <UserRoleBadge role={info.getValue()} />,
        }),
        columnHelper.accessor("isBanned", {
          header: "Status konta",
          cell: (info) => {
            const row = info.row.original;
            return (
              <UserStatusBadge
                isBanned={row.isBanned}
                bannedUntil={row.bannedUntil}
              />
            );
          },
        }),
        columnHelper.accessor("createdAt", {
          header: "Data rejestracji",
          cell: (info) => (
            <span className="whitespace-nowrap text-muted-foreground">
              {formatDateTime(info.getValue())}
            </span>
          ),
        }),
        columnHelper.accessor("updatedAt", {
          header: "Ostatnia aktualizacja",
          cell: (info) => {
            const value = info.getValue();
            if (!value) {
              return (
                <span className="whitespace-nowrap text-muted-foreground/70 italic">
                  Brak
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
            <Link
              to={`/user/${info.row.original.id}`}
              className="font-medium whitespace-nowrap text-primary underline-offset-4 hover:underline"
            >
              Szczegóły
            </Link>
          ),
        }),
      ] as ColumnDef<typeof _features, UserListItem, unknown>[],
    [],
  );

  const users = useMemo(() => data?.items || [], [data]);
  const totalPages = data?.totalPages || 1;
  const totalItems = data?.totalCount ?? users.length;

  const table = useTable<typeof _features, UserListItem>({
    features: _features,
    data: users,
    columns,
  });

  return (
    <main className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6">
      <div className="flex flex-col gap-1 border-b pb-4">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Użytkownicy systemu
        </h1>
        <p className="text-sm text-muted-foreground">
          Przeglądaj konta użytkowników, sprawdzaj ich status oraz uprawnienia.
        </p>
      </div>

      <div className="flex flex-col items-stretch justify-between gap-3 rounded-lg border bg-card p-3 shadow-xs sm:gap-4 sm:p-4 md:flex-row md:items-center">
        <div className="w-full shrink-0 md:w-80">
          <Input
            type="search"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setPageNumber(1);
            }}
            placeholder="Wyszukaj (Imię, Nazwisko, Email, Rola)..."
            aria-label="Wyszukaj użytkowników"
          />
        </div>

        <div className="flex w-full flex-wrap items-center gap-2 sm:gap-3 md:w-auto">
          <span className="hidden text-sm text-muted-foreground sm:block">
            Sortuj po:
          </span>
          <select
            value={sortBy}
            onChange={(e) => {
              setSortBy(e.target.value as UserSortField);
              setPageNumber(1);
            }}
            className="h-9 flex-1 rounded-md border border-input bg-background px-3 text-sm text-foreground shadow-xs focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none sm:flex-initial"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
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

          <div className="relative">
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2"
            >
              <Filter className="h-4 w-4" />
              <span>Filtry</span>
              {hasActiveFilters && (
                <span className="relative -top-1 -right-1 flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/60 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
                </span>
              )}
            </Button>

            {showFilters && (
              <div className="absolute top-full right-0 z-50 mt-2 w-72 max-w-[calc(100vw-2rem)] rounded-lg border bg-popover p-4 text-popover-foreground shadow-md">
                <h3 className="mb-4 text-sm font-medium">
                  Filtruj użytkowników
                </h3>
                <div className="space-y-3">
                  <label className="flex cursor-pointer items-center gap-2.5 text-sm">
                    <input
                      type="checkbox"
                      checked={includeBanned}
                      onChange={(e) => {
                        setIncludeBanned(e.target.checked);
                        setPageNumber(1);
                      }}
                      className="h-4 w-4 rounded border-input accent-primary"
                    />
                    <span>Uwzględnij zbanowanych</span>
                  </label>

                  <label className="flex cursor-pointer items-center gap-2.5 text-sm">
                    <input
                      type="checkbox"
                      checked={includeAdmins}
                      onChange={(e) => {
                        setIncludeAdmins(e.target.checked);
                        setPageNumber(1);
                      }}
                      className="h-4 w-4 rounded border-input accent-primary"
                    />
                    <span>Uwzględnij administratorów</span>
                  </label>

                  <div className="flex items-center justify-between border-t pt-3">
                    <button
                      type="button"
                      onClick={() => {
                        setIncludeBanned(false);
                        setIncludeAdmins(false);
                        setPageNumber(1);
                      }}
                      className="text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                    >
                      Wyczyść
                    </button>
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => setShowFilters(false)}
                    >
                      Zamknij
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <QueryErrorBanner
        error={queryError}
        fallbackMessage="Nie udało się pobrać listy użytkowników."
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
        emptyMessage="Brak użytkowników spełniających kryteria."
        loadingMessage="Wczytywanie użytkowników..."
      />
    </main>
  );
}
