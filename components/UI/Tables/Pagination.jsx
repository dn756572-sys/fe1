import React from 'react';
import { ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react';
import './Pagination.css';

const Pagination = ({ 
  currentPage, 
  totalPages, 
  onPageChange,
  pageSize,
  totalItems,
  onPageSizeChange,
  showPageSize = true 
}) => {
  const getPageNumbers = () => {
    const delta = 2;
    const range = [];
    const rangeWithDots = [];

    for (let i = 1; i <= totalPages; i++) {
      if (
        i === 1 ||
        i === totalPages ||
        (i >= currentPage - delta && i <= currentPage + delta)
      ) {
        range.push(i);
      }
    }

    let prev = 0;
    for (const i of range) {
      if (i - prev > 1) {
        rangeWithDots.push('...');
      }
      rangeWithDots.push(i);
      prev = i;
    }

    return rangeWithDots;
  };

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages && page !== currentPage) {
      onPageChange(page);
    }
  };

  const pageSizeOptions = [10, 25, 50, 100];

  return (
    <div className="pagination">
      <div className="pagination__info">
        {showPageSize && (
          <div className="pagination__page-size">
            <span>Hiển thị:</span>
            <select
              value={pageSize}
              onChange={(e) => onPageSizeChange(Number(e.target.value))}
              className="pagination__select"
            >
              {pageSizeOptions.map(size => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
            <span>trên tổng {totalItems} mục</span>
          </div>
        )}
      </div>

      <div className="pagination__controls">
        <button
          className={`pagination__button pagination__button--prev ${currentPage === 1 ? 'pagination__button--disabled' : ''}`}
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
        >
          <ChevronLeft size={16} />
          Trước
        </button>

        <div className="pagination__pages">
          {getPageNumbers().map((page, index) => (
            page === '...' ? (
              <span key={index} className="pagination__ellipsis">
                <MoreHorizontal size={16} />
              </span>
            ) : (
              <button
                key={index}
                className={`pagination__page ${page === currentPage ? 'pagination__page--active' : ''}`}
                onClick={() => handlePageChange(page)}
              >
                {page}
              </button>
            )
          ))}
        </div>

        <button
          className={`pagination__button pagination__button--next ${currentPage === totalPages ? 'pagination__button--disabled' : ''}`}
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          Sau
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
};

export default Pagination;