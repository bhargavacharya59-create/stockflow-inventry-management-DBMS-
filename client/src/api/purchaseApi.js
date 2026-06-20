import API from './authApi';

export const getPurchases = async () => {
  const response = await API.get('/purchases');
  return response.data;
};

export const getPurchaseById = async (id) => {
  const response = await API.get(`/purchases/${id}`);
  return response.data;
};

export const createPurchase = async (purchaseData) => {
  const response = await API.post('/purchases', purchaseData);
  return response.data;
};

export const deletePurchase = async (id) => {
  const response = await API.delete(`/purchases/${id}`);
  return response.data;
};
