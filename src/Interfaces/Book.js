export const createBook = (title, author, status, totalPages, readPages) => {
  return {
    id: Date.now(),
    title,
    author,
    status,
    totalPages: Number(totalPages),
    readPages: Number(readPages),
  };
};
