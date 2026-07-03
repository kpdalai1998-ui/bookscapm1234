namespace db.books;

entity Books {
    key ID  : UUID;
    title   : String(255);
    author  : String(255);
    price   : Decimal(10, 2);
    publishedDate : Date;
    digitalCopyAvailable: Boolean;
}

entity Library{
    key LibID: UUID;
    totalBooks: Integer;
}