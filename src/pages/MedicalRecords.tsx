import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getMedicalRecords, createMedicalRecord } from "@/services/medicalRecordService";
import { getPatients } from "@/services/patientService";

const MedicalRecords = () => {
  const [records, setRecords] = useState<any[]>([]);
  const [patients, setPatients] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    patient_id: "",
    diagnosis: "",
    treatment: "",
    notes: "",
    record_date: "",
  });

  useEffect(() => {
    fetchRecords();
    fetchPatients();
  }, []);

  const fetchRecords = async () => {
    const data = await getMedicalRecords();
    setRecords(data);
  };

  const fetchPatients = async () => {
    const data = await getPatients();
    setPatients(data);
  };

  const handleSubmit = async () => {
    await createMedicalRecord(formData);
    setShowModal(false);
    fetchRecords();
  };

  return (
    <div className="space-y-6 p-6">

      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Medical Records</h1>
        <Button onClick={() => setShowModal(true)}>Add Record</Button>
      </div>

      <div className="border rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-muted">
            <tr>
              <th className="px-4 py-3 text-left">Patient</th>
              <th className="px-4 py-3 text-left">Diagnosis</th>
              <th className="px-4 py-3 text-left">Treatment</th>
              <th className="px-4 py-3 text-left">Date</th>
            </tr>
          </thead>
          <tbody>
            {records.map((r) => (
              <tr key={r.id} className="border-t">
                <td className="px-4 py-3">{r.patients?.name}</td>
                <td className="px-4 py-3">{r.diagnosis}</td>
                <td className="px-4 py-3">{r.treatment}</td>
                <td className="px-4 py-3">
                  {new Date(r.record_date).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
          <div className="bg-white p-6 rounded-lg w-96 space-y-3">
            <h2 className="text-lg font-semibold">Add Medical Record</h2>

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

            <Input placeholder="Diagnosis"
              onChange={(e) => setFormData({...formData, diagnosis: e.target.value})}
            />

            <Input placeholder="Treatment"
              onChange={(e) => setFormData({...formData, treatment: e.target.value})}
            />

            <Input type="date"
              onChange={(e) => setFormData({...formData, record_date: e.target.value})}
            />

            <Button onClick={handleSubmit}>Save</Button>
          </div>
        </div>
      )}

    </div>
  );
};

export default MedicalRecords;