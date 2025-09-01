import { Injectable } from '@angular/core';
import { Firestore, collection, CollectionReference, collectionData, doc, addDoc, updateDoc, deleteDoc } from '@angular/fire/firestore';
import { Observable } from 'rxjs';

export interface User {
  id?: string;
  name: string;
  age: number;
  contact: string;
  createdAt?: number;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private usersCollection: CollectionReference<User>; // ✅ strongly typed collection

  constructor(private firestore: Firestore) {
    // 👇 make sure this name matches your Firestore collection ("users")
    this.usersCollection = collection(this.firestore, 'users') as CollectionReference<User>;
  }

  // 🔥 Real-time stream of all users
  getUsers(): Observable<User[]> {
    return collectionData(this.usersCollection, { idField: 'id' }) as Observable<User[]>;
  }

  // ➕ Add new user
  addUser(user: User) {
  return addDoc(this.usersCollection, {
    ...user,
    createdAt: Date.now() // ✅ store current timestamp
  });
}

  // ✏️ Update existing user
  updateUser(user: User) {
    if (!user.id) return Promise.reject('User ID is missing');
    const userDoc = doc(this.firestore, `users/${user.id}`);
    return updateDoc(userDoc, { name: user.name, age: user.age, contact: user.contact });
  }

  // ❌ Delete user
  deleteUser(id: string) {
    const userDoc = doc(this.firestore, `users/${id}`);
    return deleteDoc(userDoc);
  }
}
