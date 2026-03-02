import { useEffect, useState } from "react";
import { Search, Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  getPatients,
  createPatient,
  deletePatient,
  updatePatient,
} from "@/services/patientService";

interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  phone: string;
  address: string;
  medical_history: string;
  created_at: string;
}

const Patients = () => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    phone: "",
    address: "",
    medical_history: "",
  });

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      const data = await getPatients();
      setPatients(data);
    } catch (error) {
      console.error("Error fetching patients:", error);
    }
  };

  const handleSubmit = async () => {
    if (!formData.name || !formData.age) return;

    try {
      if (editId) {
        await updatePatient(editId, {
          ...formData,
          age: Number(formData.age),
        });
      } else {
        await createPatient({
          ...formData,
          age: Number(formData.age),
        });
      }

      setShowModal(false);
      setEditId(null);
      setFormData({
        name: "",
        age: "",
        gender: "",
        phone: "",
        address: "",
        medical_history: "",
      });

      fetchPatients();
    } catch (error) {
      console.error("Error saving patient:", error);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deletePatient(id);
      fetchPatients();
    } catch (error) {
      console.error("Error deleting patient:", error);
    }
  };

  const handleEdit = (patient: Patient) => {
    setEditId(patient.id);
    setFormData({
      name: patient.name,
      age: String(patient.age),
      gender: patient.gender,
      phone: patient.phone,
      address: patient.address,
      medical_history: patient.medical_history,
    });
    setShowModal(true);
  };

  const filteredPatients = patients.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.phone.includes(search) ||
    p.gender.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 p-6">

      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Patients</h1>
          <p className="text-muted-foreground">
            {patients.length} registered patients
          </p>
        </div>

        <Button onClick={() => setShowModal(true)} className="gap-2">
          <Plus className="w-4 h-4" />
          Add Patient
        </Button>
      </div>

      {/* SEARCH */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search by name, phone, or gender..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* TABLE */}
      <div className="border rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-muted">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold">Name</th>
              <th className="px-4 py-3 text-left text-sm font-semibold">Age</th>
              <th className="px-4 py-3 text-left text-sm font-semibold">Gender</th>
              <th className="px-4 py-3 text-left text-sm font-semibold">Phone</th>
              <th className="px-4 py-3 text-left text-sm font-semibold">Address</th>
              <th className="px-4 py-3 text-left text-sm font-semibold">Medical History</th>
              <th className="px-4 py-3 text-left text-sm font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredPatients.map((patient) => (
              <tr key={patient.id} className="border-t">
                <td className="px-4 py-3">{patient.name}</td>
                <td className="px-4 py-3">{patient.age}</td>
                <td className="px-4 py-3">{patient.gender}</td>
                <td className="px-4 py-3">{patient.phone}</td>
                <td className="px-4 py-3">{patient.address}</td>
                <td className="px-4 py-3">{patient.medical_history}</td>
                <td className="px-4 py-3">
  <div className="flex items-center gap-2">
    <Button
      size="sm"
      variant="outline"
      className="px-3"
      onClick={() => handleEdit(patient)}
    >
      Edit
    </Button>

    <Button
      size="sm"
      variant="destructive"
      className="px-3"
      onClick={() => handleDelete(patient.id)}
    >
      Delete
    </Button>
  </div>
</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg w-96 space-y-3">
            <h2 className="text-lg font-semibold">
              {editId ? "Update Patient" : "Add Patient"}
            </h2>

            <Input
              placeholder="Name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />

            <Input
              placeholder="Age"
              value={formData.age}
              onChange={(e) =>
                setFormData({ ...formData, age: e.target.value })
              }
            />

            <Input
              placeholder="Gender"
              value={formData.gender}
              onChange={(e) =>
                setFormData({ ...formData, gender: e.target.value })
              }
            />

            <Input
              placeholder="Phone"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
            />

            <Input
              placeholder="Address"
              value={formData.address}
              onChange={(e) =>
                setFormData({ ...formData, address: e.target.value })
              }
            />

            <Input
              placeholder="Medical History"
              value={formData.medical_history}
              onChange={(e) =>
                setFormData({ ...formData, medical_history: e.target.value })
              }
            />

            <div className="flex justify-end gap-2 pt-3">
              <Button variant="outline" onClick={() => {
                setShowModal(false);
                setEditId(null);
              }}>
                Cancel
              </Button>
              <Button onClick={handleSubmit}>
                {editId ? "Update" : "Save"}
              </Button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Patients;