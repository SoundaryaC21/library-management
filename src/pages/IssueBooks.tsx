import { useState } from "react";
import { Search, Plus, BookCopy, X, CalendarDays } from "lucide-react";

interface IIssue {
  id: number;
  bookTitle: string;
  memberName: string;
  issueDate: string;
  dueDate: string;
  status: "Issued" | "Returned";
}

interface IBookOption {
  id: number;
  title: string;
  available: number;
}

interface IMemberOption {
  id: number;
  name: string;
}

const initialIssues: IIssue[] = [
  {
    id: 1,
    bookTitle: "Clean Code",
    memberName: "Rahul Sharma",
    issueDate: "2026-12-01",
    dueDate: "2026-12-15",
    status: "Issued",
  },
  {
    id: 2,
    bookTitle: "Atomic Habits",
    memberName: "Priya Kumar",
    issueDate: "2026-12-02",
    dueDate: "2026-12-16",
    status: "Issued",
  },
  {
    id: 3,
    bookTitle: "Rich Dad Poor Dad",
    memberName: "Sneha Reddy",
    issueDate: "2026-11-20",
    dueDate: "2026-12-04",
    status: "Returned",
  },
];

const bookOptions: IBookOption[] = [
  { id: 1, title: "Clean Code", available: 8 },
  { id: 2, title: "Atomic Habits", available: 5 },
  { id: 3, title: "The Pragmatic Programmer", available: 6 },
  { id: 4, title: "Rich Dad Poor Dad", available: 10 },
  { id: 5, title: "JavaScript: The Good Parts", available: 3 },
];

const memberOptions: IMemberOption[] = [
  { id: 1, name: "Rahul Sharma" },
  { id: 2, name: "Priya Kumar" },
  { id: 3, name: "Sneha Reddy" },
  { id: 4, name: "Kiran Patel" },
];

