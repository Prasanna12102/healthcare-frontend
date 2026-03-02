import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "@/services/api";

const UpcomingAppointments = () => {
  const [appointments, setAppointments] = useState<any[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchTodayAppointments();
  }, []);

  const fetchTodayAppointments = async () => {
    try {
      const res = await API.get("/appointments");

      const today = new Date().toDateString();

      const todayAppointments = res.data.filter((appt: any) =>
        new Date(appt.appointment_date).toDateString() === today
      );

      setAppointments(todayAppointments.slice(0, 5));
    } catch (error) {
      console.error("Error fetching appointments:", error);
    }
  };

  return (
    <div className="glass-card rounded-xl p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">Today's Appointments</h3>
        <button
          className="text-sm text-accent"
          onClick={() => navigate("/appointments")}
        >
          View All
        </button>
      </div>

      <div className="space-y-3">
        {appointments.length === 0 && (
          <p className="text-sm text-muted-foreground">
            No appointments today
          </p>
        )}

        {appointments.map((appt) => (
          <div
            key={appt.id}
            className="flex justify-between items-center bg-muted/50 p-3 rounded-lg"
          >
            <div>
              <p className="text-sm font-medium">
                {appt.patients?.name}
              </p>
              <p className="text-xs text-muted-foreground">
                {new Date(appt.appointment_date).toLocaleTimeString()}
              </p>
            </div>

            <button
              className="text-xs text-accent"
              onClick={() => navigate("/patients")}
            >
              Open
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UpcomingAppointments;