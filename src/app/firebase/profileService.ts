import { collection, getDocs, addDoc, deleteDoc, doc } from "firebase/firestore";
import { Profile } from "../context/DonationContext";
import { db } from "./config";
import { getDonations } from "./donationService";

export async function getProfiles() {
  const snapshot = await getDocs(
    collection(db, "profiles")
  );

  const profiles = await Promise.all(
    snapshot.docs.map(async (doc) => {
      const donations = await getDonations(doc.id);

      return {
        id: doc.id,
        donations,
        ...doc.data()
      };
    })
  );

  return profiles;
}

export async function saveProfile(profile: {
  name: string;
  emoji: string;
  isEmployee: boolean;
}) {

  const docRef = await addDoc(
    collection(db, "profiles"),
    profile
  );

  return docRef.id;
}

export async function deleteProfile(
  profileId: string
) {
  await deleteDoc(
    doc(db, "profiles", profileId)
  );
}