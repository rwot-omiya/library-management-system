import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';

function ReadingListPage() {
  const { readingList, removeBook, clearList } = useReadingList();
  return (
    <section className="reading-list-page">
      <div className="list-heading"><div><p className="section-kicker">YOUR SAVED TITLES</p><h1>Reading list</h1></div>{readingList.length > 0 && <button className="text-button" type="button" onClick={clearList}>Clear list</button>}</div>
      {readingList.length === 0 ? <div className="state-panel empty-panel"><span className="state-kicker">Nothing saved yet</span><h2>Keep a few good stories close.</h2><p>Use “Save to list” on any book in the catalog and it will appear here.</p><Link className="primary-button" to="/">Browse catalog</Link></div> : <div className="saved-list">{readingList.map((book) => <article className="saved-row" key={book.id}><div className="saved-monogram">{book.title.slice(0, 1)}</div><div><p className="eyebrow">{book.genre?.name || 'The collection'}</p><h2>{book.title}</h2><p>{book.author}</p></div><div className="saved-actions"><Link className="text-link" to={`/books/${book.id}`}>View book ↗</Link><button className="text-button" type="button" onClick={() => removeBook(book.id)}>Remove</button></div></article>)}</div>}
    </section>
  );
}

export default ReadingListPage;
