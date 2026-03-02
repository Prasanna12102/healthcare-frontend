import API from "./api";

export const getMedicalRecords = async () => {
  const res = await API.get("/medical-records");
  return res.data;
};

export const createMedicalRecord = async (data: any) => {
  const res = await API.post("/medical-records", data);
  return res.data;
};