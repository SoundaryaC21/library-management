import { useMemo, useState } from "react";
import { Search, Plus, Pencil, Trash2, BookOpen, X } from "lucide-react";

interface IBook {
  id: number;
  title: string;
  author: string;
  isbn: string;
  category: string;
  quantity: number;
  available: number;
}

const initialBooks: IBook[] = [
  {
    id: 1,
    title: "Clean Code",
    author: "Robert C. Martin",
    isbn: "9780132350884",
    category: "Programming",
    quantity: 10,
    available: 8,
  },
  {
    id: 2,
    title: "Atomic Habits",
    author: "James Clear",
    isbn: "9780735211292",
    category: "Self Help",
    quantity: 15,
    available: 0,
  },
  {
    id: 3,
    title: "The Pragmatic Programmer",
    author: "David Thomas",
    isbn: "9780135957059",
    category: "Programming",
    quantity: 8,
    available: 6,
  },
  {
    id: 4,
    title: "Rich Dad Poor Dad",
    author: "Robert Kiyosaki",
    isbn: "9781612680194",
    category: "Finance",
    quantity: 12,
    available: 10,
  },
  {
    id: 5,
    title: "JavaScript: The Good Parts",
    author: "Douglas Crockford",
    isbn: "9780596517748",
    category: "Programming",
    quantity: 6,
    available: 3,
  },
];

const emptyBook: IBook = {
  id: 0,
  title: "",
  author: "",
  isbn: "",
  category: "Programming",
  quantity: 1,
  available: 1,
};

const Books = () => {
  const [books, setBooks] = useState<IBook[]>(initialBooks);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingBook, setEditingBook] = useState<IBook | null>(null);
  const [formData, setFormData] = useState<IBook>(emptyBook);

  const filteredBooks = useMemo(() => {
    return books.filter((book) => {
      const matchesSearch =
        book.title.toLowerCase().includes(search.toLowerCase()) ||
        book.author.toLowerCase().includes(search.toLowerCase()) ||
        book.isbn.includes(search);

      const matchesCategory = category === "All" || book.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [books, search, category]);

  const totalBooks = books.reduce((total, book) => total + book.quantity, 0);

  const availableBooks = books.reduce(
    (total, book) => total + book.available,
    0,
  );

  const issuedBooks = totalBooks - availableBooks;

  const openAddModal = () => {
    setEditingBook(null);
    setFormData(emptyBook);
    setShowModal(true);
  };

  const openEditModal = (book: IBook) => {
    setEditingBook(book);
    setFormData({ ...book });
    setShowModal(true);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (formData.quantity < 1 || formData.available < 0) {
      alert("Please enter valid quantities.");
      return;
    }

    if (formData.available > formData.quantity) {
      alert("Available books cannot exceed total quantity.");
      return;
    }

    if (editingBook) {
      setBooks((prev) =>
        prev.map((book) =>
          book.id === editingBook.id
            ? { ...formData, id: editingBook.id }
            : book,
        ),
      );
    } else {
      const newBook: IBook = {
        ...formData,
        id: Date.now(),
      };

      setBooks((prev) => [...prev, newBook]);
    }

    setShowModal(false);
  };

  const handleDelete = (id: number) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this book?",
    );

    if (confirmDelete) {
      setBooks((prev) => prev.filter((book) => book.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Books Management
          </h1>
          <p className="text-slate-500 mt-1">
            Manage your library books and inventory.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg"
        >
          <Plus size={19} />
          Add Book
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white p-5 rounded-xl border border-slate-200">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-blue-100 text-blue-600">
              <BookOpen size={23} />
            </div>
            <div>
              <p className="text-sm text-slate-500">Total Books</p>
              <h2 className="text-2xl font-bold">{totalBooks}</h2>
            </div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200">
          <p className="text-sm text-slate-500">Available Books</p>
          <h2 className="text-2xl font-bold text-green-600 mt-2">
            {availableBooks}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200">
          <p className="text-sm text-slate-500">Issued Books</p>
          <h2 className="text-2xl font-bold text-orange-600 mt-2">
            {issuedBooks}
          </h2>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="bg-white p-5 rounded-xl border border-slate-200">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search
              size={19}
              className="absolute left-3 top-3 text-slate-400"
            />

            <input
              type="text"
              placeholder="Search by title, author or ISBN..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border border-slate-200 rounded-lg pl-10 pr-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border border-slate-200 rounded-lg px-4 py-2.5 outline-none"
          >
            <option value="All">All Categories</option>
            <option value="Programming">Programming</option>
            <option value="Self Help">Self Help</option>
            <option value="Finance">Finance</option>
          </select>
        </div>
      </div>

      {/* Books Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                  Book Title
                </th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                  Author
                </th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                  ISBN
                </th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                  Category
                </th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                  Quantity
                </th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                  Status
                </th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredBooks.map((book) => (
                <tr key={book.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 font-medium text-slate-800">
                    {book.title}
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-600">
                    {book.author}
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-600">
                    {book.isbn}
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-600">
                    {book.category}
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-600">
                    {book.available} / {book.quantity}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        book.available === 0
                          ? "bg-orange-100 text-orange-700"
                          : "bg-green-100 text-green-700"
                      }`}
                    >
                      {book.available === 0 ? "Out of Stock" : "Available"}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => openEditModal(book)}
                        className="text-blue-600 hover:text-blue-800"
                        title="Edit"
                      >
                        <Pencil size={18} />
                      </button>

                      <button
                        onClick={() => handleDelete(book.id)}
                        className="text-red-500 hover:text-red-700"
                        title="Delete"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredBooks.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center py-10 text-slate-500">
                    No books found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-xl shadow-xl">
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-xl font-bold text-slate-800">
                {editingBook ? "Edit Book" : "Add New Book"}
              </h2>

              <button
                onClick={() => setShowModal(false)}
                className="text-slate-500 hover:text-slate-800"
              >
                <X size={22} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">
                  Book Title
                </label>
                <input
                  required
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  placeholder="Enter book title"
                  className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Author</label>
                <input
                  required
                  value={formData.author}
                  onChange={(e) =>
                    setFormData({ ...formData, author: e.target.value })
                  }
                  placeholder="Enter author name"
                  className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">ISBN</label>
                <input
                  required
                  value={formData.isbn}
                  onChange={(e) =>
                    setFormData({ ...formData, isbn: e.target.value })
                  }
                  placeholder="Enter ISBN"
                  className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Category
                </label>
                <select
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                  className="w-full border rounded-lg px-3 py-2 outline-none"
                >
                  <option value="Programming">Programming</option>
                  <option value="Self Help">Self Help</option>
                  <option value="Finance">Finance</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Total Quantity
                  </label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={formData.quantity}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        quantity: Number(e.target.value),
                      })
                    }
                    className="w-full border rounded-lg px-3 py-2 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    Available
                  </label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={formData.available}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        available: Number(e.target.value),
                      })
                    }
                    className="w-full border rounded-lg px-3 py-2 outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-5 py-2 border rounded-lg text-slate-600"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
                >
                  {editingBook ? "Update Book" : "Save Book"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Books;
