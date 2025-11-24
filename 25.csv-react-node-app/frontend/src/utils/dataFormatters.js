// Frontend utility functions
export const formatTableData = (data) => {
  if (!Array.isArray(data)) return [];
  return data.map(item => ({
    ...item,
    age: item.age ? parseInt(item.age, 10) : 'N/A',
  }));
};

export const getTableColumns = (data) => {
  if (!Array.isArray(data) || data.length === 0) return [];
  return Object.keys(data[0]);
};
