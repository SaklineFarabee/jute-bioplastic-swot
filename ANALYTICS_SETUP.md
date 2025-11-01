# Analytics & User Tracking Setup Guide

## Overview

This guide explains how to set up user interaction tracking and analytics for your Jute Bioplastic SWOT Analysis website.

---

## 1. Google Analytics Setup

### 1.1 Create Google Analytics Account

1. Go to [Google Analytics](https://analytics.google.com)
2. Click **Start measuring**
3. Create a new account:
   - **Account name:** "Jute Bioplastic SWOT"
   - **Website name:** "Jute Bioplastic SWOT Analysis"
   - **Website URL:** `https://YOUR-USERNAME.github.io/jute-bioplastic-swot/`
   - **Industry category:** "Manufacturing"
   - **Reporting timezone:** Your timezone

4. Accept the terms and create the property
5. You'll receive a **Measurement ID** (format: `G-XXXXXXXXXX`)

### 1.2 Add Google Analytics to Website

**Option A: Using gtag (Recommended)**

Add to `client/index.html` in the `<head>` section:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

Replace `G-XXXXXXXXXX` with your actual Measurement ID.

**Option B: Using React Analytics Library**

```bash
# Install react-ga4
pnpm add @react-ga/core @react-ga/react-router-dom
```

Update `client/src/App.tsx`:

```typescript
import { useEffect } from 'react';
import { useLocation } from 'wouter';
import { initializeApp } from '@react-ga/core';
import { usePageTracking } from '@react-ga/react-router-dom';

function App() {
  const [location] = useLocation();

  useEffect(() => {
    initializeApp({
      trackingId: 'G-XXXXXXXXXX',
    });
  }, []);

  usePageTracking(location);

  return (
    // Your app content
  );
}
```

### 1.3 Verify Installation

1. Go to your website
2. Open browser DevTools (F12)
3. Go to **Network** tab
4. Look for requests to `google-analytics.com` or `googletagmanager.com`
5. In Google Analytics, go to **Real-time** → **Overview**
6. You should see yourself as an active user

---

## 2. Track Specific Events

### 2.1 Form Submission Tracking

Update `client/src/components/ContactForm.tsx`:

```typescript
const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  setIsLoading(true);
  
  try {
    // ... form submission code ...
    
    if (response.ok) {
      // Track form submission
      if (window.gtag) {
        window.gtag('event', 'form_submission', {
          'event_category': 'engagement',
          'event_label': 'contact_form',
          'value': 1,
        });
      }
      
      setSubmitted(true);
      setFormData({ name: "", email: "", phone: "", message: "" });
    }
  } catch (err) {
    // Track form error
    if (window.gtag) {
      window.gtag('event', 'form_error', {
        'event_category': 'error',
        'event_label': 'contact_form_failed',
      });
    }
  }
};
```

### 2.2 Slide View Tracking

Update `client/src/pages/SlidePage.tsx`:

```typescript
useEffect(() => {
  if (slideId && window.gtag) {
    window.gtag('event', 'view_slide', {
      'event_category': 'engagement',
      'event_label': `slide_${slideId}`,
      'slide_number': currentSlide?.number,
    });
  }
}, [slideId]);
```

### 2.3 Button Click Tracking

Create a reusable hook `client/src/hooks/useTrackEvent.ts`:

```typescript
export function useTrackEvent() {
  return (eventName: string, eventData?: Record<string, any>) => {
    if (window.gtag) {
      window.gtag('event', eventName, eventData);
    }
  };
}
```

Use in components:

```typescript
import { useTrackEvent } from '@/hooks/useTrackEvent';

export function MyComponent() {
  const trackEvent = useTrackEvent();

  return (
    <button 
      onClick={() => {
        trackEvent('button_click', {
          'button_name': 'start_presentation',
          'event_category': 'engagement',
        });
        // Handle button action
      }}
    >
      Start Presentation
    </button>
  );
}
```

### 2.4 Custom Event List

Track these key interactions:

| Event | Category | Label | When |
|-------|----------|-------|------|
| `form_submission` | engagement | contact_form | User submits contact form |
| `form_error` | error | contact_form_failed | Form submission fails |
| `view_slide` | engagement | slide_[id] | User views a slide |
| `button_click` | engagement | [button_name] | User clicks important button |
| `scroll_depth` | engagement | [percentage] | User scrolls to certain depth |
| `download_presentation` | engagement | presentation | User downloads slides |
| `external_link_click` | engagement | [link_name] | User clicks external link |

---

## 3. Google Analytics Dashboard Setup

### 3.1 Create Custom Dashboard

1. Go to Google Analytics
2. Click **Dashboards** (left sidebar)
3. Click **Create** → **Blank dashboard**
4. Add these cards:

**Card 1: Key Metrics**
- Users (last 7 days)
- Sessions (last 7 days)
- Bounce rate
- Avg. session duration

**Card 2: Form Submissions**
- Event count for `form_submission`
- Conversion rate

**Card 3: Slide Views**
- Event count for `view_slide`
- Top slides viewed

**Card 4: Traffic Sources**
- Direct
- Organic search
- Referral
- Social

**Card 5: User Locations**
- Map of countries/cities

### 3.2 Set Up Alerts

1. Go to **Admin** → **Alerts**
2. Create alerts for:
   - High traffic spike (> 200% of daily average)
   - Low traffic (< 10 users/day)
   - Form submission errors
   - Unusual bounce rate

---

## 4. Form Submission Tracking (Formspree)

### 4.1 View Submissions in Formspree

1. Go to [Formspree Dashboard](https://formspree.io)
2. Select your form
3. View all submissions with:
   - Submission date/time
   - Visitor email
   - Message content
   - IP address

### 4.2 Export Form Data

```bash
# Formspree provides CSV export
# Go to form settings → Export submissions
```

### 4.3 Set Up Email Notifications

1. In Formspree dashboard
2. Go to **Settings**
3. Enable **Email Notifications**
4. Receive email for each submission

### 4.4 Webhook Integration (Advanced)

Create a webhook to log submissions to your own database:

```typescript
// In Formspree settings, add webhook URL
// Example: https://your-backend.com/api/form-submissions
```

---

## 5. Advanced Tracking

### 5.1 Scroll Depth Tracking

Create `client/src/hooks/useScrollTracking.ts`:

```typescript
import { useEffect } from 'react';

export function useScrollTracking() {
  useEffect(() => {
    let scrollTimeout: NodeJS.Timeout;
    
    const handleScroll = () => {
      clearTimeout(scrollTimeout);
      
      scrollTimeout = setTimeout(() => {
        const scrollPercent = Math.round(
          (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
        );
        
        if (scrollPercent >= 25 && scrollPercent < 50) {
          if (window.gtag) {
            window.gtag('event', 'scroll_depth', {
              'depth': '25%',
              'event_category': 'engagement',
            });
          }
        } else if (scrollPercent >= 50 && scrollPercent < 75) {
          if (window.gtag) {
            window.gtag('event', 'scroll_depth', {
              'depth': '50%',
              'event_category': 'engagement',
            });
          }
        } else if (scrollPercent >= 75) {
          if (window.gtag) {
            window.gtag('event', 'scroll_depth', {
              'depth': '75%',
              'event_category': 'engagement',
            });
          }
        }
      }, 1000);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
}
```

Use in `client/src/pages/Home.tsx`:

```typescript
import { useScrollTracking } from '@/hooks/useScrollTracking';

export default function Home() {
  useScrollTracking();
  // Rest of component
}
```

### 5.2 Session Duration Tracking

Google Analytics automatically tracks session duration, but you can customize:

```typescript
// Track time on specific section
const startTime = Date.now();

// When user leaves section
const timeSpent = (Date.now() - startTime) / 1000;
if (window.gtag) {
  window.gtag('event', 'time_on_section', {
    'section': 'presentation_slides',
    'duration': Math.round(timeSpent),
  });
}
```

### 5.3 User Engagement Score

Create a custom metric:

```typescript
let engagementScore = 0;

// Form submission: +50 points
if (formSubmitted) engagementScore += 50;

// Viewed 3+ slides: +30 points
if (slidesViewed >= 3) engagementScore += 30;

// Spent 2+ minutes: +20 points
if (sessionDuration >= 120) engagementScore += 20;

// Track custom metric
if (window.gtag) {
  window.gtag('event', 'engagement_score', {
    'value': engagementScore,
    'event_category': 'engagement',
  });
}
```

---

## 6. Data Analysis Reports

### 6.1 Weekly Report Template

Create a weekly report by:

1. Go to Google Analytics
2. Select date range: Last 7 days
3. Export data:
   - Users and sessions
   - Top pages
   - Form submissions
   - Referral sources

### 6.2 Key Metrics to Monitor

| Metric | Target | Action if Low |
|--------|--------|---------------|
| Users/week | 50+ | Promote on social media |
| Form submissions/week | 5+ | Improve form visibility |
| Avg. session duration | 2+ min | Improve content |
| Bounce rate | < 50% | Improve landing page |
| Slide views | 100+ | Promote slides |

### 6.3 Monthly Analysis

1. Compare month-over-month growth
2. Identify top performing slides
3. Analyze form submission quality
4. Review traffic sources
5. Plan improvements

---

## 7. Privacy & Compliance

### 7.1 GDPR Compliance

Add cookie consent banner to `client/src/App.tsx`:

```typescript
const [cookieConsent, setCookieConsent] = useState(
  localStorage.getItem('cookieConsent') === 'true'
);

useEffect(() => {
  if (!cookieConsent) {
    // Disable analytics until consent
    window.gtag?.('consent', 'default', {
      'analytics_storage': 'denied',
    });
  } else {
    window.gtag?.('consent', 'update', {
      'analytics_storage': 'granted',
    });
  }
}, [cookieConsent]);

return (
  <>
    {!cookieConsent && (
      <div className="fixed bottom-0 left-0 right-0 bg-slate-900 text-white p-4 z-50">
        <p>We use analytics to improve your experience.</p>
        <button onClick={() => {
          setCookieConsent(true);
          localStorage.setItem('cookieConsent', 'true');
        }}>
          Accept
        </button>
        <a href="/privacy-policy.html">Learn more</a>
      </div>
    )}
  </>
);
```

### 7.2 Data Retention

1. Go to Google Analytics → **Admin** → **Data Settings**
2. Set data retention: **14 months** (or your preference)
3. Enable **Auto-delete** for user data

### 7.3 Privacy Policy

Update `client/public/privacy-policy.html`:

```html
<h2>Analytics</h2>
<p>We use Google Analytics to understand how visitors use our site.</p>
<ul>
  <li>No personal information is collected by analytics</li>
  <li>Data is anonymized and aggregated</li>
  <li>You can opt-out using browser extensions</li>
</ul>

<h2>Form Data</h2>
<p>Form submissions are sent to Formspree and then to our email.</p>
<ul>
  <li>Data is retained for 30 days</li>
  <li>Only used to respond to your inquiry</li>
  <li>Never shared with third parties</li>
</ul>
```

---

## 8. Troubleshooting

### Issue: Google Analytics Not Tracking

**Solution:**
1. Check Measurement ID is correct
2. Verify script is in `<head>` section
3. Check browser console for errors
4. Disable ad blockers (they block GA)
5. Wait 24-48 hours for data to appear

### Issue: Form Submissions Not Showing

**Solution:**
1. Verify Formspree endpoint is correct
2. Check form submission in browser console
3. Test form at: `https://formspree.io/f/mpwzlnqj`
4. Check spam folder for Formspree confirmation

### Issue: Events Not Appearing

**Solution:**
1. Verify `window.gtag` is defined
2. Check event names (must match GA configuration)
3. Use Google Analytics Debugger extension
4. Check Real-time reports in GA

---

## 9. Resources

- [Google Analytics Documentation](https://support.google.com/analytics)
- [Google Analytics 4 Events Guide](https://developers.google.com/analytics/devguides/collection/ga4/events)
- [Formspree Documentation](https://formspree.io/docs/)
- [GDPR Analytics Compliance](https://gdpr.eu/)

---

## 10. Quick Start Checklist

- [ ] Create Google Analytics account
- [ ] Add Measurement ID to website
- [ ] Verify tracking is working
- [ ] Set up custom dashboard
- [ ] Add form submission tracking
- [ ] Add slide view tracking
- [ ] Create privacy policy
- [ ] Set up email alerts
- [ ] Test all tracking events
- [ ] Document analytics process

---

**Last Updated:** January 2024
**Maintained by:** Sakline Fahad Farabee

