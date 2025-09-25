import React, { useState, useMemo, useEffect } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  flexRender,
  ColumnDef,
  SortingState,
  ColumnFiltersState,
} from '@tanstack/react-table';
import { ArrowUpDown, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, Edit2, Check, X } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Book, EditedBook, FilterConfig } from '../types/book';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface DataTableProps {
  data: EditedBook[];
  onDataChange: (updatedData: EditedBook[]) => void;
  editedRows: Set<string>;
}

export const DataTable: React.FC<DataTableProps> = ({ data, onDataChange, editedRows }) => {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [editingCell, setEditingCell] = useState<{ rowId: string; columnId: string } | null>(null);
  const [editValue, setEditValue] = useState<string>('');
  const [filterConfig, setFilterConfig] = useState<FilterConfig>({});

  // Get unique genres for the filter dropdown
  const uniqueGenres = useMemo(() => {
    const genres = new Set(data.map(book => book.genre));
    return Array.from(genres).sort();
  }, [data]);

  const columns = useMemo<ColumnDef<EditedBook>[]>(
    () => [
      {
        accessorKey: 'title',
        header: ({ column }) => (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="h-8 px-2 font-semibold hover:bg-table-header"
          >
            Title
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        ),
        cell: ({ row, column }) => {
          const isEditing = editingCell?.rowId === row.id && editingCell?.columnId === column.id;
          const value = row.getValue('title') as string;
          const isEdited = row.original.editedFields?.has('title');

          if (isEditing) {
            return (
              <div className="flex items-center gap-1">
                <Input
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  className="h-8"
                  autoFocus
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      handleSaveEdit(row.id, 'title');
                    } else if (e.key === 'Escape') {
                      setEditingCell(null);
                    }
                  }}
                />
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-6 w-6"
                  onClick={() => handleSaveEdit(row.id, 'title')}
                >
                  <Check className="h-3 w-3" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-6 w-6"
                  onClick={() => setEditingCell(null)}
                >
                  <X className="h-3 w-3" />
                </Button>
              </div>
            );
          }

          return (
            <div
              className={`px-2 py-1 cursor-pointer hover:bg-table-hover rounded ${
                isEdited ? 'bg-warning-light font-medium' : ''
              }`}
              onClick={() => handleStartEdit(row.id, 'title', value)}
            >
              {value}
            </div>
          );
        },
      },
      {
        accessorKey: 'author',
        header: ({ column }) => (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="h-8 px-2 font-semibold hover:bg-table-header"
          >
            Author
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        ),
        cell: ({ row, column }) => {
          const isEditing = editingCell?.rowId === row.id && editingCell?.columnId === column.id;
          const value = row.getValue('author') as string;
          const isEdited = row.original.editedFields?.has('author');

          if (isEditing) {
            return (
              <div className="flex items-center gap-1">
                <Input
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  className="h-8"
                  autoFocus
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      handleSaveEdit(row.id, 'author');
                    } else if (e.key === 'Escape') {
                      setEditingCell(null);
                    }
                  }}
                />
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-6 w-6"
                  onClick={() => handleSaveEdit(row.id, 'author')}
                >
                  <Check className="h-3 w-3" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-6 w-6"
                  onClick={() => setEditingCell(null)}
                >
                  <X className="h-3 w-3" />
                </Button>
              </div>
            );
          }

          return (
            <div
              className={`px-2 py-1 cursor-pointer hover:bg-table-hover rounded ${
                isEdited ? 'bg-warning-light font-medium' : ''
              }`}
              onClick={() => handleStartEdit(row.id, 'author', value)}
            >
              {value}
            </div>
          );
        },
      },
      {
        accessorKey: 'genre',
        header: ({ column }) => (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="h-8 px-2 font-semibold hover:bg-table-header"
          >
            Genre
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        ),
        cell: ({ row, column }) => {
          const isEditing = editingCell?.rowId === row.id && editingCell?.columnId === column.id;
          const value = row.getValue('genre') as string;
          const isEdited = row.original.editedFields?.has('genre');

          if (isEditing) {
            return (
              <div className="flex items-center gap-1">
                <Input
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  className="h-8"
                  autoFocus
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      handleSaveEdit(row.id, 'genre');
                    } else if (e.key === 'Escape') {
                      setEditingCell(null);
                    }
                  }}
                />
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-6 w-6"
                  onClick={() => handleSaveEdit(row.id, 'genre')}
                >
                  <Check className="h-3 w-3" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-6 w-6"
                  onClick={() => setEditingCell(null)}
                >
                  <X className="h-3 w-3" />
                </Button>
              </div>
            );
          }

          return (
            <div
              className={`px-2 py-1 cursor-pointer hover:bg-table-hover rounded ${
                isEdited ? 'bg-warning-light font-medium' : ''
              }`}
              onClick={() => handleStartEdit(row.id, 'genre', value)}
            >
              {value}
            </div>
          );
        },
      },
      {
        accessorKey: 'publishedYear',
        header: ({ column }) => (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="h-8 px-2 font-semibold hover:bg-table-header"
          >
            Published Year
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        ),
        cell: ({ row, column }) => {
          const isEditing = editingCell?.rowId === row.id && editingCell?.columnId === column.id;
          const value = row.getValue('publishedYear') as number;
          const isEdited = row.original.editedFields?.has('publishedYear');

          if (isEditing) {
            return (
              <div className="flex items-center gap-1">
                <Input
                  type="number"
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  className="h-8"
                  autoFocus
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      handleSaveEdit(row.id, 'publishedYear');
                    } else if (e.key === 'Escape') {
                      setEditingCell(null);
                    }
                  }}
                />
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-6 w-6"
                  onClick={() => handleSaveEdit(row.id, 'publishedYear')}
                >
                  <Check className="h-3 w-3" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-6 w-6"
                  onClick={() => setEditingCell(null)}
                >
                  <X className="h-3 w-3" />
                </Button>
              </div>
            );
          }

          return (
            <div
              className={`px-2 py-1 cursor-pointer hover:bg-table-hover rounded ${
                isEdited ? 'bg-warning-light font-medium' : ''
              }`}
              onClick={() => handleStartEdit(row.id, 'publishedYear', value.toString())}
            >
              {value}
            </div>
          );
        },
      },
      {
        accessorKey: 'isbn',
        header: ({ column }) => (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="h-8 px-2 font-semibold hover:bg-table-header"
          >
            ISBN
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        ),
        cell: ({ row, column }) => {
          const isEditing = editingCell?.rowId === row.id && editingCell?.columnId === column.id;
          const value = row.getValue('isbn') as string;
          const isEdited = row.original.editedFields?.has('isbn');

          if (isEditing) {
            return (
              <div className="flex items-center gap-1">
                <Input
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  className="h-8"
                  autoFocus
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      handleSaveEdit(row.id, 'isbn');
                    } else if (e.key === 'Escape') {
                      setEditingCell(null);
                    }
                  }}
                />
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-6 w-6"
                  onClick={() => handleSaveEdit(row.id, 'isbn')}
                >
                  <Check className="h-3 w-3" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-6 w-6"
                  onClick={() => setEditingCell(null)}
                >
                  <X className="h-3 w-3" />
                </Button>
              </div>
            );
          }

          return (
            <div
              className={`px-2 py-1 cursor-pointer hover:bg-table-hover rounded font-mono text-sm ${
                isEdited ? 'bg-warning-light font-medium' : ''
              }`}
              onClick={() => handleStartEdit(row.id, 'isbn', value)}
            >
              {value}
            </div>
          );
        },
      },
    ],
    [editingCell, editValue]
  );

  const handleStartEdit = (rowId: string, columnId: string, value: string) => {
    setEditingCell({ rowId, columnId });
    setEditValue(value);
  };

  const handleSaveEdit = (rowId: string, columnId: string) => {
    const updatedData = data.map(book => {
      if (book.id === rowId) {
        const updatedBook = { ...book };
        const fieldName = columnId as keyof EditedBook;
        
        // Store original data if this is the first edit
        if (!updatedBook.originalData) {
          updatedBook.originalData = { ...book };
        }
        
        // Update the field
        if (fieldName === 'publishedYear') {
          (updatedBook as any)[fieldName] = parseInt(editValue) || 0;
        } else {
          (updatedBook as any)[fieldName] = editValue;
        }
        
        // Track edited fields
        if (!updatedBook.editedFields) {
          updatedBook.editedFields = new Set();
        }
        if (fieldName in book && fieldName !== 'isEdited' && fieldName !== 'editedFields' && fieldName !== 'originalData') {
          updatedBook.editedFields.add(fieldName as keyof Book);
        }
        updatedBook.isEdited = true;
        
        return updatedBook;
      }
      return book;
    });
    
    onDataChange(updatedData);
    setEditingCell(null);
  };

  // Apply filters
  useEffect(() => {
    const filters: ColumnFiltersState = [];
    
    if (filterConfig.title) {
      filters.push({ id: 'title', value: filterConfig.title });
    }
    if (filterConfig.author) {
      filters.push({ id: 'author', value: filterConfig.author });
    }
    if (filterConfig.genre) {
      filters.push({ id: 'genre', value: filterConfig.genre });
    }
    if (filterConfig.isbn) {
      filters.push({ id: 'isbn', value: filterConfig.isbn });
    }
    
    setColumnFilters(filters);
  }, [filterConfig]);

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    state: {
      sorting,
      columnFilters,
    },
    filterFns: {
      auto: (row, columnId, filterValue) => {
        const value = row.getValue(columnId);
        if (typeof value === 'string') {
          return value.toLowerCase().includes(filterValue.toLowerCase());
        }
        if (typeof value === 'number') {
          return value.toString().includes(filterValue);
        }
        return false;
      },
    },
    initialState: {
      pagination: {
        pageSize: 20,
      },
    },
  });

  const filteredData = table.getFilteredRowModel().rows;
  const yearValues = filteredData.map(row => row.original.publishedYear);
  const minYear = Math.min(...yearValues);
  const maxYear = Math.max(...yearValues);

  return (
    <div className="w-full space-y-4">
      {/* Filters */}
      <div className="bg-card border rounded-lg p-4">
        <h3 className="text-sm font-semibold mb-3 text-foreground">Filters</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
          <Input
            placeholder="Filter title..."
            value={filterConfig.title || ''}
            onChange={(e) => setFilterConfig({ ...filterConfig, title: e.target.value })}
            className="h-9"
          />
          <Input
            placeholder="Filter author..."
            value={filterConfig.author || ''}
            onChange={(e) => setFilterConfig({ ...filterConfig, author: e.target.value })}
            className="h-9"
          />
          <Select
            value={filterConfig.genre || ''}
            onValueChange={(value) => setFilterConfig({ ...filterConfig, genre: value === 'all' ? '' : value })}
          >
            <SelectTrigger className="h-9">
              <SelectValue placeholder="All genres" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All genres</SelectItem>
              {uniqueGenres.map(genre => (
                <SelectItem key={genre} value={genre}>{genre}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Input
            type="number"
            placeholder={`Min year (${minYear})`}
            value={filterConfig.publishedYearMin || ''}
            onChange={(e) => setFilterConfig({ ...filterConfig, publishedYearMin: parseInt(e.target.value) || undefined })}
            className="h-9"
          />
          <Input
            type="number"
            placeholder={`Max year (${maxYear})`}
            value={filterConfig.publishedYearMax || ''}
            onChange={(e) => setFilterConfig({ ...filterConfig, publishedYearMax: parseInt(e.target.value) || undefined })}
            className="h-9"
          />
          <Input
            placeholder="Filter ISBN..."
            value={filterConfig.isbn || ''}
            onChange={(e) => setFilterConfig({ ...filterConfig, isbn: e.target.value })}
            className="h-9"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-card border rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-table-header border-b">
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <th key={header.id} className="text-left">
                      {header.isPlaceholder
                        ? null
                        : flexRender(header.column.columnDef.header, header.getContext())}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody>
              {table.getRowModel().rows.map((row) => (
                <tr
                  key={row.id}
                  className={`border-b transition-colors ${
                    editedRows.has(row.original.id) ? 'bg-warning-light/50' : 'hover:bg-table-hover'
                  }`}
                >
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="py-2">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-4 py-3 border-t bg-background">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>
              Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}
            </span>
            <span className="hidden sm:inline">
              • {table.getFilteredRowModel().rows.length.toLocaleString()} total rows
            </span>
            {editedRows.size > 0 && (
              <span className="text-warning font-medium">
                • {editedRows.size} edited rows
              </span>
            )}
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => table.setPageIndex(0)}
              disabled={!table.getCanPreviousPage()}
              className="h-8 w-8"
            >
              <ChevronsLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
              className="h-8 w-8"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
              className="h-8 w-8"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => table.setPageIndex(table.getPageCount() - 1)}
              disabled={!table.getCanNextPage()}
              className="h-8 w-8"
            >
              <ChevronsRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};