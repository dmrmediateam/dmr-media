'use client'

export interface UTMParams {
  utm_source?: string
  utm_medium?: string
  utm_campaign?: string
  utm_term?: string
  utm_content?: string
  gclid?: string // Google Ads click ID
  fbclid?: string // Facebook click ID
}

export interface StoredUTMData extends UTMParams {
  first_visit?: string
  landing_page?: string
}

/**
 * Extract UTM parameters from URL
 */
export function getUTMParamsFromURL(): UTMParams {
  if (typeof window === 'undefined') return {}
  
  const params = new URLSearchParams(window.location.search)
  const utmParams: UTMParams = {}
  
  // Standard UTM parameters
  const utmKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'] as const
  utmKeys.forEach(key => {
    const value = params.get(key)
    if (value) {
      utmParams[key] = value
    }
  })
  
  // Track click IDs
  if (params.get('gclid')) utmParams.gclid = params.get('gclid')!
  if (params.get('fbclid')) utmParams.fbclid = params.get('fbclid')!
  
  return utmParams
}

/**
 * Store UTM parameters in sessionStorage (persists for browser session)
 */
export function storeUTMParams(params: UTMParams): void {
  if (typeof window === 'undefined') return
  
  // Only store if we have at least one UTM parameter
  if (Object.keys(params).length > 0) {
    const storedData: StoredUTMData = {
      ...params,
      first_visit: new Date().toISOString(),
      landing_page: window.location.pathname
    }
    sessionStorage.setItem('utm_params', JSON.stringify(storedData))
  }
}

/**
 * Get stored UTM parameters
 */
export function getStoredUTMParams(): StoredUTMData {
  if (typeof window === 'undefined') return {}
  
  const stored = sessionStorage.getItem('utm_params')
  return stored ? JSON.parse(stored) : {}
}

/**
 * Initialize UTM tracking on page load
 */
export function initUTMTracking(): void {
  if (typeof window === 'undefined') return
  
  const urlParams = getUTMParamsFromURL()
  
  // If UTM params exist in URL, store them (overwrites existing)
  if (Object.keys(urlParams).length > 0) {
    storeUTMParams(urlParams)
  }
  
  // Track page view with UTM params (for analytics)
  const storedParams = getStoredUTMParams()
  
  // Track with Facebook Pixel if available
  if (typeof window !== 'undefined' && (window as any).fbq && Object.keys(storedParams).length > 0) {
    try {
      (window as any).fbq('track', 'PageView', {
        content_name: storedParams.landing_page,
        ...storedParams
      })
    } catch (e) {
      // Silently fail if fbq is not available
    }
  }
}

/**
 * Google Ads — Sign Up (General Qualified) for $20M+ annual volume on /landing/google-general.
 */
export const GOOGLE_GENERAL_QUALIFIED_CONVERSION = 'AW-16882640022/R3WcCKiWvbIcEJbJovI-'

export function trackGoogleGeneralQualifiedSignup(onComplete?: () => void): void {
  if (typeof window === 'undefined') {
    onComplete?.()
    return
  }

  const gtag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag
  if (!gtag) {
    onComplete?.()
    return
  }

  let completed = false
  const finish = () => {
    if (completed) return
    completed = true
    onComplete?.()
  }

  try {
    gtag('event', 'conversion', {
      send_to: GOOGLE_GENERAL_QUALIFIED_CONVERSION,
      value: 100.0,
      currency: 'USD',
      event_callback: finish,
    })
    window.setTimeout(finish, 1000)
  } catch {
    finish()
  }
}

/**
 * Google Ads — "Submit lead form (1)" conversion. Fires on every successful
 * lead form submission across the site (see trackConversion for 'Lead' events).
 */
export const GOOGLE_ADS_LEAD_FORM_CONVERSION = 'AW-16882640022/R6v8CITK-dMcEJbJovI-'

