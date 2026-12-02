import { useEffect, useMemo, useState } from "react";
import {
  createColumnHelper,
  tableFeatures,
  type ColumnDef,
  useTable,
} from "@tanstack/react-table";
import {
  ArrowDownWideNarrow,
  ArrowUpNarrowWide,
  Pencil,
  Plus,
  RotateCcw,
  Trash2,
} from "lucide-react";
import { useLoaderData } from "react-router";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { QueryErrorBanner } from "~/components/error/query-error-banner";
import { ResponsiveDataTable } from "~/components/table/responsive-data-table";
import { formatDateTime } from "~/lib/date";
import { getSession } from "~/lib/auth";
import { useDebounce } from "~/hooks/use-debounce";
import { useAdminsList } from "~/hooks/use-admin";
import { AdminAddModal } from "~/modals/admin-add-modal";
import { AdminDeleteModal } from "~/modals/admin-delete-modal";
import { AdminEditModal } from "~/modals/admin-edit-modal";
import { AdminResetPasswordModal } from "~/modals/admin-reset-password-modal";
import type { AdminAccount } from "~/types/admin";

export function meta() {
  return [{ title: "Administratorzy | Panel administratora" }];
}

export function clientLoader() {
  return { currentAdminId: getSession()?.userId ?? null };
}

export function HydrateFallback() {
  return null;
}

const features = tableFeatures({});
const columnHelper = createColumnHelper<typeof features, AdminAccount>();

type SelectedAction = "edit" | "delete" | "reset" | null;

