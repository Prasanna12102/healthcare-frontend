import API from "./api";

export const getAppointments = async () => {
  const res = await API.get("/appointments");
  return res.data;
};

export const createAppointment = async (data: any) => {
  const res = await API.post("/appointments", data);
  return res.data;
};

export const deleteAppointment = async (id: string) => {
  const res = await API.delete(`/appointments/${id}`);
  return res.data;
};