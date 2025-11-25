import React, { useState } from 'react';
import BulkActions from './BulkActions';
import Pagination from './Pagination';
import LoadingSpinner from '@/components/UI/Feedback/LoadingSpinner';
import './DataTable.css';

const DataTable = ({
  columns = [],
  data = [],
  loading = false,
  selectable = false,
  onSelectionChange,
  pagination,
  onPageChange,
  onPageSizeChange,
  bulkActions = true,
  availableBulkActions = [],
  onBulkAction,
  emptyMessage = "Không có dữ liệu",
  className = ''
}) => {
  const [selectedRows, setSelectedRows] = useState([]);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  const handleSelectAll = (selectAll) => {
    const newSelection = selectAll ? data.map(item => item.id) : [];
    setSelectedRows(newSelection);
    if (onSelectionChange) {
      onSelectionChange(newSelection);
    }
  };

  const handleSelectRow = (rowId) => {
    const newSelection = selectedRows.includes(rowId)
      ? selectedRows.filter(id => id !== rowId)
      : [...selectedRows, rowId];
    
    setSelectedRows(newSelection);
    if (onSelectionChange) {
      onSelectionChange(newSelection);
    }
  };

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const handleBulkAction = (action, selectedItems) => {
    if (onBulkAction) {
      onBulkAction(action, selectedItems);
    }
  };

  const sortedData = [...data].sort((a, b) => {
    if (!sortConfig.key) return 0;

    const aValue = a[sortConfig.key];
    const bValue = b[sortConfig.key];

    if (aValue < bValue) {
      return sortConfig.direction === 'asc' ? -1 : 1;
    }
    if (aValue > bValue) {
      return sortConfig.direction === 'asc' ? 1 : -1;
    }
    return 0;
  });

  return (
    <div className={`data-table ${className}`}>
      {/* Bulk Actions */}
      {selectable && bulkActions && (
        <BulkActions
          selectedItems={selectedRows}
          totalItems={data.length}
          onSelectAll={handleSelectAll}
          onBulkAction={handleBulkAction}
          availableActions={availableBulkActions}
        />
      )}

      {/* Table */}
      <div className="data-table__container">
        <table className="data-table__table">
          <thead>
            <tr>
              {selectable && (
                <th className="data-table__checkbox">
                  <input
                    type="checkbox"
                    checked={selectedRows.length === data.length && data.length > 0}
                    onChange={(e) => handleSelectAll(e.target.checked)}
                    disabled={loading || data.length === 0}
                  />
                </th>
              )}
              {columns.map(column => (
                <th
                  key={column.key}
                  className={`data-table__header ${column.sortable ? 'data-table__header--sortable' : ''}`}
                  onClick={() => column.sortable && handleSort(column.key)}
                >
                  <div className="data-table__header-content">
                    {column.header}
                    {column.sortable && (
                      <span className="data-table__sort-indicator">
                        {sortConfig.key === column.key && (
                          sortConfig.direction === 'asc' ? '↑' : '↓'
                        )}
                      </span>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td 
                  colSpan={columns.length + (selectable ? 1 : 0)}
                  className="data-table__loading"
                >
                  <LoadingSpinner size="small" />
                  <span>Đang tải dữ liệu...</span>
                </td>
              </tr>
            ) : sortedData.length === 0 ? (
              <tr>
                <td 
                  colSpan={columns.length + (selectable ? 1 : 0)}
                  className="data-table__empty"
                >
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              sortedData.map((row, rowIndex) => (
                <tr 
                  key={row.id || rowIndex}
                  className={`data-table__row ${selectedRows.includes(row.id) ? 'data-table__row--selected' : ''}`}
                >
                  {selectable && (
                    <td className="data-table__checkbox">
                      <input
                        type="checkbox"
                        checked={selectedRows.includes(row.id)}
                        onChange={() => handleSelectRow(row.id)}
                      />
                    </td>
                  )}
                  {columns.map(column => (
                    <td key={column.key} className="data-table__cell">
                      {column.render ? column.render(row, rowIndex) : row[column.key]}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {pagination && (
        <Pagination
          currentPage={pagination.currentPage}
          totalPages={pagination.totalPages}
          onPageChange={onPageChange}
          pageSize={pagination.pageSize}
          totalItems={pagination.totalItems}
          onPageSizeChange={onPageSizeChange}
        />
      )}
    </div>
  );
};

export default DataTable;