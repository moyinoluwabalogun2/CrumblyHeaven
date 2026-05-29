import { db } from './firebase';
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  getDocs,
  query,
  where,
} from 'firebase/firestore';

const col = collection(db, 'products');

const cleanProductData = (data) => ({
  name: data.name || '',
  price: Number(data.price || 0),
  category: data.category || 'Pastries',
  description: data.description || '',
  image: data.image || '',
  available: data.available ?? true,
});

export const getAllProducts = async () => {
  const snap = await getDocs(col);
  return snap.docs.map((document) => ({
    id: document.id,
    ...document.data(),
  }));
};

export const getProductsByCategory = async (category) => {
  const q = query(col, where('category', '==', category));
  const snap = await getDocs(q);

  return snap.docs.map((document) => ({
    id: document.id,
    ...document.data(),
  }));
};

export const addProduct = async (data) => {
  const productData = cleanProductData(data);

  const docRef = await addDoc(col, {
    ...productData,
    createdAt: new Date().toISOString(),
  });

  return {
    id: docRef.id,
    ...productData,
  };
};

export const updateProduct = async (id, data) => {
  const productData = cleanProductData(data);

  await updateDoc(doc(db, 'products', id), {
    ...productData,
    updatedAt: new Date().toISOString(),
  });

  return {
    id,
    ...productData,
  };
};

export const deleteProduct = async (id) => {
  return deleteDoc(doc(db, 'products', id));
};