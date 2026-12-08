import { useMemo, useState } from "react";
import { Search, Plus, Pencil, Trash2, X, Users } from "lucide-react";

interface IMember {
  id: number;
  name: string;
  email: string;
  phone: string;
  address: string;
  membershipDate: string;
  status: "Active" | "Inactive";
}

const initialMembers: IMember[] = [
  {
    id: 1,
    name: "Rahul Sharma",
    email: "rahul@gmail.com",
    phone: "9876543210",
    address: "Bangalore",
    membershipDate: "2026-01-10",
    status: "Active",
  },
  {
    id: 2,
    name: "Priya Kumar",
    email: "priya@gmail.com",
    phone: "9876543211",
    address: "Mysore",
    membershipDate: "2026-02-15",
    status: "Active",
  },
  {
    id: 3,
    name: "Arun Kumar",
    email: "arun@gmail.com",
    phone: "9876543212",
    address: "Chennai",
    membershipDate: "2026-03-20",
    status: "Inactive",
  },
  {
    id: 4,
    name: "Sneha Reddy",
    email: "sneha@gmail.com",
    phone: "9876543213",
    address: "Hyderabad",
    membershipDate: "2026-04-05",
    status: "Active",
  },
  {
    id: 5,
    name: "Kiran Patel",
    email: "kiran@gmail.com",
    phone: "9876543214",
    address: "Pune",
    membershipDate: "2026-05-12",
    status: "Inactive",
  },
];

const emptyMember: IMember = {
  id: 0,
  name: "",
  email: "",
  phone: "",
  address: "",
  membershipDate: new Date().toISOString().split("T")[0],
  status: "Active",
};

const Members = () => {
  const [members, setMembers] = useState<IMember[]>(initialMembers);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingMember, setEditingMember] = useState<IMember | null>(null);
  const [formData, setFormData] = useState<IMember>(emptyMember);

  const filteredMembers = useMemo(() => {
    return members.filter((member) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        member.name.toLowerCase().includes(searchValue) ||
        member.email.toLowerCase().includes(searchValue) ||
        member.phone.includes(search);

      const matchesStatus =
        statusFilter === "All" || member.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [members, search, statusFilter]);

  const activeMembers = members.filter(
    (member) => member.status === "Active",
  ).length;

  const inactiveMembers = members.filter(
    (member) => member.status === "Inactive",
  ).length;

  const openAddModal = () => {
    setEditingMember(null);
    setFormData({
      ...emptyMember,
      membershipDate: new Date().toISOString().split("T")[0],
    });
    setShowModal(true);
  };

  const openEditModal = (member: IMember) => {
    setEditingMember(member);
    setFormData({ ...member });
    setShowModal(true);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const duplicateEmail = members.some(
      (member) =>
        member.email.toLowerCase() === formData.email.toLowerCase() &&
        member.id !== editingMember?.id,
    );

    if (duplicateEmail) {
      alert("This email address is already registered.");
      return;
    }

    if (editingMember) {
      setMembers((prev) =>
        prev.map((member) =>
          member.id === editingMember.id
            ? { ...formData, id: editingMember.id }
            : member,
        ),
      );
    } else {
      const newMember: IMember = {
        ...formData,
        id: Date.now(),
      };

      setMembers((prev) => [...prev, newMember]);
    }

    setShowModal(false);
  };

  const handleDelete = (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this member?",
    );

    if (confirmed) {
      setMembers((prev) => prev.filter((member) => member.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Members Management
          </h1>
          <p className="text-slate-500 mt-1">
            Manage your registered library members.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg"
        >
          <Plus size={19} />
          Add Member
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white p-5 rounded-xl border border-slate-200">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-blue-100 text-blue-600">
              <Users size={23} />
            </div>
            <div>
              <p className="text-sm text-slate-500">Total Members</p>
              <h2 className="text-2xl font-bold">{members.length}</h2>
            </div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200">
          <p className="text-sm text-slate-500">Active Members</p>
          <h2 className="text-2xl font-bold text-green-600 mt-2">
            {activeMembers}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200">
          <p className="text-sm text-slate-500">Inactive Members</p>
          <h2 className="text-2xl font-bold text-orange-600 mt-2">
            {inactiveMembers}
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
              placeholder="Search by name, email or phone..."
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
            <option value="All">All Members</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
      </div>

      {/* Members Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                {[
                  "Member Name",
                  "Email",
                  "Phone",
                  "Address",
                  "Joined Date",
                  "Status",
                  "Actions",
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
              {filteredMembers.map((member) => (
                <tr key={member.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 font-medium text-slate-800 whitespace-nowrap">
                    {member.name}
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-600">
                    {member.email}
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-600">
                    {member.phone}
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-600">
                    {member.address}
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-600 whitespace-nowrap">
                    {member.membershipDate}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        member.status === "Active"
                          ? "bg-green-100 text-green-700"
                          : "bg-orange-100 text-orange-700"
                      }`}
                    >
                      {member.status}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => openEditModal(member)}
                        className="text-blue-600 hover:text-blue-800"
                        title="Edit"
                      >
                        <Pencil size={18} />
                      </button>

                      <button
                        onClick={() => handleDelete(member.id)}
                        className="text-red-500 hover:text-red-700"
                        title="Delete"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredMembers.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center py-10 text-slate-500">
                    No members found.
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
                {editingMember ? "Edit Member" : "Add New Member"}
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
                  Full Name
                </label>
                <input
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="Enter full name"
                  className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="Enter email address"
                  className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  required
                  pattern="[0-9]{10}"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  placeholder="Enter 10 digit phone number"
                  className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Address
                </label>
                <input
                  required
                  value={formData.address}
                  onChange={(e) =>
                    setFormData({ ...formData, address: e.target.value })
                  }
                  placeholder="Enter address"
                  className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Membership Date
                </label>
                <input
                  type="date"
                  required
                  value={formData.membershipDate}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      membershipDate: e.target.value,
                    })
                  }
                  className="w-full border rounded-lg px-3 py-2 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Membership Status
                </label>
                <select
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      status: e.target.value as IMember["status"],
                    })
                  }
                  className="w-full border rounded-lg px-3 py-2 outline-none"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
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
                  {editingMember ? "Update Member" : "Save Member"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Members;
