# GA4 deployment checklist

Branch-only integration. Do not merge until the preview build and consent UI have been checked.

- In GA4 Admin > Data streams > CreaxionAgency, turn OFF Enhanced Measurement before production. React sends explicit page_view and successful generate_lead events; this avoids history-based duplicate views and automatic form/click collection.
- In GA4, confirm Google Signals and advertising personalization remain off. Check the linked Google tag has no unexpected destinations (Google Ads or legacy GTM).
- In GA4, set the chosen event-data retention period (e.g. 2 months); confirm cookie duration and actual settings, and complete the privacy notice with retention, processor and international transfer details before production. The code sets an analytics cookie expiry of 180 days without rolling renewal.
- Mark generate_lead as a key event (if not already marked). Custom click events: click_whatsapp, click_phone, click_email, click_book_call ("Prenota una call" buttons). Link the verified Search Console property in GA4.
- Preview: check all four languages, accept/reject, footer preferences, form layout and navigation. The production GA ID deliberately does not load on preview domains.
- Production after approved merge: fresh browser, check no Google tag or analytics requests before consent or after reject, accept and verify one page_view per route in DebugView/Realtime, check click events, and verify revocation. Test lead tracking using a coordinated test submission only. Do not send customer details to GA.
- Vercel Analytics script has been removed from the entry point to avoid parallel tracking. Historical data is not deleted. No changes to DNS, redirects or hosting config.
