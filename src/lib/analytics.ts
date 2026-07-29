import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from './firebase';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
  };
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {},
    operationType,
    path,
  };
  console.error('Firestore Analytics Error:', JSON.stringify(errInfo));
}

// Generate or retrieve session ID
function getSessionId(): string {
  if (typeof window === 'undefined') return 'server_session';
  let sid = sessionStorage.getItem('lala_analytics_session');
  if (!sid) {
    sid = 's_' + Math.random().toString(36).substring(2, 11) + '_' + Date.now();
    sessionStorage.setItem('lala_analytics_session', sid);
  }
  return sid;
}

export interface TrackEventParams {
  eventType: 'button_click' | 'section_view' | 'nav_click' | 'contact_click' | 'video_play' | 'filter_change' | 'lead_form_submit';
  elementId: string;
  elementText?: string;
  category?: string;
  metadata?: Record<string, unknown> | string;
}

export async function trackEvent({
  eventType,
  elementId,
  elementText,
  category,
  metadata,
}: TrackEventParams): Promise<void> {
  try {
    const sessionId = getSessionId();

    const sanitizedElementId = elementId.substring(0, 128).replace(/[^a-zA-Z0-9_\-.]/g, '_');
    const sanitizedElementText = elementText ? elementText.substring(0, 255) : undefined;
    const sanitizedCategory = category ? category.substring(0, 64) : undefined;
    const metaString = metadata
      ? (typeof metadata === 'string' ? metadata : JSON.stringify(metadata)).substring(0, 2040)
      : undefined;

    const eventPayload: Record<string, unknown> = {
      eventType,
      elementId: sanitizedElementId,
      sessionId,
      createdAt: serverTimestamp(),
    };

    if (sanitizedElementText) eventPayload.elementText = sanitizedElementText;
    if (sanitizedCategory) eventPayload.category = sanitizedCategory;
    if (metaString) eventPayload.metadata = metaString;

    const path = 'analytics_events';
    await addDoc(collection(db, path), eventPayload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, 'analytics_events');
  }
}
