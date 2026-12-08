export type SimpleListParams = {
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  sortDescending?: boolean;
};

export type BasicListParams = SimpleListParams & {
  searchTerm?: string;
};
