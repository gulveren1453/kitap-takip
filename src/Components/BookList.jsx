function BookList({ books = [], editBook, deleteBook }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "15px",
      }}
    >
      {books.length === 0 ? (
        <p>Henüz kitap yok.</p>
      ) : (
        books.map((book) => {
          const remainingPages = book.totalPages - book.readPages;
          const progress =
            book.totalPages > 0
              ? Math.min((book.readPages / book.totalPages) * 100, 100)
              : 0;

          return (
            <div
              key={book.id}
              style={{
                width: "400px",
                border: "1px solid #ccc",
                padding: "12px",
                borderRadius: "8px",
                boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <div style={{ flex: 1 }}>
                <strong>{book.title}</strong> - {book.author}
                <div>Durum: {book.status}</div>
                <div>Toplam: {book.totalPages}</div>
                <div>Okunan: {book.readPages}</div>
                <div>Kalan: {remainingPages}</div>

                <div
                  style={{
                    height: "8px",
                    backgroundColor: "#eee",
                    borderRadius: "4px",
                    margin: "6px 0",
                  }}
                >
                  <div
                    style={{
                      width: `${progress}%`,
                      height: "100%",
                      backgroundColor: "#4CAF50",
                      borderRadius: "4px",
                    }}
                  ></div>
                </div>
                <small>%{Math.round(progress)} tamamlandı</small>
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "6px",
                }}
              >
                <button
                  onClick={() => editBook(book)}
                  style={{
                    padding: "6px 10px",
                    border: "none",
                    borderRadius: "5px",
                    backgroundColor: "#2196F3",
                    color: "white",
                    cursor: "pointer",
                  }}
                >
                  Düzenle
                </button>
                <button
                  onClick={() => deleteBook(book.id)}
                  style={{
                    padding: "6px 10px",
                    border: "none",
                    borderRadius: "5px",
                    backgroundColor: "#f44336",
                    color: "white",
                    cursor: "pointer",
                  }}
                >
                  Sil
                </button>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}

export default BookList;
