import products from "../data/products";

export function getProduct(slug) {
  return products.find((product) => product.slug === slug);
}

export function getAllProducts() {
  return products;
}