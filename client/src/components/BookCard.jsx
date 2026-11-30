import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';

function BookCard({ book }) {
  const { addBook, removeBook, hasBook } = useReadingList();
  const saved = hasBook(book.id);

  return (
    <article className="book-card">
      <div className="book-cover" aria-hidden="true">
        <span>{book.title.slice(0, 1).toUpperCase()}</span>
      </div>
      <div className="book-card-body">
        <div className="eyebrow">{book.genre?.name || 'Uncategorized'}</div>
        <h3>{book.title}</h3>
        <p className="book-author">{book.author}</p>
        <div className="book-card-footer">
          <span className={book.available ? 'status available' : 'status unavailable'}>
            {book.available ? `${book.totalCopies} copies` : 'Currently unavailable'}
          </span>
          <Link className="text-link" to={`/books/${book.id}`}>View book <span aria-hidden="true">↗</span></Link>
        </div>
        <button className={`save-button ${saved ? 'saved' : ''}`} type="button" onClick={() => saved ? removeBook(book.id) : addBook(book)}>
          <span aria-hidden="true">{saved ? '✓' : '+'}</span> {saved ? 'Saved to reading list' : 'Save to reading list'}
        </button>
      </div>
    </article>
  );
}

export default BookCard;
