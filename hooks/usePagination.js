import { useState, useMemo } from 'react';

const usePagination = (initialPage = 1, initialPageSize = 10) => {
  const [currentPage, setCurrentPage] = useState(initialPage);
  const [pageSize, setPageSize] = useState(initialPageSize);

  const paginate = (items) => {
    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    return items.slice(startIndex, endIndex);
  };

  const totalPages = (totalItems) => {
    return Math.ceil(totalItems / pageSize);
  };

  const goToPage = (page) => {
    setCurrentPage(page);
  };

  const nextPage = () => {
    setCurrentPage(prev => prev + 1);
  };

  const prevPage = () => {
    setCurrentPage(prev => Math.max(prev - 1, 1));
  };

  const resetPagination = () => {
    setCurrentPage(1);
  };

  const paginationInfo = (totalItems) => {
    const startItem = (currentPage - 1) * pageSize + 1;
    const endItem = Math.min(currentPage * pageSize, totalItems);
    
    return {
      currentPage,
      pageSize,
      totalItems,
      totalPages: totalPages(totalItems),
      startItem,
      endItem,
      hasNextPage: currentPage < totalPages(totalItems),
      hasPrevPage: currentPage > 1
    };
  };

  return {
    currentPage,
    pageSize,
    setPageSize,
    paginate,
    totalPages,
    goToPage,
    nextPage,
    prevPage,
    resetPagination,
    paginationInfo
  };
};

export { usePagination };