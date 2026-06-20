import API from './authApi';

export const getSales = async () => {
  const response = await API.get('/sales');
  return response.data;
};

export const getSaleById = async (id) => {
  const response = await API.get(`/sales/${id}`);
  return response.data;
};

export const createSale = async (saleData) => {
  const response = await API.post('/sales', saleData);
  return response.data;
};

export const deleteSale = async (id) => {
  const response = await API.delete(`/sales/${id}`);
  return response.data;
};
