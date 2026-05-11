export const getProviders = async () => {
  const res = await fetch("http://localhost:5000/api/providers");
  return res.json();
};