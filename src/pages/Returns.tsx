import { useMemo, useState } from "react";
import { Search, RotateCcw, BookOpen, Clock, CheckCircle } from "lucide-react";

type TReturnStatus = "Issued" | "Returned";

interface IReturnBook {
  id: number;
  bookTitle: string;
  memberName: string;
  issueDate: string;
  dueDate: string;
  returnDate: string;
  status: TReturnStatus;
}

const initialReturns: IReturnBook[] = [
  {
    id: 1,
    bookTitle: "Clean Code",
    memberName: "Rahul Sharma",
    issueDate: "2026-12-01",
    dueDate: "2026-12-15",
    returnDate: "",
    status: "Issued",
  },
  {
    id: 2,
    bookTitle: "Atomic Habits",
    memberName: "Priya Kumar",
    issueDate: "2026-11-15",
    dueDate: "2026-11-29",
    returnDate: "",
    status: "Issued",
  },
  {
    id: 3,
    bookTitle: "Rich Dad Poor Dad",
    memberName: "Sneha Reddy",
    issueDate: "2026-11-20",
    dueDate: "2026-12-04",
    returnDate: "2026-12-03",
    status: "Returned",
  },
  {
    id: 4,
    bookTitle: "JavaScript: The Good Parts",
    memberName: "Kiran Patel",
    issueDate: "2026-11-25",
    dueDate: "2026-12-09",
    returnDate: "",
    status: "Issued",
  },
  {
    id: 5,
    bookTitle: "The Pragmatic Programmer",
    memberName: "Arun Kumar",
    issueDate: "2026-11-10",
    dueDate: "2026-11-24",
    returnDate: "",
    status: "Issued",
  },
];

const getToday = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const Returns = () => {
  const [records, setRecords] = useState<IReturnBook[]>(initialReturns);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const today = getToday();

  const isOverdue = (record: IReturnBook) => {
    return record.status === "Issued" && record.dueDate < today;
  };

  const getOverdueDays = (dueDate: string) => {
    const due = new Date(`${dueDate}T00:00:00`);
    const current = new Date(`${today}T00:00:00`);

    return Math.max(
      0,
      Math.floor((current.getTime() - due.getTime()) / (1000 * 60 * 60 * 24)),
    );
  };

  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        record.bookTitle.toLowerCase().includes(searchValue) ||
        record.memberName.toLowerCase().includes(searchValue);

      const overdue = record.status === "Issued" && record.dueDate < today;

      const matchesStatus =
        statusFilter === "All" ||
        (statusFilter === "Issued" && record.status === "Issued" && !overdue) ||
        (statusFilter === "Returned" && record.status === "Returned") ||
        (statusFilter === "Overdue" && overdue);

      return matchesSearch && matchesStatus;
    });
  }, [records, search, statusFilter, today]);

  const issuedCount = records.filter(
    (record) => record.status === "Issued" && !isOverdue(record),
  ).length;

  const overdueCount = records.filter(isOverdue).length;

  const returnedCount = records.filter(
    (record) => record.status === "Returned",
  ).length;

  const handleReturn = (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to mark this book as returned?",
    );

    if (!confirmed) return;

    setRecords((prev) =>
      prev.map((record) =>
        record.id === id
          ? {
              ...record,
              status: "Returned",
              returnDate: today,
            }
          : record,
      ),
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          Returns Management
        </h1>

        <p className="text-slate-500 mt-1">
          Manage returned books and track overdue records.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white p-5 rounded-xl border border-slate-200">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-blue-100 text-blue-600">
              <BookOpen size={23} />
            </div>

            <div>
              <p className="text-sm text-slate-500">Currently Issued</p>
              <h2 className="text-2xl font-bold">{issuedCount}</h2>
            </div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-red-100 text-red-600">
              <Clock size={23} />
            </div>

            <div>
              <p className="text-sm text-slate-500">Overdue Books</p>
              <h2 className="text-2xl font-bold text-red-600">
                {overdueCount}
              </h2>
            </div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-green-100 text-green-600">
              <CheckCircle size={23} />
            </div>

            <div>
              <p className="text-sm text-slate-500">Returned Books</p>
              <h2 className="text-2xl font-bold text-green-600">
                {returnedCount}
              </h2>
            </div>
          </div>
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
              placeholder="Search by book or member name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border border-slate-200 rounded-lg pl-10 pr-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border border-slate-200 rounded-lg px-4 py-2.5 outline-none"
          >
            <option value="All">All Records</option>
            <option value="Issued">Issued</option>
            <option value="Overdue">Overdue</option>
            <option value="Returned">Returned</option>
          </select>
        </div>
      </div>

      {/* Returns Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="p-5 border-b border-slate-200">
          <h2 className="font-semibold text-slate-800">Book Return Records</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                {[
                  "Book Name",
                  "Member Name",
                  "Issue Date",
                  "Due Date",
                  "Return Date",
                  "Overdue Days",
                  "Status",
                  "Action",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="px-5 py-4 text-sm font-semibold text-slate-600 whitespace-nowrap"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredRecords.map((record) => {
                const overdue = isOverdue(record);
                const overdueDays = overdue
                  ? getOverdueDays(record.dueDate)
                  : 0;

                return (
                  <tr key={record.id} className="hover:bg-slate-50">
                    <td className="px-5 py-4 font-medium text-slate-800 whitespace-nowrap">
                      {record.bookTitle}
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600 whitespace-nowrap">
                      {record.memberName}
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600 whitespace-nowrap">
                      {record.issueDate}
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600 whitespace-nowrap">
                      {record.dueDate}
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600 whitespace-nowrap">
                      {record.returnDate || "-"}
                    </td>

                    <td className="px-5 py-4 text-sm whitespace-nowrap">
                      {overdue ? (
                        <span className="text-red-600 font-medium">
                          {overdueDays} days
                        </span>
                      ) : (
                        <span className="text-slate-500">-</span>
                      )}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${
                          record.status === "Returned"
                            ? "bg-green-100 text-green-700"
                            : overdue
                              ? "bg-red-100 text-red-700"
                              : "bg-orange-100 text-orange-700"
                        }`}
                      >
                        {record.status === "Returned"
                          ? "Returned"
                          : overdue
                            ? "Overdue"
                            : "Issued"}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      {record.status === "Issued" ? (
                        <button
                          onClick={() => handleReturn(record.id)}
                          className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap"
                        >
                          <RotateCcw size={15} />
                          Return
                        </button>
                      ) : (
                        <span className="text-sm text-green-600 font-medium">
                          Completed
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}

              {filteredRecords.length === 0 && (
                <tr>
                  <td colSpan={8} className="text-center py-10 text-slate-500">
                    No return records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Returns;
