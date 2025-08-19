import type { FirebaseFirestoreTypes } from '@react-native-firebase/firestore';

export interface BaivietType {
  id: string;
  title: string;
  detail: string;
  imageUrl: string;
  createdAt: FirebaseFirestoreTypes.Timestamp;
}

export type StackParamList = {
  Trangchu: undefined;
  Chitiet: { baiviet: BaivietType };
};
