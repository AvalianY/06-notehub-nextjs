'use client';

import type { ComponentType } from 'react';
import ReactPaginateModule from 'react-paginate';
import type { ReactPaginateProps } from 'react-paginate';
import css from './Pagination.module.css';

const ReactPaginate =
  (
    ReactPaginateModule as unknown as {
      default?: ComponentType<ReactPaginateProps>;
    }
  ).default ?? (ReactPaginateModule as unknown as ComponentType<ReactPaginateProps>);

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  setPage: (page: number) => void;
}

interface PageChangeEvent {
  selected: number;
}

export default function Pagination({
  currentPage,
  totalPages,
  setPage,
}: PaginationProps) {
  const handlePageChange = (event: PageChangeEvent) => {
    setPage(event.selected + 1);
  };

  return (
    <ReactPaginate
      pageCount={totalPages}
      forcePage={currentPage - 1}
      onPageChange={handlePageChange}
      containerClassName={css.pagination}
      activeClassName={css.active}
      pageClassName={css.page}
      previousLabel="Prev"
      nextLabel="Next"
      breakLabel="..."
    />
  );
}