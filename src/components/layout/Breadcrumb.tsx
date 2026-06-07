import React from 'react';
import { Link } from 'react-router-dom';

interface BreadcrumbItem {
  label: string;
  path?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({ items }) => {
  return (
    <nav className="flex items-center space-x-2 font-mono text-xs text-[#888888] select-none py-1">
      {items.map((item, index) => {
        const isLast = index === items.length - 1;

        return (
          <React.Fragment key={index}>
            {index > 0 && (
              <span className="text-[#444444] text-[10px] mx-1">&gt;</span>
            )}
            {isLast || !item.path ? (
              <span className="text-white font-medium max-w-[200px] truncate">
                {item.label.toUpperCase()}
              </span>
            ) : (
              <Link
                to={item.path}
                className="hover:text-[#00E5FF] transition-colors uppercase"
              >
                {item.label}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};
