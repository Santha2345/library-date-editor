import React, { useState, useMemo } from 'react';
import { FileUpload } from '../components/FileUpload';
import { DataTable } from '../components/DataTable';
import { Button } from '../components/ui/button';
import { EditedBook } from '../types/book';
import { generateFakeBooks } from '../utils/dataGenerator';
import { exportToCSV, downloadCSV } from '../utils/csvParser';
import { useToast } from '@/hooks/use-toast';
import { Download, RefreshCw, Database, FileDown, BookOpen } from 'lucide-react';

const Index = () => {
  const [books, setBooks] = useState<EditedBook[]>([]);
  const [originalBooks, setOriginalBooks] = useState<EditedBook[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const editedRows = useMemo(() => {
    const edited = new Set<string>();
    books.forEach(book => {
      if (book.isEdited) {
        edited.add(book.id);
      }
    });
    return edited;
  }, [books]);

  const handleDataLoaded = (loadedBooks: EditedBook[]) => {
    setBooks(loadedBooks);
    setOriginalBooks(JSON.parse(JSON.stringify(loadedBooks)));
  };

  const handleGenerateFakeData = () => {
    setIsLoading(true);
    setTimeout(() => {
      const fakeBooks = generateFakeBooks(10000);
      setBooks(fakeBooks);
      setOriginalBooks(JSON.parse(JSON.stringify(fakeBooks)));
      setIsLoading(false);
      toast({
        title: "Success",
        description: "Generated 10,000 fake book records",
      });
    }, 500);
  };

  const handleResetEdits = () => {
    setBooks(JSON.parse(JSON.stringify(originalBooks)));
    toast({
      title: "Edits reset",
      description: "All changes have been reverted to the original data",
    });
  };

  const handleExportData = () => {
    const csv = exportToCSV(books);
    downloadCSV(csv, `books_export_${new Date().getTime()}.csv`);
    toast({
      title: "Export successful",
      description: `Downloaded ${books.length.toLocaleString()} book records`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <BookOpen className="h-8 w-8 text-primary" />
              <div>
                <h1 className="text-2xl font-bold text-foreground">Book Data Manager</h1>
                <p className="text-sm text-muted-foreground">Upload, edit, and manage your book catalog</p>
              </div>
            </div>
            
            {books.length > 0 && (
              <div className="flex items-center gap-2">
                <Button
                  onClick={handleResetEdits}
                  variant="outline"
                  disabled={editedRows.size === 0}
                  className="gap-2"
                >
                  <RefreshCw className="h-4 w-4" />
                  Reset All Edits
                  {editedRows.size > 0 && (
                    <span className="ml-1 rounded-full bg-warning/20 px-2 py-0.5 text-xs font-medium text-warning">
                      {editedRows.size}
                    </span>
                  )}
                </Button>
                <Button
                  onClick={handleExportData}
                  className="gap-2"
                >
                  <Download className="h-4 w-4" />
                  Export CSV
                </Button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {books.length === 0 ? (
          <div className="space-y-8">
            {/* Upload Section */}
            <div className="text-center space-y-6">
              <div className="max-w-2xl mx-auto">
                <h2 className="text-xl font-semibold mb-2">Get Started</h2>
                <p className="text-muted-foreground mb-6">
                  Upload a CSV file with book data or generate sample data to explore the features
                </p>
              </div>
              
              <FileUpload
                onDataLoaded={handleDataLoaded}
                isLoading={isLoading}
                setIsLoading={setIsLoading}
              />
              
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-2 text-muted-foreground">Or</span>
                </div>
              </div>
              
              <Button
                onClick={handleGenerateFakeData}
                size="lg"
                variant="secondary"
                disabled={isLoading}
                className="gap-2"
              >
                <Database className="h-5 w-5" />
                Generate 10,000 Sample Books
              </Button>
            </div>

            {/* Features Section */}
            <div className="max-w-4xl mx-auto grid gap-4 md:grid-cols-3 mt-12">
              <div className="bg-card border rounded-lg p-6 space-y-2">
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <FileDown className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold">Large File Support</h3>
                <p className="text-sm text-muted-foreground">
                  Efficiently handle CSV files with 10,000+ rows
                </p>
              </div>
              
              <div className="bg-card border rounded-lg p-6 space-y-2">
                <div className="h-10 w-10 rounded-lg bg-accent/10 flex items-center justify-center">
                  <RefreshCw className="h-5 w-5 text-accent" />
                </div>
                <h3 className="font-semibold">Inline Editing</h3>
                <p className="text-sm text-muted-foreground">
                  Click any cell to edit, with visual tracking of changes
                </p>
              </div>
              
              <div className="bg-card border rounded-lg p-6 space-y-2">
                <div className="h-10 w-10 rounded-lg bg-success/10 flex items-center justify-center">
                  <Download className="h-5 w-5 text-success" />
                </div>
                <h3 className="font-semibold">Export Data</h3>
                <p className="text-sm text-muted-foreground">
                  Download your edited data as CSV anytime
                </p>
              </div>
            </div>

            {/* CSV Format Info */}
            <div className="max-w-2xl mx-auto bg-secondary/50 rounded-lg p-6">
              <h3 className="font-semibold mb-2">CSV Format Requirements</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Your CSV file should contain the following columns:
              </p>
              <div className="flex flex-wrap gap-2">
                {['Title', 'Author', 'Genre', 'PublishedYear', 'ISBN'].map((col) => (
                  <code key={col} className="px-2 py-1 bg-background rounded text-xs font-mono">
                    {col}
                  </code>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Stats Bar */}
            <div className="flex flex-wrap gap-4 justify-between items-center bg-card border rounded-lg p-4">
              <div className="flex gap-6">
                <div>
                  <p className="text-sm text-muted-foreground">Total Books</p>
                  <p className="text-2xl font-bold">{books.length.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Edited Rows</p>
                  <p className="text-2xl font-bold text-warning">{editedRows.size}</p>
                </div>
              </div>
              
              <Button
                onClick={() => {
                  setBooks([]);
                  setOriginalBooks([]);
                }}
                variant="outline"
                size="sm"
              >
                Load New Data
              </Button>
            </div>

            {/* Data Table */}
            <DataTable
              data={books}
              onDataChange={setBooks}
              editedRows={editedRows}
            />
          </div>
        )}
      </main>
    </div>
  );
};

export default Index;