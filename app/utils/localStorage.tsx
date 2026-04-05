export const getProducts = () => {
  if (typeof window === "undefined") return [];
  return JSON.parse(localStorage.getItem("products") || "[]");
};

export const saveProducts = (products: any) => {
  localStorage.setItem("products", JSON.stringify(products));
};
