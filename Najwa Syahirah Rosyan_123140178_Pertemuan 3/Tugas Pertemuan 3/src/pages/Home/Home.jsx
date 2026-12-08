import BookForm from '../../components/BookForm/BookForm';
import BookFilter from '../../components/BookFilter/BookFilter';
import BookList from '../../components/BookList/BookList';
import { useBooks } from '../../context/BookContext';
import './Home.css';

function Home() {
  const {
    filteredBooks,
    filterStatus,
    setFilterStatus,
    searchQuery,
    setSearchQuery,
    editingBook,
    setEditingBook,
    addBook,
    updateBook,
    deleteBook,
  } = useBooks();

  const handleFormSubmit = (bookData) => {
    if (editingBook) {
      updateBook(editingBook.id, bookData);
    } else {
      addBook(bookData);
    }
  };

  return (
    <div className="home-container">
      <BookForm
        onSubmit={handleFormSubmit}
        editingBook={editingBook}
        onCancelEdit={() => setEditingBook(null)}
      />

      <BookFilter
        filterStatus={filterStatus}
        onFilterChange={setFilterStatus}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <BookList
        books={filteredBooks}
        onEdit={setEditingBook}
        onDelete={deleteBook}
      />
    </div>
  );
}

export default Home;
