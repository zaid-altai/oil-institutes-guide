/** @format */

// /** @format */

// // ضع إعدادات مشروعك ثم غيّر ENABLED إلى true
// import { initializeApp } from "firebase/app";
// import { getFirestore, collection, getDocs } from "firebase/firestore";
// import * as local from "./data";

// const ENABLED = false;
// const config = {
//   apiKey: "",
//   authDomain: "",
//   projectId: "",
//   storageBucket: "",
//   messagingSenderId: "",
//   appId: "",
// };
// const db = ENABLED ? getFirestore(initializeApp(config)) : null;

// // names: institutes | library | questions | glossary
// export async function getData(name) {
//   if (!db) return local[name];
//   try {
//     const snap = await getDocs(collection(db, name));
//     return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
//   } catch (e) {
//     return local[name];
//   }
// }
import {
  getDatabase,
  ref,
  set,
  push,
  update,
  remove,
  get,
  onValue,
} from "firebase/database";
import { initializeApp } from "firebase/app";
const firebaseConfig = {
  apiKey: "AIzaSyAy8FEjMiFDZpb1vp1jQ7pOjiefiHQ_XvM",
  authDomain: "oil-instituts.firebaseapp.com",
  databaseURL: "https://oil-instituts-default-rtdb.firebaseio.com",
  projectId: "oil-instituts",
  storageBucket: "oil-instituts.firebasestorage.app",
  messagingSenderId: "190961677529",
  appId: "1:190961677529:web:b776882ad2d75443d3bac8",
  measurementId: "G-LZRMQS1YFD",
};
const app = initializeApp(firebaseConfig);

const db = getDatabase(app);
export const getGlossaries = async () => {
  const snapshot = await get(ref(db, "glossary"));
  const data =
    snapshot.exists() ?
      Object.entries(snapshot.val()).map(([id, v]) => ({ ...v, id }))
    : [];
  console.log(data);
  return data;
};

export const getAdmission = async () => {
  try {
    const admission = await (await get(ref(db, "admission"))).val();
    console.log(admission);
    return admission;
  } catch (error) {
    console.log(error.message);
  }
};

export const getLink = async () => {
  try {
    const link = await (await get(ref(db, "link"))).val();
    console.log(link);
    return link;
  } catch (error) {
    console.log(error.message);
  }
};
export const getNews = async () => {
  try {
    const snapshot = await get(ref(db, "news"));
    if (!snapshot.exists()) return [];
    const data = Object.entries(snapshot.val()).map(([key, val]) => {
      return {
        id: key,
        ...val,
      };
    });
    console.log(data);
    return data;
  } catch (error) {
    console.log(error);
  }
};
