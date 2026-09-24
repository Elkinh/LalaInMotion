export interface TrackEventParams {
  eventType: 'button_click' | 'section_view' | 'nav_click' | 'contact_click' | 'video_play' | 'filter_change' | 'lead_form_submit';
  elementId: string;
  elementText?: string;
  category?: string;
  metadata?: Record<string, unknown> | string;
}

/**
 * Client-side event tracker (no database connection required).
 */
export function trackEvent(_params: TrackEventParams): void {
  // Client-side analytics (lightweight, zero database overhead)
}