const IssueBooks = () => {
  const [issues, setIssues] = useState<IIssue[]>(initialIssues);
  const [books, setBooks] = useState<IBookOption[]>(bookOptions);

  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    bookId: "",
    memberId: "",
    issueDate: new Date().toISOString().split("T")[0],
    dueDate: "",
  });

  const [error, setError] = useState("");

  const filteredIssues = issues.filter((issue) =>
    `${issue.bookTitle} ${issue.memberName}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  const activeIssues = issues.filter(
    (issue) => issue.status === "Issued",
  ).length;

  const returnedIssues = issues.filter(
    (issue) => issue.status === "Returned",
  ).length;

  const availableBooks = books.filter((book) => book.available > 0);

  const handleIssueBook = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    const selectedBook = books.find(
      (book) => book.id === Number(formData.bookId),
    );

    const selectedMember = memberOptions.find(
      (member) => member.id === Number(formData.memberId),
    );

    if (!selectedBook || !selectedMember) {
      setError("Please select a valid book and member.");
      return;
    }

    if (selectedBook.available <= 0) {
      setError("This book is currently unavailable.");
      return;
    }

    if (!formData.dueDate || formData.dueDate <= formData.issueDate) {
      setError("Due date must be after the issue date.");
      return;
    }

    const newIssue: IIssue = {
      id: Date.now(),
      bookTitle: selectedBook.title,
      memberName: selectedMember.name,
      issueDate: formData.issueDate,
      dueDate: formData.dueDate,
      status: "Issued",
    };

    setIssues((prev) => [newIssue, ...prev]);

    setBooks((prev) =>
      prev.map((book) =>
        book.id === selectedBook.id
          ? { ...book, available: book.available - 1 }
          : book,
      ),
    );

    setShowModal(false);

    setFormData({
      bookId: "",
      memberId: "",
      issueDate: new Date().toISOString().split("T")[0],
      dueDate: "",
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Issue Books</h1>
          <p className="text-slate-500 mt-1">
            Manage book borrowing and issue records.
          </p>
        </div>

        <button
          onClick={() => {
            setError("");
            setShowModal(true);
          }}
          className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg"
        >
          <Plus size={19} />
          Issue New Book
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white p-5 rounded-xl border border-slate-200">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-blue-100 text-blue-600">
              <BookCopy size={23} />
            </div>
            <div>
              <p className="text-sm text-slate-500">Total Records</p>
              <h2 className="text-2xl font-bold">{issues.length}</h2>
            </div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200">
          <p className="text-sm text-slate-500">Currently Issued</p>
          <h2 className="text-2xl font-bold text-orange-600 mt-2">
            {activeIssues}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200">
          <p className="text-sm text-slate-500">Returned Books</p>
          <h2 className="text-2xl font-bold text-green-600 mt-2">
            {returnedIssues}
          </h2>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white p-5 rounded-xl border border-slate-200">
        <div className="relative">
          <Search size={19} className="absolute left-3 top-3 text-slate-400" />

          <input
            type="text"
            placeholder="Search by book or member name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border border-slate-200 rounded-lg pl-10 pr-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Issue Records Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                {[
                  "Book Name",
                  "Member Name",
                  "Issue Date",
                  "Due Date",
                  "Status",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="px-6 py-4 text-sm font-semibold text-slate-600 whitespace-nowrap"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredIssues.map((issue) => (
                <tr key={issue.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 font-medium text-slate-800">
                    {issue.bookTitle}
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-600">
                    {issue.memberName}
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-600 whitespace-nowrap">
                    {issue.issueDate}
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-600 whitespace-nowrap">
                    {issue.dueDate}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        issue.status === "Issued"
                          ? "bg-orange-100 text-orange-700"
                          : "bg-green-100 text-green-700"
                      }`}
                    >
                      {issue.status}
                    </span>
                  </td>
                </tr>
              ))}

              {filteredIssues.length === 0 && (
                <tr>
                  <td colSpan={5} className="text-center py-10 text-slate-500">
                    No issue records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Issue Book Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-xl shadow-xl">
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-xl font-bold text-slate-800">
                Issue New Book
              </h2>

              <button
                onClick={() => setShowModal(false)}
                className="text-slate-500 hover:text-slate-800"
              >
                <X size={22} />
              </button>
            </div>

            <form onSubmit={handleIssueBook} className="p-6 space-y-5">
              {/* Select Book */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Select Book
                </label>

                <select
                  required
                  value={formData.bookId}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      bookId: e.target.value,
                    })
                  }
                  className="w-full border rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Choose a book</option>

                  {availableBooks.map((book) => (
                    <option key={book.id} value={book.id}>
                      {book.title} ({book.available} available)
                    </option>
                  ))}
                </select>
              </div>

              {/* Select Member */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Select Member
                </label>

                <select
                  required
                  value={formData.memberId}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      memberId: e.target.value,
                    })
                  }
                  className="w-full border rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Choose a member</option>

                  {memberOptions.map((member) => (
                    <option key={member.id} value={member.id}>
                      {member.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Issue Date */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Issue Date
                </label>

                <div className="relative">
                  <CalendarDays
                    size={18}
                    className="absolute left-3 top-3 text-slate-400"
                  />

                  <input
                    type="date"
                    required
                    value={formData.issueDate}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        issueDate: e.target.value,
                      })
                    }
                    className="w-full border rounded-lg pl-10 pr-3 py-2.5 outline-none"
                  />
                </div>
              </div>

              {/* Due Date */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Due Date
                </label>

                <div className="relative">
                  <CalendarDays
                    size={18}
                    className="absolute left-3 top-3 text-slate-400"
                  />

                  <input
                    type="date"
                    required
                    min={formData.issueDate}
                    value={formData.dueDate}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        dueDate: e.target.value,
                      })
                    }
                    className="w-full border rounded-lg pl-10 pr-3 py-2.5 outline-none"
                  />
                </div>
              </div>

              {error && <p className="text-sm text-red-600">{error}</p>}

              {/* Buttons */}
              <div className="flex justify-end gap-3 pt-3">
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
                  Confirm Issue
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default IssueBooks;
