import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { getProfiles, saveProfile, deleteProfile } from '../firebase/profileService';

export interface Donation {
  id: string;
  product: string;
  quantity: number;
  unit: string;
  points: number;
  date: string;
  donor: string;
  hasPenalty: boolean;
  originalPoints?: number;
}

export interface Profile {
  id: string;
  name: string;
  emoji: string;
  donations: Donation[];
  isEmployee: boolean;
}

interface DonationContextType {
  profiles: Profile[];
  addDonation: (profileId: string, donation: Omit<Donation, 'id'>) => void;
  updateDonation: (profileId: string, donationId: string, donation: Partial<Donation>) => void;
  deleteDonation: (profileId: string, donationId: string) => void;
  getProfile: (profileId: string) => Profile | undefined;
  getTotalPoints: (profileId: string) => number;
  addEmployee: (name: string) => Promise<void>;
  deleteEmployee: (profileId: string) => Promise<void>;
}

const DonationContext = createContext<DonationContextType | undefined>(undefined);

export function DonationProvider({ children }: { children: ReactNode }) {

  const [profiles, setProfiles] = useState<Profile[]>([]);

  useEffect(() => {
  async function loadProfiles() {
    try {
      const firestoreProfiles = await getProfiles();

      setProfiles(firestoreProfiles as Profile[]);

      console.log(
        "Perfis carregados:",
        firestoreProfiles
      );
    } catch (error) {
      console.error(
        "Erro ao carregar perfis:",
        error
      );
    }
  }

  loadProfiles();
}, []);

  const addDonation = (profileId: string, donation: Omit<Donation, 'id'>) => {
    setProfiles((prev) =>
      prev.map((profile) =>
        profile.id === profileId
          ? {
              ...profile,
              donations: [
                ...profile.donations,
                { ...donation, id: Date.now().toString() },
              ],
            }
          : profile
      )
    );
  };

  const updateDonation = (profileId: string, donationId: string, updatedDonation: Partial<Donation>) => {
    setProfiles((prev) =>
      prev.map((profile) =>
        profile.id === profileId
          ? {
              ...profile,
              donations: profile.donations.map((d) =>
                d.id === donationId ? { ...d, ...updatedDonation } : d
              ),
            }
          : profile
      )
    );
  };

  const deleteDonation = (profileId: string, donationId: string) => {
    setProfiles((prev) =>
      prev.map((profile) =>
        profile.id === profileId
          ? {
              ...profile,
              donations: profile.donations.filter((d) => d.id !== donationId),
            }
          : profile
      )
    );
  };

  const getProfile = (profileId: string) => {
    return profiles.find((p) => p.id === profileId);
  };

  const getTotalPoints = (profileId: string) => {
    const profile = profiles.find((p) => p.id === profileId);
    if (!profile) return 0;
    return profile.donations.reduce((sum, d) => sum + d.points, 0);
  };

  const addEmployee = async (name: string) => {
    
    await saveProfile({
      name: name,
      emoji: '👤',
      isEmployee: true
    });

    const firebaseProfiles = await getProfiles();

    setProfiles(firebaseProfiles as Profile[]);

  };

  const deleteEmployee =  async (profileId: string) => {
    
    await deleteProfile(profileId);

    const firebaseProfiles =
      await getProfiles();

    setProfiles(firebaseProfiles as Profile[]);

  };

  return (
    <DonationContext.Provider
      value={{
        profiles,
        addDonation,
        updateDonation,
        deleteDonation,
        getProfile,
        getTotalPoints,
        addEmployee,
        deleteEmployee,
      }}
    >
      {children}
    </DonationContext.Provider>
  );
}

export function useDonations() {
  const context = useContext(DonationContext);
  if (!context) {
    throw new Error('useDonations must be used within DonationProvider');
  }
  return context;
}
