'use client';

import type { ComponentType } from 'react';
import ReactPaginateModule from 'react-paginate';
import css from './Pagination.module.css';

interface ReactPaginateProps {
  pageCount: number;
  forcePage?: number;
  onPageChange?: (event: { selected: number }) => void;
  containerClassName?: string;
  activeClassName?: string;
  previousLabel?: string;
  nextLabel?: string;
}

const ReactPaginate = (
  ReactPaginateModule as unknown as {
    default?: ComponentType<ReactPaginateProps>;
  }
).default ?? (ReactPaginateModule as ComponentType<ReactPaginateProps>);

interface PaginationProps {
  pageCount: number;
  currentPage: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({
  pageCount,
  currentPage,
  onPageChange,
}: PaginationProps) {
  return (
    <ReactPaginate
      pageCount={pageCount}
      forcePage={currentPage - 1}
      onPageChange={(event) => onPageChange(event.selected + 1)}
      containerClassName={css.pagination}
      activeClassName={css.active}
      previousLabel="<"
      nextLabel=">"
    />
  );
}
