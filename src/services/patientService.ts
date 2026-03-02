import API from "./api";

export const getPatients = async () => {
  const response = await API.get("/patients");
  return response.data;
};

export const createPatient = async (data: any) => {
  const response = await API.post("/patients", data);
  return response.data;
};

export const updatePatient = async (id: string, data: any) => {
  const response = await API.put(`/patients/${id}`, data);
  return response.data;
};

export const deletePatient = async (id: string) => {
  const response = await API.delete(`/patients/${id}`);
  return response.data;
};