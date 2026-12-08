# Fethron CRM: Admissions module spec (Phase 1)

Based on research done in December 2026: Indian K-12 admission CRMs (Meritto, ExtraaEdge, LeadSquared, Entab, MyClassboard, Skolaro, Schoolites…), how admissions actually run in Tier-2/3 private schools, and the UX of the best admission and sales CRMs (Finalsite, OpenApply, SchoolMint, LeadSquared, Pipedrive, HubSpot, Zoho). Sources are listed at the end.

## 1. What we are building and for whom

A school's admissions desk on a cheap Android phone or an office PC, used by people with no IT support:

| Role | What they need from us |
|---|---|
| Receptionist / front office | Log a walk-in or call in 20 seconds; collect registration fee; tick documents |
| Counsellor (often a senior teacher) | "Who do I call today", one-tap call / WhatsApp, log the outcome, book a visit |
| Principal | Interaction slots, seat allocation, approve offers |
| Owner / trustee | One screen: enquiries, admissions, seats left per class, fees collected, which source works, which counsellor is slipping |

**Positioning**, from competitor gaps:
- simple enough to set up in a day;
- built for small-town lead sources (walk-ins, referrals, pamphlets, missed calls, WhatsApp), not only ads;
- the K-12 pieces college-focused CRMs skip: seats per class, family and sibling records, interaction slots, document checklist, and lead-to-student in one click;
- no hidden costs, and free export at any time.

## 2. Data model

- **Family (household):**
  - parents (name, relation, mobile, WhatsApp mobile, occupation)
  - area / locality
  - preferred language
  - transport need with route or stop
  - category (Gen / OBC / SC / ST / EWS)
  - links to siblings already in school
- **Enquiry:** one per child per academic year, child-centric. Fields:
  - child: name, DOB (age is checked against the state cutoff date), gender
  - class sought, and stream for Class 11
  - current school and class
  - source and sub-source: referrer family, teacher, campaign, pamphlet code
  - owner (counsellor)
  - stage
  - interest level (hot / warm / cold)
  - next follow-up date (required unless the enquiry is in a terminal stage)
  - lost reason, plus the school chosen instead
  - seat type: general / RTE / management
  - consent: timestamp, purpose, retention
  - created by, and audit trail
- **Activity:**
  - call, with an outcome
  - note
  - WhatsApp message
  - stage change
  - visit or interaction, attended or no-show
  - payment
  - document received
- **Task:** due date and time, type (call / WhatsApp / visit / document), owner, done-at.
- **Seat plan:** per class (and section) per academic year: capacity, RTE quota, admitted, offers held. Available = capacity − admitted − offers held.
- **Payment:** fee head (registration, admission, caution, first instalment), amount, mode (cash / UPI / cheque), reference, receipt number.
- **Document checklist:** items per class (birth certificate, TC, last report card, Aadhaar, APAAR / PEN, photos, category certificate). Each item is pending / received / not applicable.
  - Documents **never block** admission (RTE 5(3) and 14(2)); they stay "pending".

## 3. Stages (good defaults, school can rename)

New → Contacted → Visit scheduled → Visited → Registered → Interaction → Offered → Admitted

Terminal or side states: **Lost** (reason required), **Next session** (deferred and re-contacted automatically next season), **Waitlisted**.

- **Interaction vs test:** for Nursery to Class 8 the step is called **Interaction**. RTE Section 13 bans screening, so the product never calls it a test there. From Class 9 it can be called "Entrance test".
- **Automatic moves:**
  - a registration fee receipt moves the enquiry to Registered;
  - admission fee paid moves it to Admitted.
- **Manual moves:** Offered and Lost are set by hand.
- **Stale rule per stage:** each stage has an idle-day limit, for example New 1 day and Contacted 3 days. A lead past its limit is flagged red. Any activity resets the timer.

## 4. Screens (Phase 1)

1. **Today**, the counsellor home:
   - overdue calls (red) and calls due today, as one list;
   - new leads not yet contacted, with a first-response timer;
   - today's visits and interactions;
   - one-tap Call and WhatsApp on every row;
   - **Start calling** queue mode, which opens the next record automatically.
2. **Call outcome sheet.** A web app can't read the phone's call log, so:
   - when the counsellor returns from a `tel:` link, a bottom sheet opens;
   - outcome chips: Interested · Call back · Not reachable · Visit booked · Not interested;
   - a next step is required before saving;
   - each chip auto-creates the next task.
3. **Enquiries list:**
   - saved-view tabs with counts: Mine, New, Due today, Overdue, Visits, Stale;
   - filter chips: class, stage, source, counsellor;
   - search by phone or name;
   - bulk actions: assign, change stage, WhatsApp;
   - stale rows highlighted.
4. **Enquiry record:**
   - header: child, class, stage, owner, Call and WhatsApp buttons;
   - next-task strip;
   - stage checklist;
   - timeline;
   - family and siblings;
   - documents;
   - payments;
   - at most 3 tabs: Overview, Activity, Documents & fees.
