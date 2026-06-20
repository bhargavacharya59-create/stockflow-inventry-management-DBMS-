import API from './authApi';

export const getDashboardStats = async () => {
  const response = await API.get('/dashboard/stats');
  return response.data;
};
