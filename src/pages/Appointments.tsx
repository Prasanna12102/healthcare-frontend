import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getAppointments, createAppointment, deleteAppointment } from "@/services/appointmentService";
import { getPatients } from "@/services/patientService";

interface Patient {
  id: string;
  name: string;
}

interface Appointment {
  id: string;
  patient_id: string;
  doctor_name: string;
  appointment_date: string;
  status: string;
  patients?: { name: string };
}

const Appointments = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    patient_id: "",
    doctor_name: "",
    appointment_date: "",
    status: "Scheduled",
  });

  useEffect(() => {
    fetchAppointments();
    fetchPatients();
  }, []);

  const fetchAppointments = async () => {
    const data = await getAppointments();
    setAppointments(data);
  };

  const fetchPatients = async () => {
    const data = await getPatients();
    setPatients(data);
  };

  const handleSubmit = async () => {
    await createAppointment(formData);
    setShowModal(false);
    setFormData({
      patient_id: "",
      doctor_name: "",
      appointment_date: "",
      status: "Scheduled",
    });
    fetchAppointments();
  };

  const handleDelete = async (id: string) => {
    await deleteAppointment(id);
    fetchAppointments();
  };

  return (
    <div className="space-y-6 p-6">

      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Appointments</h1>
        <Button onClick={() => setShowModal(true)}>Add Appointment</Button>
      </div>

      <div className="border rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-muted">
            <tr>
              <th className="px-4 py-3 text-left">Patient</th>
              <th className="px-4 py-3 text-left">Doctor</th>
              <th className="px-4 py-3 text-left">Date</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((appt) => (
              <tr key={appt.id} className="border-t">
                <td className="px-4 py-3">
                  {appt.patients?.name}
                </td>
                <td className="px-4 py-3">{appt.doctor_name}</td>
                <td className="px-4 py-3">
                  {new Date(appt.appointment_date).toLocaleString()}
                </td>
                <td className="px-4 py-3">{appt.status}</td>
                <td className="px-4 py-3">
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => handleDelete(appt.id)}
                  >
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
          <div className="bg-white p-6 rounded-lg w-96 space-y-3">
            <h2 className="text-lg font-semibold">Add Appointment</h2>

            <select
              className="w-full border rounded p-2"
              value={formData.patient_id}
              onChange={(e) =>
                setFormData({ ...formData, patient_id: e.target.value })
              }
            >
              <option value="">Select Patient</option>
              {patients.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>

            <Input
              placeholder="Doctor Name"
              value={formData.doctor_name}
              onChange={(e) =>
                setFormData({ ...formData, doctor_name: e.target.value })
              }
            />

            <Input
              type="datetime-local"
              value={formData.appointment_date}
              onChange={(e) =>
                setFormData({ ...formData, appointment_date: e.target.value })
              }
            />

            <select
              className="w-full border rounded p-2"
              value={formData.status}
              onChange={(e) =>
                setFormData({ ...formData, status: e.target.value })
              }
            >
              <option>Scheduled</option>
              <option>Completed</option>
              <option>Cancelled</option>
            </select>

            <div className="flex justify-end gap-2 pt-3">
              <Button variant="outline" onClick={() => setShowModal(false)}>
                Cancel
              </Button>
              <Button onClick={handleSubmit}>
                Save
              </Button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Appointments;