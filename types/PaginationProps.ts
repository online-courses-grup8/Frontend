export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export interface PaginatedResponse<T> {
  results: T[];
  totalPages: number;
  currentPage: number;
  totalItems: number;
}
