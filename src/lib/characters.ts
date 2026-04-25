import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  Timestamp,
} from "firebase/firestore";
import { db } from "./firebase";

export type Character = {
  id: string;
  name: string;
  description: string;
  tags: Record<string, unknown>;
  notes: string;
  createdAt: Timestamp;
};

type NewCharacterInput = {
  name: string;
  description: string;
  tags?: Record<string, unknown>;
  notes?: string;
};

const charactersCollection = collection(db, "characters");

export async function createCharacter(input: NewCharacterInput): Promise<Character> {
  const docRef = await addDoc(charactersCollection, {
    name: input.name,
    description: input.description,
    tags: input.tags ?? {},
    notes: input.notes ?? "",
    createdAt: serverTimestamp(),
  });

  const snapshot = await getDoc(docRef);
  const data = snapshot.data();

  return {
    id: snapshot.id,
    name: data?.name ?? "",
    description: data?.description ?? "",
    tags: (data?.tags as Record<string, unknown>) ?? {},
    notes: data?.notes ?? "",
    createdAt: (data?.createdAt as Timestamp) ?? Timestamp.fromDate(new Date()),
  };
}

export async function getCharacter(id: string): Promise<Character | null> {
  const ref = doc(charactersCollection, id);
  const snapshot = await getDoc(ref);

  if (!snapshot.exists()) {
    return null;
  }

  const data = snapshot.data();

  return {
    id: snapshot.id,
    name: data.name,
    description: data.description,
    tags: (data.tags as Record<string, unknown>) ?? {},
    notes: data.notes,
    createdAt: data.createdAt as Timestamp,
  };
}

export async function getAllCharacters(): Promise<Character[]> {
  const q = query(charactersCollection, orderBy("createdAt", "desc"));
  const snapshot = await getDocs(q);

  return snapshot.docs.map((docSnap) => {
    const data = docSnap.data();

    return {
      id: docSnap.id,
      name: data.name,
      description: data.description,
      tags: (data.tags as Record<string, unknown>) ?? {},
      notes: data.notes,
      createdAt: data.createdAt as Timestamp,
    };
  });
}