5. **Pipeline board.** Columns per stage with counts; drag to move on desktop, a swipeable single column on phones.
6. **Visits & interactions.** Day and week agenda:
   - book a slot from the record;
   - WhatsApp reminder to the parent;
   - mark attended or no-show, which creates a follow-up task.
7. **Seats.** Class × capacity / admitted / offers held / available:
   - RTE pool shown separately;
   - waitlist with the reason for each position (sibling, date).
8. **Quick add**, for a walk-in or call: parent mobile, child name, class, source.
   - Duplicate check on the mobile number: "Sharma family already has an enquiry. Add as sibling?"
9. **Owner dashboard:**
   - funnel this season, compared with last year;
   - seats left per class;
   - enquiries and admissions by source, offline sources included;
   - overdue follow-ups per counsellor;
   - fees collected today (registration and admission).
10. **Convert to student.** One click; the family, child and fees carry over, so nothing is entered twice.
11. **Settings:**
    - classes and seats;
    - stages and stale days;
    - sources;
    - counsellors and auto-assign (round robin);
    - fee heads per state (Delhi caps registration at ₹25, UP has its own rules);
    - age cutoff date;
    - WhatsApp templates;
    - auto-delete of unconverted enquiries after N days (DPDP).

**Capture (Phase 1.5, needs the backend):**
- public walk-in / QR form;
- Excel import of old registers;
- WhatsApp messages and missed calls that become leads automatically;
- Facebook and Google lead sync.

## 5. Automations (defaults on)

- **Auto-assign** new leads round-robin; the first WhatsApp welcome goes out immediately.
- **First-response timer** on new leads, red after 1 hour in working hours.
- **Stale rules** per stage, as described in section 3.
- **Visit and interaction reminders** to parents the day before and 2 hours before.
- **Document reminders** for items still pending after admission.
- **Re-engagement:**
  - "Next session" and lost-to-fees leads come back as tasks in November, the start of next season;
  - siblings of current students are suggested as leads.

## 6. What changes from the current portal

- **Merges:**
  - Analytics goes into Dashboard;
  - Campaigns becomes a Sources report;
  - Invoices goes into Fees.
- **New nav:**
  - Today
  - Dashboard
  - Admissions: Enquiries · Pipeline · Visits · Seats
  - School (Phase 2): Students · Attendance · Exams · Transport
  - Fees
  - Messages
  - Settings
- **Inputs:** no native `<select>`; use the custom Select everywhere.
- **Languages:** Hindi and English UI strings from the start.

## 7. Out of scope for Phase 1

Live GPS, payroll, period-wise attendance, Meta conversion events in the UI, telephony / IVR integration (Phase 1.5 with the backend), and parent self-booking of slots (Phase 2).

## Sources (selection)

- **Lifecycle and statuses:** [Finalsite roles & statuses](https://schooladmin.zendesk.com/hc/en-us/articles/6219324337677-Roles-Statuses-Explained)
- **Seats and enrolment:**
  - [OpenApply enrolment analytics](https://help.openapply.com/hc/en-us/articles/4405366337549-Enrolment-Analytics)
  - [SchoolMint waitlists](https://schoolmint.com/schoolmint-enroll-feature-deep-dive-waitlist-management/)
- **Daily work views:**
  - [LeadSquared Smart Views](https://help.leadsquared.com/smart-views-feature-guide/)
  - [Pipedrive rotting](https://support.pipedrive.com/en/article/the-rotting-feature)
  - [Skolaro enquiry management](https://www.skolaro.com/enquiery-management-system)
- **Indian K-12 vendors:**
  - [Meritto K-12](https://www.meritto.com/k12-crm-software-for-school-admissions)
  - [MyClassboard](https://www.myclassboard.com/?p=2709)
  - [Schoolites](https://schoolites.com/school-admission-management-software)
- **Law and regulation:**
  - [RTE screening ban (LawBhoomi)](https://lawbhoomi.com/can-schools-conduct-interviews-or-screening-tests-for-admission-in-india/)
  - [DPDP Fourth Schedule](https://www.dpdpa.com/schedule/schedule4.html)
  - [Delhi fee act 2025](https://prsindia.org/files/bills_acts/acts_states/delhi/2025/Act4of2025DL.pdf)
- **Season timing:** [Deccan Chronicle, admission season pressure (Dec 2026)](https://www.deccanchronicle.com/amp/southern-states/andhra-pradesh/202728-academic-year-admissions-already-pressuring-private-school-teachers-2010525)
- **Competitor reviews:**
  - [Meritto (Software Advice)](https://www.softwareadvice.com/crm/comprehensive-admission-suite-profile/reviews/)
  - [LeadSquared (Capterra)](https://www.capterra.com/p/130199/LeadSquared/reviews/)
  - [ExtraaEdge (Capterra)](https://www.capterra.com/p/184015/ExtraaEdge/)
