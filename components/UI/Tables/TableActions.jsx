import React from 'react';
import { Edit, Trash2, Eye, MoreVertical } from 'lucide-react';
import './TableActions.css';

const TableActions = ({ 
  item, 
  onView, 
  onEdit, 
  onDelete, 
  viewLabel = "Xem chi tiết",
  editLabel = "Chỉnh sửa", 
  deleteLabel = "Xóa",
  showView = true,
  showEdit = true, 
  showDelete = true,
  customActions = []
}) => {
  const [showDropdown, setShowDropdown] = useState(false);

  const handleAction = (action) => {
    action(item);
    setShowDropdown(false);
  };

  return (
    <div className="table-actions">
      {/* Always visible actions */}
      <div className="table-actions__visible">
        {showView && onView && (
          <button
            className="table-action table-action--view"
            onClick={() => onView(item)}
            title={viewLabel}
          >
            <Eye size={16} />
          </button>
        )}
        
        {showEdit && onEdit && (
          <button
            className="table-action table-action--edit"
            onClick={() => onEdit(item)}
            title={editLabel}
          >
            <Edit size={16} />
          </button>
        )}

        {/* Dropdown for additional actions */}
        {(showDelete && onDelete) || customActions.length > 0 ? (
          <div className="table-actions__dropdown">
            <button
              className="table-action table-action--more"
              onClick={() => setShowDropdown(!showDropdown)}
              title="Thao tác khác"
            >
              <MoreVertical size={16} />
            </button>

            {showDropdown && (
              <div className="table-actions__dropdown-menu">
                {showDelete && onDelete && (
                  <button
                    className="table-actions__dropdown-item table-actions__dropdown-item--danger"
                    onClick={() => handleAction(onDelete)}
                  >
                    <Trash2 size={16} />
                    {deleteLabel}
                  </button>
                )}
                
                {customActions.map((action, index) => (
                  <button
                    key={index}
                    className={`table-actions__dropdown-item ${action.danger ? 'table-actions__dropdown-item--danger' : ''}`}
                    onClick={() => handleAction(action.handler)}
                  >
                    {action.icon && React.cloneElement(action.icon, { size: 16 })}
                    {action.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default TableActions;