import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import './Breadcrumb.css';

const Breadcrumb = ({ items = [] }) => {
  const location = useLocation();
  
  // Generate breadcrumb items from route if not provided
  const breadcrumbItems = items.length > 0 ? items : generateBreadcrumbFromRoute(location.pathname);

  function generateBreadcrumbFromRoute(pathname) {
    const paths = pathname.split('/').filter(path => path);
    
    const items = [
      {
        label: 'Trang chủ',
        href: '/',
        icon: <Home size={16} />
      }
    ];

    let currentPath = '';
    paths.forEach((path, index) => {
      currentPath += `/${path}`;
      
      // Convert path to readable label
      const label = path
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');

      items.push({
        label,
        href: currentPath,
        isActive: index === paths.length - 1
      });
    });

    return items;
  }

  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <ol className="breadcrumb__list">
        {breadcrumbItems.map((item, index) => (
          <li key={index} className="breadcrumb__item">
            {index < breadcrumbItems.length - 1 ? (
              <Link to={item.href} className="breadcrumb__link">
                {item.icon && <span className="breadcrumb__icon">{item.icon}</span>}
                {item.label}
              </Link>
            ) : (
              <span className="breadcrumb__current">
                {item.icon && <span className="breadcrumb__icon">{item.icon}</span>}
                {item.label}
              </span>
            )}
            
            {index < breadcrumbItems.length - 1 && (
              <ChevronRight size={16} className="breadcrumb__separator" />
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumb;