import React from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/outline';
import { usePagination, DOTS } from './usePagination';
import classNames from 'classnames';

interface PaginationProps {
  onPageChange: (page: number) => void;
  totalCount: number;
  siblingCount?: number;
  currentPage: number;
  pageSize: number;
}

const Pagination: React.FC<PaginationProps> = ({
  onPageChange,
  totalCount,
  siblingCount = 1,
  currentPage,
  pageSize
}) => {
  const paginationRange = usePagination({
    currentPage,
    totalCount,
    siblingCount,
    pageSize
  });

  if (!paginationRange) {
    return null;
  }

  const lastPage = paginationRange[paginationRange.length - 1];

  return (
    <ul className="flex list-none">
      <li
        className={classNames('px-2 py-1', { 'cursor-not-allowed': currentPage === 1 })}
        aria-disabled={currentPage === 1}
        onClick={() => currentPage !== 1 && onPageChange(currentPage - 1)}
      >
        <ChevronLeftIcon className="w-5 h-5" />
      </li>
      {paginationRange.map((pageNumber, index) => {
        if (pageNumber === DOTS) {
          return <li key={index} className="px-2 py-1">&hellip;</li>;
        }

        return (
          <li
            key={index}
            className={classNames('px-2 py-1', {
              'text-blue-600': pageNumber === currentPage,
              'cursor-pointer': pageNumber !== currentPage
            })}
            onClick={() => onPageChange(pageNumber as number)}
          >
            {pageNumber}
          </li>
        );
      })}
      <li
        className={classNames('px-2 py-1', { 'cursor-not-allowed': currentPage === lastPage })}
        aria-disabled={currentPage === lastPage}
        onClick={() => currentPage !== lastPage && onPageChange(currentPage + 1)}
      >
        <ChevronRightIcon className="w-5 h-5" />
      </li>
    </ul>
  );
};

export default Pagination;