export default function AdminManager() {
  const { currentAdminId } = useLoaderData<typeof clientLoader>();

  const [pageNumber, setPageNumber] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("createdAt");
  const [sortDescending, setSortDescending] = useState(true);
  const [selectedAdmin, setSelectedAdmin] = useState<AdminAccount | null>(null);
  const [selectedAction, setSelectedAction] = useState<SelectedAction>(null);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const debouncedSearch = useDebounce(searchTerm, 300);

  const {
    data,
    isLoading,
    isFetching,
    isError,
    error,
  } = useAdminsList({
    pageNumber,
    pageSize,
    searchTerm: debouncedSearch,
    sortBy,
    sortDescending,
  });

  useEffect(() => {
    if (!toast) {
      return;
    }

    const timer = window.setTimeout(() => setToast(null), 3500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const admins = data?.items ?? [];

  const columns = useMemo(
    () =>
      [
        columnHelper.accessor(
          (admin) => `${admin.firstName} ${admin.lastName}`,
          {
            id: "name",
            header: "Imię i nazwisko",
            cell: (info) => (
              <span className="font-medium">
                {info.row.original.firstName} {info.row.original.lastName}
              </span>
            ),
          },
        ),
        columnHelper.accessor("email", {
          header: "Email",
          cell: (info) => (
            <span className="whitespace-nowrap text-muted-foreground">
              {info.getValue()}
            </span>
          ),
        }),
        columnHelper.accessor("createdAt", {
          header: "Data utworzenia",
          cell: (info) => (
            <span className="whitespace-nowrap text-muted-foreground">
              {formatDateTime(info.getValue())}
            </span>
          ),
        }),
        columnHelper.display({
          id: "actions",
          header: "Akcje",
          cell: (info) => {
            const admin = info.row.original;
            const isCurrentAdmin = admin.id === currentAdminId;

            return (
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setSelectedAdmin(admin);
                    setSelectedAction("edit");
                  }}
                  aria-label={`Edytuj konto ${admin.email}`}
                >
                  <Pencil />
                  Edytuj
                </Button>

                {!isCurrentAdmin && (
                    <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => {
                        setSelectedAdmin(admin);
                        setSelectedAction("reset");
                        }}
                        aria-label={`Wyślij link resetujący do ${admin.email}`}
                    >
                        <RotateCcw />
                        Reset hasła
                    </Button>
                    )}

                {!isCurrentAdmin && (
                  <Button
                    type="button"
                    size="sm"
                    variant="destructive"
                    onClick={() => {
                      setSelectedAdmin(admin);
                      setSelectedAction("delete");
                    }}
                    aria-label={`Usuń konto ${admin.email}`}
                  >
                    <Trash2 />
                    Usuń
                  </Button>
                )}
              </div>
            );
          },
        }),
      ] as ColumnDef<typeof features, AdminAccount, unknown>[],
    [currentAdminId],
  );

  const table = useTable<typeof features, AdminAccount>({
    features,
    data: admins,
    columns,
  });

  function showSuccessToast(message: string) {
    setToast(message);
  }

  return (
    <main className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6">
      <div className="flex flex-col gap-1 border-b pb-4">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Administratorzy
        </h1>
        <p className="text-sm text-muted-foreground">
          Przeglądaj i zarządzaj kontami administratorów.
        </p>
      </div>

      <div className="flex flex-col items-stretch justify-between gap-3 rounded-lg border bg-card p-3 shadow-xs sm:p-4 lg:flex-row lg:items-center">
        <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row">
          <Input
            type="search"
            value={searchTerm}
            onChange={(event) => {
              setSearchTerm(event.target.value);
              setPageNumber(1);
            }}
            placeholder="Szukaj po imieniu, nazwisku lub emailu..."
            aria-label="Szukaj administratorów"
            className="sm:max-w-sm"
          />

          <div className="flex items-center gap-2">
            <label
              htmlFor="admin-sort"
              className="text-sm whitespace-nowrap text-muted-foreground"
            >
              Sortuj po:
            </label>
            <select
              id="admin-sort"
              value={sortBy}
              onChange={(event) => {
                setSortBy(event.target.value);
                setPageNumber(1);
              }}
              className="h-9 min-w-36 rounded-md border border-input bg-background px-3 text-sm text-foreground shadow-xs focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              <option value="createdAt">Data utworzenia</option>
              <option value="firstName">Imię</option>
              <option value="lastName">Nazwisko</option>
              <option value="email">Email</option>
            </select>

            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => {
                setSortDescending((current) => !current);
                setPageNumber(1);
              }}
              aria-label={sortDescending ? "Sortuj rosnąco" : "Sortuj malejąco"}
            >
              {sortDescending ? (
                <ArrowDownWideNarrow />
              ) : (
                <ArrowUpNarrowWide />
              )}
            </Button>
          </div>
        </div>

        <Button
          type="button"
          className="gap-2"
          onClick={() => setIsAddOpen(true)}
        >
          <Plus />
          Dodaj administratora
        </Button>
      </div>

      <QueryErrorBanner
        error={error}
        fallbackMessage="Nie udało się pobrać administratorów."
      />

      <ResponsiveDataTable
        table={table}
        isLoading={isLoading}
        isError={isError}
        isFetching={isFetching}
        pageNumber={data?.pageNumber ?? pageNumber}
        pageSize={pageSize}
        totalPages={data?.totalPages ?? 1}
        totalItems={data?.totalCount ?? admins.length}
        onPageSizeChange={(newPageSize) => {
          setPageSize(newPageSize);
          setPageNumber(1);
        }}
        onPageChange={setPageNumber}
        emptyMessage="Brak administratorów do wyświetlenia."
        loadingMessage="Wczytywanie administratorów..."
      />

      {toast && (
        <div
          role="status"
          className="fixed right-4 bottom-4 z-50 max-w-md rounded-lg border bg-card px-4 py-3 text-sm text-card-foreground shadow-lg"
        >
          {toast}
        </div>
      )}

      <AdminAddModal
        open={isAddOpen}
        onOpenChange={setIsAddOpen}
        onSuccess={showSuccessToast}
      />

      <AdminEditModal
        admin={selectedAdmin}
        open={selectedAction === "edit"}
        onOpenChange={(open) => {
          if (!open) setSelectedAction(null);
        }}
        onSuccess={showSuccessToast}
      />

      <AdminResetPasswordModal
        admin={selectedAdmin}
        open={selectedAction === "reset"}
        onOpenChange={(open) => {
          if (!open) setSelectedAction(null);
        }}
        onSuccess={showSuccessToast}
      />

      <AdminDeleteModal
        admin={selectedAdmin}
        open={selectedAction === "delete"}
        onOpenChange={(open) => {
          if (!open) setSelectedAction(null);
        }}
        onSuccess={showSuccessToast}
      />
    </main>
  );
}