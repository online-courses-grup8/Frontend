export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export interface IPaginatedResponse<T> {
  results: T[];
  totalPages: number;
  currentPage: number;
  totalItems: number;
}