export function trackGoogleAdsLeadFormConversion(onComplete?: () => void): void {
  if (typeof window === 'undefined') {
    onComplete?.()
    return
  }

  const gtag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag
  if (!gtag) {
    onComplete?.()
    return
  }

  let completed = false
  const finish = () => {
    if (completed) return
    completed = true
    onComplete?.()
  }

  try {
    gtag('event', 'conversion', {
      send_to: GOOGLE_ADS_LEAD_FORM_CONVERSION,
      value: 1.0,
      currency: 'USD',
      event_callback: finish,
    })
    window.setTimeout(finish, 1000)
  } catch {
    finish()
  }
}

/**
 * OpenAI Ads pixel — fires on successful application form submissions.
 */
export function trackOpenAiLeadCreated(additionalData: Record<string, unknown> = {}): void {
  if (typeof window === 'undefined') return

  try {
    const oaiq = (window as Window & { oaiq?: (...args: unknown[]) => void }).oaiq
    oaiq?.('measure', 'lead_created', {
      type: 'customer_action',
      amount: 0,
      currency: 'USD',
      ...additionalData,
    })
  } catch {
    // Silently fail if oaiq is not available
  }
}

/**
 * Track application form conversions (Meta, GA, OpenAI Ads).
 */
export function trackApplicationConversion(additionalData: Record<string, unknown> = {}): void {
  trackConversion('Lead', additionalData)
  trackOpenAiLeadCreated(additionalData)
}

/**
 * Meta Lead value per lead-quiz stage (revenue tier), so Meta can bid on lead quality.
 * Foundation (under $5M) still counts as a lead, at $0.
 */
export const QUIZ_LEAD_VALUES: Record<string, number> = {
  foundation: 0, // Under $5M
  consistency: 10, // $5M to $20M
  scaling: 100, // $20M to $40M
  'brand-building': 250, // $40M+
}

const QUIZ_LEAD_SENT_KEY = 'dmr_quiz_lead_sent'

/**
 * Lead-quiz conversion: the same Meta / GA / Google Ads / OpenAI tracking as
 * trackApplicationConversion, except the Meta Lead carries a USD value by stage
 * and a content_name of `lead-quiz-{stage}`, and fires only once per visit.
 * This replaces the quiz's plain Lead, so each quiz lead counts once.
 */
export function trackQuizLeadConversion(stage: string, additionalData: Record<string, unknown> = {}): void {
  if (typeof window === 'undefined') return

  try {
    if (window.sessionStorage.getItem(QUIZ_LEAD_SENT_KEY)) return
    window.sessionStorage.setItem(QUIZ_LEAD_SENT_KEY, '1')
  } catch {
    // Storage blocked (private mode): fire anyway.
  }

  const value = QUIZ_LEAD_VALUES[stage] ?? 0
  const utmParams = getStoredUTMParams()
  const eventID = `quiz-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`

  const fbq = (window as any).fbq
  if (fbq) {
    try {
      fbq(
        'track',
        'Lead',
        { ...utmParams, ...additionalData, value, currency: 'USD', content_name: `lead-quiz-${stage}` },
        { eventID }
      )
    } catch {
      // Silently fail if fbq is not available
    }
  }

  const gtag = (window as any).gtag
  if (gtag) {
    try {
      gtag('event', 'lead', { ...utmParams, ...additionalData })
    } catch {
      // Silently fail if gtag is not available
    }
  }

  trackGoogleAdsLeadFormConversion()
  trackOpenAiLeadCreated(additionalData)
}

/**
 * Track conversion event with UTM parameters
 */
export function trackConversion(eventName: string = 'Lead', additionalData: Record<string, any> = {}): void {
  if (typeof window === 'undefined') return
  
  const utmParams = getStoredUTMParams()
  
  // Track with Facebook Pixel
  if ((window as any).fbq) {
    try {
      (window as any).fbq('track', eventName, {
        ...utmParams,
        ...additionalData
      })
    } catch (e) {
      // Silently fail if fbq is not available
    }
  }
  
  // Track with Google Analytics if available
  if ((window as any).gtag) {
    try {
      (window as any).gtag('event', eventName.toLowerCase().replace(/\s+/g, '_'), {
        ...utmParams,
        ...additionalData
      })
    } catch (e) {
      // Silently fail if gtag is not available
    }
  }

  // Fire the Google Ads "Submit lead form" conversion on every lead submission
  if (eventName === 'Lead') {
    trackGoogleAdsLeadFormConversion()
  }
}
