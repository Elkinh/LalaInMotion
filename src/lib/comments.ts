import {
  collection,
  doc,
  setDoc,
  query,
  where,
  onSnapshot,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from './firebase';
import { CommentItem } from '../types';

export interface NewCommentInput {
  section: 'empresas' | 'personas';
  authorName: string;
  authorRole?: string;
  comment: string;
  rating?: number;
}

export async function submitComment(input: NewCommentInput): Promise<string> {
  const commentId = `comment_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
  const commentRef = doc(db, 'comments', commentId);

  const payload: any = {
    section: input.section,
    authorName: input.authorName.trim(),
    comment: input.comment.trim(),
    createdAt: serverTimestamp(),
  };

  if (input.authorRole && input.authorRole.trim()) {
    payload.authorRole = input.authorRole.trim();
  }

  if (input.rating && input.rating >= 1 && input.rating <= 5) {
    payload.rating = input.rating;
  }

  await setDoc(commentRef, payload);
  return commentId;
}

export function subscribeComments(
  section: 'empresas' | 'personas',
  callback: (comments: CommentItem[]) => void
): () => void {
  try {
    const q = query(
      collection(db, 'comments'),
      where('section', '==', section)
    );

    return onSnapshot(
      q,
      (snapshot) => {
        const results: CommentItem[] = [];
        snapshot.forEach((docSnap) => {
          const data = docSnap.data();
          results.push({
            id: docSnap.id,
            section: data.section,
            authorName: data.authorName || 'Anónimo',
            authorRole: data.authorRole || '',
            comment: data.comment || '',
            rating: data.rating || 5,
            createdAt: data.createdAt,
          });
        });

        // Sort client-side by createdAt descending
        results.sort((a, b) => {
          const timeA = a.createdAt?.toMillis ? a.createdAt.toMillis() : (a.createdAt?.seconds ? a.createdAt.seconds * 1000 : 0);
          const timeB = b.createdAt?.toMillis ? b.createdAt.toMillis() : (b.createdAt?.seconds ? b.createdAt.seconds * 1000 : 0);
          return timeB - timeA;
        });

        callback(results);
      },
      (error) => {
        console.warn('Firestore comments snapshot notice:', error.message);
        callback([]);
      }
    );
  } catch (err) {
    console.warn('Firestore comments setup error:', err);
    callback([]);
    return () => {};
  }
}
