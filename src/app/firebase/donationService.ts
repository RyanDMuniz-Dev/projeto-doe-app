import {
  addDoc,
  collection,
  doc,
  deleteDoc,
  updateDoc,
  getDocs,
  query,
  where
} from "firebase/firestore";

import { db } from "./config";

export async function saveDonation(
  donation: any
) {
  const docRef = await addDoc(
    collection(db, "donations"),
    donation
  );

  return docRef.id;
}

export async function updateDonation(
  donationId: string,
  updates: any
) {
  const donationRef = doc(
    db,
    "donations",
    donationId
  );

  await updateDoc(
    donationRef,
    updates
  );
}

export async function deleteDonation(
  donationId: string
) {
  const donationRef = doc(
    db,
    "donations",
    donationId
  );

  await deleteDoc(
    donationRef
  );
}

export async function getDonations(
  profileId: string
) {
  const q = query(
    collection(db, "donations"),
    where("profileId", "==", profileId)
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
}