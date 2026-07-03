using {db.books as myBook} from '../db/booksdatamodel';

service LibrarySrv{
    entity BooksSet as projection on myBook.Books;
}