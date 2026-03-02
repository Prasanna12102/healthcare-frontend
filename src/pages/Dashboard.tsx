import { useEffect, useState } from "react";
import { Users, Calendar, Activity, DollarSign, TrendingUp, Clock } from "lucide-react";
import StatCard from "@/components/dashboard/StatCard";
import UpcomingAppointments from "@/components/dashboard/UpcomingAppointments";
import RecentPatients from "@/components/dashboard/RecentPatients";
import WeeklyChart from "@/components/dashboard/WeeklyChart";
import API from "@/services/api";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate(); // ✅ must be inside component

  const [stats, setStats] = useState({
    totalPatients: 0,
    totalAppointments: 0,
    totalPrescriptions: 0,
    totalRevenue: 0,
    lowStock: 0,
  });

  useEffect(() => {
    fetchDashboard();
    const interval = setInterval(fetchDashboard, 10000);
    return () => clearInterval(interval);
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await API.get("/dashboard");
      setStats(res.data);
    } catch (error) {
      console.error("Dashboard fetch error:", error);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="animate-fade-up">
        <h1 className="text-3xl font-bold font-heading text-foreground">
          Dashboard
        </h1>
        <p className="text-muted-foreground mt-1">
          Welcome back, Dr. Chen. Here's your overview for today.
        </p>
      </div>

      {/* Stats - Now Clickable */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div onClick={() => navigate("/patients")} className="cursor-pointer">
          <StatCard
            icon={<Users className="w-5 h-5 text-accent" />}
            label="Total Patients"
            value={stats.totalPatients.toLocaleString()}
            change="Live Data"
            changeType="neutral"
            delay={50}
          />
        </div>

        <div onClick={() => navigate("/appointments")} className="cursor-pointer">
          <StatCard
            icon={<Calendar className="w-5 h-5 text-info" />}
            label="Total Appointments"
            value={stats.totalAppointments.toLocaleString()}
            change="Live Data"
            changeType="neutral"
            delay={100}
          />
        </div>

        <div onClick={() => navigate("/prescriptions")} className="cursor-pointer">
          <StatCard
            icon={<Activity className="w-5 h-5 text-success" />}
            label="Total Prescriptions"
            value={stats.totalPrescriptions.toLocaleString()}
            change="Live Data"
            changeType="neutral"
            delay={150}
          />
        </div>

        <div onClick={() => navigate("/billing")} className="cursor-pointer">
          <StatCard
            icon={<DollarSign className="w-5 h-5 text-warning" />}
            label="Revenue (Total)"
            value={`$${stats.totalRevenue.toLocaleString()}`}
            change={`${stats.lowStock} low stock items`}
            changeType={stats.lowStock > 0 ? "negative" : "positive"}
            delay={200}
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <UpcomingAppointments />

          {/* Weekly Chart Clickable */}
          <div onClick={() => navigate("/billing")} className="cursor-pointer">
            <WeeklyChart />
          </div>
        </div>

        <div className="space-y-6">
          <RecentPatients />

          {/* Quick Actions */}
          <div
            className="glass-card rounded-xl p-6 animate-fade-up"
            style={{ animationDelay: "500ms" }}
          >
            <h3 className="text-lg font-semibold font-heading text-foreground mb-4">
              Quick Actions
            </h3>

            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: Users, label: "New Patient", route: "/patients" },
                { icon: Calendar, label: "Schedule", route: "/appointments" },
                { icon: TrendingUp, label: "Reports", route: "/billing" },
                { icon: Clock, label: "Time Log", route: "/appointments" },
              ].map((action, i) => (
                <button
                  key={action.label}
                  onClick={() => navigate(action.route)}
                  className="flex flex-col items-center gap-2 p-4 rounded-lg bg-muted/50 hover:bg-accent/10 hover:border-accent/20 border border-transparent transition-all duration-200 group animate-scale-in"
                  style={{ animationDelay: `${600 + i * 60}ms` }}
                >
                  <action.icon className="w-5 h-5 text-muted-foreground group-hover:text-accent transition-colors" />
                  <span className="text-xs font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                    {action.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;