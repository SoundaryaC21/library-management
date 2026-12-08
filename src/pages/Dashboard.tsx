import { BookOpen, Users, BookCopy, Clock } from "lucide-react";

const statistics = [
  {
    title: "Total Books",
    count: "2,450",
    icon: BookOpen,
    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "Total Members",
    count: "850",
    icon: Users,
    color: "bg-green-100 text-green-600",
  },
  {
    title: "Books Issued",
    count: "320",
    icon: BookCopy,
    color: "bg-purple-100 text-purple-600",
  },
  {
    title: "Overdue Books",
    count: "18",
    icon: Clock,
    color: "bg-orange-100 text-orange-600",
  },
];

const Dashboard = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>
        <p className="text-slate-500 mt-1">
          Welcome back! Here's your library overview.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {statistics.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">{item.title}</p>
                  <h2 className="text-3xl font-bold mt-2 text-slate-800">
                    {item.count}
                  </h2>
                </div>

                <div className={`p-3 rounded-xl ${item.color}`}>
                  <Icon size={25} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-800 mb-4">
          Recent Activity
        </h2>

        <p className="text-sm text-slate-500">No recent activity available.</p>
      </div>
    </div>
  );
};

export default Dashboard;
