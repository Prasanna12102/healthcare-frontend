import { useEffect, useState } from "react";
import { Search, Plus, Pill, AlertCircle, CheckCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import API from "@/services/api";
import { getPatients } from "@/services/patientService";

interface Prescription {
  id: string;
  patient_id: string;
  medication: string;
  dosage: string;
  instructions: string;
  prescribed_date: string;
  patients?: { name: string };
}

const Prescriptions = () => {
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [patients, setPatients] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    patient_id: "",
    medication: "",
    dosage: "",
    instructions: "",
  });

  useEffect(() => {
    fetchPrescriptions();
    fetchPatients();
  }, []);

  const fetchPrescriptions = async () => {
    const res = await API.get("/prescriptions");
    setPrescriptions(res.data);
  };

  const fetchPatients = async () => {
    const data = await getPatients();
    setPatients(data);
  };

  const handleSubmit = async () => {
    await API.post("/prescriptions", formData);
    setShowModal(false);
    setFormData({
      patient_id: "",
      medication: "",
      dosage: "",
      instructions: "",
    });
    fetchPrescriptions();
  };

  const filtered = prescriptions.filter((rx) =>
    rx.medication.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-heading">Prescriptions</h1>
          <p className="text-muted-foreground mt-1">
            Manage electronic prescriptions
          </p>
        </div>
        <Button onClick={() => setShowModal(true)} className="gap-2">
          <Plus className="w-4 h-4" /> New Prescription
        </Button>
      </div>

      {/* SEARCH */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search prescriptions..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* LIST */}
      <div className="space-y-3">
        {filtered.map((rx) => (
          <div
            key={rx.id}
            className="glass-card rounded-xl p-5 hover:shadow-md transition-all duration-200"
          >
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-lg bg-accent/10 flex items-center justify-center">
                <Pill className="w-5 h-5 text-accent" />
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="text-sm font-bold">{rx.medication}</p>
                  <span className="text-xs text-muted-foreground">·</span>
                  <span className="text-xs">{rx.dosage}</span>
                </div>

                <p className="text-xs text-muted-foreground mt-1">
                  Patient: {rx.patients?.name}
                </p>

                <p className="text-xs text-muted-foreground mt-1">
                  {rx.instructions}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
          <div className="bg-white p-6 rounded-lg w-96 space-y-3">
            <h2 className="text-lg font-semibold">Add Prescription</h2>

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
              placeholder="Medication"
              value={formData.medication}
              onChange={(e) =>
                setFormData({ ...formData, medication: e.target.value })
              }
            />

            <Input
              placeholder="Dosage"
              value={formData.dosage}
              onChange={(e) =>
                setFormData({ ...formData, dosage: e.target.value })
              }
            />

            <Input
              placeholder="Instructions"
              value={formData.instructions}
              onChange={(e) =>
                setFormData({ ...formData, instructions: e.target.value })
              }
            />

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

export default Prescriptions;