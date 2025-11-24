//   async getUserFromDB(userId: string) {
//     const doc = await this.firestore.collection('users').doc(userId).get();
//     return doc.exists ? doc.data() : null;
//   }

//   async createUserInDB(user: any) {
//     await this.firestore.collection('users').doc(user.id).set(user);
//   }
