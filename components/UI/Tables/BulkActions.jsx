import React, { useState } from 'react';
import { 
  CheckSquare, Square, MoreHorizontal, 
  Edit, Trash2, Archive, Download, Mail,
  Eye, EyeOff, RefreshCw
} from 'lucide-react';
import ConfirmModal from '@/components/UI/Modals/ConfirmModal';
import './BulkActions.css';

const BulkActions = ({
  selectedItems = [],
  totalItems = 0,
  onSelectAll,
  onBulkAction,
  availableActions = [],
  customActions = [],
  selectionMode = 'multiple', // 'multiple', 'single', 'none'
  disabled = false
}) => {
  const [showActionsMenu, setShowActionsMenu] = useState(false);
  const [confirmAction, setConfirmAction] = useState(null);

  const allSelected = selectedItems.length > 0 && selectedItems.length === totalItems;
  const someSelected = selectedItems.length > 0 && selectedItems.length < totalItems;

  const defaultActions = [
    {
      id: 'edit',
      label: 'Chỉnh sửa',
      icon: <Edit size={16} />,
      requiresSelection: true,
      singleItemOnly: false
    },
    {
      id: 'delete',
      label: 'Xóa',
      icon: <Trash2 size={16} />,
      requiresSelection: true,
      singleItemOnly: false,
      type: 'danger'
    },
    {
      id: 'export',
      label: 'Xuất dữ liệu',
      icon: <Download size={16} />,
      requiresSelection: false,
      singleItemOnly: false
    },
    {
      id: 'activate',
      label: 'Kích hoạt',
      icon: <Eye size={16} />,
      requiresSelection: true,
      singleItemOnly: false
    },
    {
      id: 'deactivate',
      label: 'Vô hiệu hóa',
      icon: <EyeOff size={16} />,
      requiresSelection: true,
      singleItemOnly: false
    }
  ];

  const actions = availableActions.length > 0 ? availableActions : defaultActions;
  const filteredActions = actions.filter(action => {
    if (action.requiresSelection && selectedItems.length === 0) return false;
    if (action.singleItemOnly && selectedItems.length !== 1) return false;
    return true;
  });

  const handleSelectAll = () => {
    if (onSelectAll) {
      onSelectAll(!allSelected);
    }
  };

  const handleAction = (action) => {
    if (action.type === 'danger') {
      setConfirmAction(action);
    } else {
      executeAction(action);
    }
    setShowActionsMenu(false);
  };

  const executeAction = (action) => {
    if (onBulkAction) {
      onBulkAction(action.id, selectedItems);
    }
  };

  const handleConfirmAction = () => {
    if (confirmAction) {
      executeAction(confirmAction);
      setConfirmAction(null);
    }
  };

  const getSelectedText = () => {
    if (selectedItems.length === 0) return 'Không có mục nào được chọn';
    if (selectedItems.length === 1) return '1 mục được chọn';
    return `${selectedItems.length} mục được chọn`;
  };

  if (selectionMode === 'none') {
    return null;
  }

  return (
    <div className="bulk-actions">
      {/* Selection Info */}
      <div className="bulk-actions__info">
        {selectionMode === 'multiple' && (
          <div className="selection-toggle">
            <button
              className="toggle-btn"
              onClick={handleSelectAll}
              disabled={disabled}
              title={allSelected ? 'Bỏ chọn tất cả' : 'Chọn tất cả'}
            >
              {allSelected ? (
                <CheckSquare size={18} />
              ) : someSelected ? (
                <Square size={18} className="indeterminate" />
              ) : (
                <Square size={18} />
              )}
            </button>
          </div>
        )}
        
        <div className="selection-text">
          {getSelectedText()}
          {totalItems > 0 && (
            <span className="total-items"> / {totalItems} tổng số</span>
          )}
        </div>
      </div>

      {/* Actions */}
      {(selectedItems.length > 0 || filteredActions.some(action => !action.requiresSelection)) && (
        <div className="bulk-actions__controls">
          {/* Quick Actions */}
          <div className="quick-actions">
            {filteredActions
              .filter(action => !action.hidden && !action.type)
              .slice(0, 3)
              .map(action => (
                <button
                  key={action.id}
                  className={`quick-action ${action.disabled ? 'quick-action--disabled' : ''}`}
                  onClick={() => handleAction(action)}
                  disabled={disabled || action.disabled}
                  title={action.label}
                >
                  {action.icon}
                  <span>{action.label}</span>
                </button>
              ))}
          </div>

          {/* More Actions Dropdown */}
          {filteredActions.length > 3 && (
            <div className="bulk-actions__dropdown">
              <button
                className="more-actions-btn"
                onClick={() => setShowActionsMenu(!showActionsMenu)}
                disabled={disabled}
              >
                <MoreHorizontal size={16} />
                Thao tác khác
              </button>

              {showActionsMenu && (
                <div className="bulk-actions__menu">
                  {filteredActions.slice(3).map(action => (
                    <button
                      key={action.id}
                      className={`menu-item ${action.type === 'danger' ? 'menu-item--danger' : ''} ${action.disabled ? 'menu-item--disabled' : ''}`}
                      onClick={() => handleAction(action)}
                      disabled={disabled || action.disabled}
                    >
                      {action.icon}
                      <span>{action.label}</span>
                    </button>
                  ))}
                  
                  {/* Custom Actions */}
                  {customActions.length > 0 && (
                    <>
                      <div className="menu-divider"></div>
                      {customActions.map((action, index) => (
                        <button
                          key={`custom-${index}`}
                          className={`menu-item ${action.type === 'danger' ? 'menu-item--danger' : ''}`}
                          onClick={() => handleAction(action)}
                          disabled={disabled}
                        >
                          {action.icon}
                          <span>{action.label}</span>
                        </button>
                      ))}
                    </>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Danger Actions */}
          {filteredActions.some(action => action.type === 'danger') && (
            <div className="danger-actions">
              {filteredActions
                .filter(action => action.type === 'danger')
                .map(action => (
                  <button
                    key={action.id}
                    className="danger-action"
                    onClick={() => handleAction(action)}
                    disabled={disabled}
                    title={action.label}
                  >
                    {action.icon}
                    <span>{action.label}</span>
                  </button>
                ))}
            </div>
          )}
        </div>
      )}

      {/* Clear Selection */}
      {selectedItems.length > 0 && (
        <button
          className="clear-selection"
          onClick={() => onSelectAll(false)}
          disabled={disabled}
        >
          <RefreshCw size={14} />
          Bỏ chọn
        </button>
      )}

      {/* Confirm Modal for Dangerous Actions */}
      <ConfirmModal
        isOpen={!!confirmAction}
        title={`Xác nhận ${confirmAction?.label?.toLowerCase()}`}
        message={`Bạn có chắc muốn ${confirmAction?.label?.toLowerCase()} ${selectedItems.length} mục đã chọn? Hành động này không thể hoàn tác.`}
        confirmText={confirmAction?.label}
        cancelText="Hủy"
        onConfirm={handleConfirmAction}
        onCancel={() => setConfirmAction(null)}
        type="danger"
      />
    </div>
  );
};

export default BulkActions;