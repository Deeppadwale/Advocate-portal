import React, { useState, useMemo, useEffect, useRef } from "react";
import PropTypes from "prop-types";
import * as XLSX from "xlsx";

const DynamicTable = ({
  title,
  columns,
  data,
  defaultSort,
  expandableRow,
  headerContent,
  emptyStateMessage = "No data found",
  className = "",
  initialLoad = 20,   // First load 10
  scrollLoad = 1      // Load 1 more when scrolling
}) => {
  
  const [filterText, setFilterText] = useState("");
  const [sortConfig, setSortConfig] = useState(defaultSort);
  const [expandedRowId, setExpandedRowId] = useState(null);
  const [visibleCount, setVisibleCount] = useState(initialLoad);

  // ⭐ REF for scroll container
  const tableRef = useRef(null);

  // Expand Row Toggle
  const handleRowToggle = (row) => {
    const id = row.contact_id;
    setExpandedRowId((prev) => (prev === id ? null : id));
  };

  // FILTER + SORT
  const processedData = useMemo(() => {
    let result = Array.isArray(data) ? [...data] : [];

    // Filter
    if (filterText) {
      const f = filterText.toLowerCase();
      result = result.filter((row) =>
        columns.some((col) => {
          if (col.isAction) return false;
          return String(row[col.accessor] ?? "").toLowerCase().includes(f);
        })
      );
    }

    // Sort
    if (sortConfig) {
      result.sort((a, b) => {
        const ax = a[sortConfig.key];
        const bx = b[sortConfig.key];
        if (ax < bx) return sortConfig.direction === "asc" ? -1 : 1;
        if (ax > bx) return sortConfig.direction === "asc" ? 1 : -1;
        return 0;
      });
    }

    return result;
  }, [data, filterText, sortConfig, columns]);

  // ⭐ WORKING SCROLL LISTENER (inside table container)
  useEffect(() => {
    const handleScroll = () => {
      const el = tableRef.current;
      if (!el) return;

      const reachedBottom =
        el.scrollHeight - el.scrollTop <= el.clientHeight + 50;

      if (reachedBottom) {
        setVisibleCount((prev) =>
          Math.min(prev + scrollLoad, processedData.length)
        );
      }
    };

    const el = tableRef.current;
    if (el) el.addEventListener("scroll", handleScroll);

    return () => el && el.removeEventListener("scroll", handleScroll);
  }, [processedData.length, scrollLoad]);

  // Excel Export
  const exportToExcel = () => {
    const exportCols = columns.filter((c) => !c.isAction);
    const exportData = processedData.map((row) => {
      const obj = {};
      exportCols.forEach((col) => {
        obj[col.header] = row[col.accessor];
      });
      return obj;
    });

    const sheet = XLSX.utils.json_to_sheet(exportData);
    const book = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(book, sheet, "Sheet1");

    XLSX.writeFile(book, `${title.replace(/\s+/g, "_")}_Export.xlsx`);
  };

  // Render Cell
  const renderCell = (row, col) => {
    if (col.isAction) {
      return col.actionRenderer ? col.actionRenderer(row) : null;
    }
    return row[col.accessor];
  };

  return (
    <div className={`bg-white rounded-lg shadow ${className}`}>

      {/* HEADER */}
      <div className="flex items-center justify-between p-4 border-b">
        <div>{headerContent}</div>
        <h3 className="font-semibold text-lg">{title}</h3>

        <div className="flex items-center gap-2">
          <input
            className="px-3 py-2 border rounded"
            placeholder="Search..."
            value={filterText}
            onChange={(e) => {
              setFilterText(e.target.value);
              setVisibleCount(initialLoad); // Reset on filter
            }}
          />
          <button
            onClick={exportToExcel}
            className="px-3 py-2 bg-green-600 text-white rounded"
          >
            Export
          </button>
        </div>
      </div>

      {/* SCROLLABLE TABLE WRAPPER */}
      <div
        ref={tableRef}
        className="max-h-[900px] overflow-y-auto"
      >
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              {columns.map((col) => (
                <th
                  key={col.accessor}
                  className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase cursor-pointer"
                  onClick={() =>
                    !col.isAction &&
                    setSortConfig((prev) => ({
                      key: col.accessor,
                      direction:
                        prev?.key === col.accessor && prev.direction === "asc"
                          ? "desc"
                          : "asc",
                    }))
                  }
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {processedData.slice(0, visibleCount).map((row, i) => (
              <React.Fragment key={row.contact_id ?? i}>
                <tr
                  className="hover:bg-gray-50 cursor-pointer"
                  onClick={() => handleRowToggle(row)}
                >
                  {columns.map((col) => (
                    <td key={col.accessor} className="px-4 py-3">
                      {renderCell(row, col)}
                    </td>
                  ))}
                </tr>

                {/* EXPANDED ROW */}
                {expandableRow && expandedRowId === row.contact_id && (
                  <tr className="bg-gray-100">
                    <td colSpan={columns.length} className="p-4">
                      {expandableRow(row)}
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}

            {processedData.length === 0 && (
              <tr>
                <td
                  colSpan={columns.length}
                  className="text-center p-10 text-gray-500"
                >
                  {emptyStateMessage}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
};

DynamicTable.propTypes = {
  title: PropTypes.string.isRequired,
  columns: PropTypes.array.isRequired,
  data: PropTypes.array.isRequired,
  expandableRow: PropTypes.func,
};

export default DynamicTable;
