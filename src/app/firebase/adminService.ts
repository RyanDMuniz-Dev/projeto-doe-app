import {
  doc,
  getDoc
} from "firebase/firestore";

import { db } from "./config";

export async function login(
  username: string,
  password: string
) {
  const adminRef = doc(
    db,
    "comissao",
    "admin"
  );

  const snapshot =
    await getDoc(adminRef);

  if (!snapshot.exists()) {
    return false;
  }

  const admin = snapshot.data();

  return (
    admin.username === username &&
    admin.password === password
  );
}