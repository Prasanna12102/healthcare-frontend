import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "@/services/api";

const RecentPatients = () => {
  const [patients, setPatients] = useState<any[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchRecentPatients();
  }, []);

  const fetchRecentPatients = async () => {
    try {
      const res = await API.get("/patients");
      setPatients(res.data.slice(0, 5));
    } catch (error) {
      console.error("Error fetching patients:", error);
    }
  };

  return (
    <div className="glass-card rounded-xl p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">Recent Patients</h3>
        <button
          className="text-sm text-accent"
          onClick={() => navigate("/patients")}
        >
          View All
        </button>
      </div>

      <div className="space-y-3">
        {patients.map((patient) => (
          <div
            key={patient.id}
            className="flex justify-between items-center bg-muted/50 p-3 rounded-lg cursor-pointer"
            onClick={() => navigate("/patients")}
          >
            <div>
              <p className="text-sm font-medium">{patient.name}</p>
              <p className="text-xs text-muted-foreground">
                {patient.gender} · {patient.age} yrs
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentPatients;