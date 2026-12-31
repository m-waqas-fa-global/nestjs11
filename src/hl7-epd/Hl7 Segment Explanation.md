# Hum EPD (ePowerDocs) se seedha JSON mein baat kyun nahi karte?
1. EPD / Purane EHR Systems HL7 v2 par bane hote hain:
   Bohot saare hospital aur EPD systems 1990s–2000s ke HL7 v2 architecture (aur MLLP/TCP socket) par chal rahe hain, jab JSON exist bhi nahi karta tha. Unke interfaces HL7 v2 hi accept karte hain.
2. Normal JSON mein koi fixed healthcare standard nahi hota: 
   Agar aap apna JSON bhejo to ek developer patientName likhega, dusra first_name likhega. HL7 v2 mein dono systems pehle se jaante hain ke PID-5 hi name hai.
3. Lightweight aur Fast:
   HL7 pipe format (|) mein keys ("firstName":) baar-baar repeat nahi hotin, isliye payload chhota aur network par fast hota hai.

# HL7 use karne ka Exact Purpose kya hai?
Healthcare mein har hospital, lab machine, EPD, aur billing software (jaise RoverMD) alag-alag company ka hota hai. In sab ko ek common zubaan (standard protocol) mein baat karwane ke liye HL7 banaya gaya hai:

- Fixed Rules & Structure: Har segment aur field ki jagah pehle se fix hoti hai (jaise PID-5 matlab hamesha Patient Name, PID-7 matlab hamesha Date of Birth). Koi confusion nahi hoti.
- Event-Driven Communication: Patient register hua (ADT^A04), admit hua (ADT^A01), update hua (ADT^A08), ya lab result aaya (ORU^R01) — har event ka fixed code hota hai.
- Guaranteed Confirmation (ACK): Jab aap message bhejte ho, samne wala system MSA|AA (Accepted) ya AE/AR (Error/Reject) wapas bhejta hai taake koi patient data missing na ho.

# Major EHR / EMR Softwares jo HL7 FHIR Use Karte Hain
1. Epic (Large Hospitals & Enterprises): Apne Open.Epic aur SMART on FHIR ecosystem ke zariye JSON-based FHIR R4 APIs deta hai (Patient, Observation, Appointment, Condition, etc.)
2. Oracle Health (pehle Cerner) (Large Hospitals): FHIR R4 REST APIs + OAuth 2.0 (SMART on FHIR) aur Bulk Data export support karta hai.

# Practical Reality (Industry mein dono kaise chalte hain)
1. FHIR (REST + JSON + OAuth 2.0): Jab aapki web/mobile app ko EHR se data pull/push karna ho (jaise Patient profile, Allergies, Medications, Clinical notes).
2. HL7 v2 (Pipe | format + MLLP): Real-time background events (jaise ADT registration/discharge, lab orders/results) ke liye aaj bhi bohot saare systems—including hospitals aur EPD jaise   setups—HL7 v2 hi chalate hain. Isiliye bade integrations mein HL7 v2 aur FHIR dono ki understanding bohot valuable hoti hai.

`HL7 FHIR url:` https://www.hl7.org/fhir/patient-example.json.html

`HL7` = Patient & Clinical communication (EHR/EPD ↔ Apps/Labs), aur `EDI X12` = Billing, Claims & Remittance communication (Provider/RCM ↔ Insurance Payers).


# HL7 v2.3 (`ADT^A04`) Message & Segment Breakdown

This document breaks down every segment in the provided HL7 `ADT^A04` (Patient Registration) message, including a 1-liner summary, HL7 v2.3 minimum (required) and maximum field counts, and field-by-field explanation tables.

> [!NOTE]
> In HL7 v2, trailing empty fields are omitted. Because `MSH-12` is `2.3`, the base limits below follow **HL7 v2.3** (with notes where newer versions such as v2.3.1+ extend field counts—for example, `IN1` in your sample uses fields beyond v2.3's original 39).

---

## Quick Segment Summary

| Segment | 1-Liner Bio | Min (Required) Fields | Max Fields (HL7 v2.3) | Highest Field in Sample |
| :--- | :--- | :--- | :--- | :--- |
| **MSH** | Message routing header (sender, receiver, timestamp, message type, version). | 6 (`MSH-1, 2, 9, 10, 11, 12`) | 20 | `MSH-12` |
| **EVN** | Trigger event details (what happened, when it was logged, and by whom). | 1 (`EVN-2`) | 5 *(7 in v2.5+)* | `EVN-5` |
| **PID** | Core patient demographics and identifiers (MRN, name, DOB, address, phone). | 2 (`PID-3, PID-5`) | 30 | `PID-22` |
| **PV1** | Current encounter/visit context (visit class, location, admit timestamp). | 1 (`PV1-2`) | 52 | `PV1-44` |
| **GT1** | Financially responsible person/guarantor for the patient's medical account. | 2 (`GT1-1, GT1-3` or `GT1-21`) | 52 | `GT1-6` *(trailing pipes to 9)* |
| **IN1** | Patient's health insurance policy, payer, group, and subscriber details. | 3 (`IN1-1, IN1-2, IN1-3`) | 39 *(53 in v2.3.1+)* | `IN1-46` *(trailing pipes to 53)* |
| **NK1** | Emergency contact or next-of-kin details (name, relationship, phone, role). | 1 (`NK1-1`) | 37 | `NK1-7` |

---

## 1. `MSH` — Message Header

- **1-Liner Bio:** Defines message routing, timestamps, message type, control ID, processing mode, and HL7 version for the entire payload.
- **Field Limits (HL7 v2.3):** Minimum **6 required** fields (`MSH-1`, `MSH-2`, `MSH-9`, `MSH-10`, `MSH-11`, `MSH-12`) | Maximum **20** fields (`MSH-1`–`MSH-20`).

```hl7
MSH|^~\&||456|ADT|3344|20261231133513||ADT^A04|20261231133513|P|2.3
```

| Field | Value | Field Name | Explanation / Purpose |
| :--- | :--- | :--- | :--- |
| **MSH-1** | `\|` | Field Separator | Defines `\|` as the separator between fields across the message (counts as field 1 itself). |
| **MSH-2** | `^~\&` | Encoding Characters | Defines sub-delimiters: component (`^`), repetition (`~`), escape (`\`), subcomponent (`&`). |
| **MSH-3** | *(empty)* | Sending Application | Application sending the message (omitted here). |
| **MSH-4** | `456` | Sending Facility | Facility/site ID where the message originated. |
| **MSH-5** | `ADT` | Receiving Application | Target application/module receiving the message. |
| **MSH-6** | `3344` | Receiving Facility | Target facility/site ID receiving the message. |
| **MSH-7** | `20261231133513` | Date/Time of Message | Message creation timestamp (`2026-12-31 13:35:13`). |
| **MSH-8** | *(empty)* | Security | Optional security/authentication string. |
| **MSH-9** | `ADT^A04` | Message Type | `ADT` (Patient Administration) + `A04` (Register a Patient). |
| **MSH-10** | `20261231133513` | Message Control ID | Unique message ID echoed in `MSA-2` of the ACK response. |
| **MSH-11** | `P` | Processing ID | Environment indicator (`P` = Production). |
| **MSH-12** | `2.3` | Version ID | HL7 standard version (`2.3`). |

---

## 2. `EVN` — Event Type

- **1-Liner Bio:** Records which HL7 trigger event occurred, when it was logged, and which user/operator initiated it.
- **Field Limits (HL7 v2.3):** Minimum **1 required** field (`EVN-2`) | Maximum **5** fields in v2.3 (`EVN-1`–`EVN-5`; expanded to **7** in v2.5+).

```hl7
EVN|A04|20261231133513|||XXX^^^^^^^^488
```

| Field | Value | Field Name | Explanation / Purpose |
| :--- | :--- | :--- | :--- |
| **EVN-1** | `A04` | Event Type Code | Trigger event code (`A04` = Register a Patient). |
| **EVN-2** | `20261231133513` | Recorded Date/Time | Timestamp when the event was recorded (`2026-12-31 13:35:13`). |
| **EVN-3** | *(empty)* | Date/Time Planned Event | Scheduled timestamp if the event was pre-planned. |
| **EVN-4** | *(empty)* | Event Reason Code | Reason code explaining why the event occurred. |
| **EVN-5** | `XXX^^^^^^^^488` | Operator ID | User who triggered the event (ID: `XXX`, Assigning Authority: `488`). |

---

## 3. `PID` — Patient Identification

- **1-Liner Bio:** Stores permanent patient demographic details and identifiers such as MRN, name, date of birth, sex, address, and contact info.
- **Field Limits (HL7 v2.3):** Minimum **2 required** fields (`PID-3`, `PID-5`) | Maximum **30** fields (`PID-1`–`PID-30`).

```hl7
PID|1||310119||MARTIN^RICHARD^||19670211|M||White|3300 Bay Area Blvd^^La Porte^TX^77571||8323181649^^CP^^^^|^^PH^rick.martin1967@gmail.com^^||||VN-310119-5|462372929|||Not Hispanic or Latino
```

| Field | Value | Field Name | Explanation / Purpose |
| :--- | :--- | :--- | :--- |
| **PID-1** | `1` | Set ID – PID | Sequence number (`1`) for this PID segment. |
| **PID-2** | *(empty)* | Patient ID (External) | Legacy/external patient ID (deprecated in favor of `PID-3`). |
| **PID-3** | `310119` | Patient Identifier List | Primary patient identifier / MRN (`310119`). |
| **PID-4** | *(empty)* | Alternate Patient ID | Secondary/alternate patient identifier. |
| **PID-5** | `MARTIN^RICHARD^` | Patient Name | Last name `MARTIN`, First name `RICHARD`. |
| **PID-6** | *(empty)* | Mother's Maiden Name | Patient's mother's maiden name. |
| **PID-7** | `19670211` | Date/Time of Birth | Patient DOB (`1967-02-11`). |
| **PID-8** | `M` | Sex | Administrative sex (`M` = Male). |
| **PID-9** | *(empty)* | Patient Alias | Any known alias names. |
| **PID-10** | `White` | Race | Patient race classification. |
| **PID-11** | `3300 Bay Area Blvd^^La Porte^TX^77571` | Patient Address | Street `3300 Bay Area Blvd`, City `La Porte`, State `TX`, ZIP `77571`. |
| **PID-12** | *(empty)* | County Code | Patient county/parish code. |
| **PID-13** | `8323181649^^CP^^^^` | Phone Number – Home | Number `8323181649`, Equipment Type `CP` (Cellular Phone). |
| **PID-14** | `^^PH^rick.martin1967@gmail.com^^` | Phone Number – Business | Equipment Type `PH`, Email `rick.martin1967@gmail.com`. |
| **PID-15–17** | *(empty)* | Language / Marital / Religion | Primary language (`15`), marital status (`16`), religion (`17`). |
| **PID-18** | `VN-310119-5` | Patient Account Number | Billing/visit account identifier (`VN-310119-5`). |
| **PID-19** | `462372929` | SSN Number – Patient | Patient Social Security Number. |
| **PID-20–21** | *(empty)* | Driver's License / Mother's ID | Driver's license number (`20`), mother's identifier (`21`). |
| **PID-22** | `Not Hispanic or Latino` | Ethnic Group | Patient ethnicity. |

---

## 4. `PV1` — Patient Visit

- **1-Liner Bio:** Captures details specific to the patient's current encounter/visit, including patient class, location, and admit timestamp.
- **Field Limits (HL7 v2.3):** Minimum **1 required** field (`PV1-2`) | Maximum **52** fields (`PV1-1`–`PV1-52`).

```hl7
PV1||3^E/R^02|EMERGENCY ROOM|||||||||||||||||||||||||||||||||||||||||20261231133513|
```

| Field | Value | Field Name | Explanation / Purpose |
| :--- | :--- | :--- | :--- |
| **PV1-1** | *(empty)* | Set ID – PV1 | Sequence number for the visit segment. |
| **PV1-2** | `3^E/R^02` | Patient Class | Visit classification (custom/site-coded `3^E/R^02` for Emergency Room). |
| **PV1-3** | `EMERGENCY ROOM` | Assigned Patient Location | Department/unit where the patient is located. |
| **PV1-4–43** | *(empty)* | Encounter Metadata | Admission type, attending/referring doctors, service, visit number, etc. (40 empty fields). |
| **PV1-44** | `20261231133513` | Admit Date/Time | Timestamp when the visit/admission began (`2026-12-31 13:35:13`). |
| **PV1-45** | *(empty)* | Discharge Date/Time | Trailing empty field for discharge timestamp. |

---

## 5. `GT1` — Guarantor

- **1-Liner Bio:** Identifies the person or entity financially responsible for paying the patient's healthcare bills.
- **Field Limits (HL7 v2.3):** Minimum **2 required** fields (`GT1-1`, and `GT1-3` or `GT1-21`) | Maximum **52** fields (`GT1-1`–`GT1-52`).

```hl7
GT1|1|230|MARTIN^RICHARD^|||8323181649^^CP^^^|||
```

| Field | Value | Field Name | Explanation / Purpose |
| :--- | :--- | :--- | :--- |
| **GT1-1** | `1` | Set ID – GT1 | Sequence number (`1`) for this guarantor entry. |
| **GT1-2** | `230` | Guarantor Number | Internal guarantor account/ID number (`230`). |
| **GT1-3** | `MARTIN^RICHARD^` | Guarantor Name | Last name `MARTIN`, First name `RICHARD`. |
| **GT1-4** | *(empty)* | Guarantor Spouse Name | Spouse name of guarantor. |
| **GT1-5** | *(empty)* | Guarantor Address | Mailing address of guarantor. |
| **GT1-6** | `8323181649^^CP^^^` | Guarantor Ph Num – Home | Phone `8323181649`, Equipment Type `CP` (Cellular Phone). |
| **GT1-7–9** | *(empty)* | Business Phone / DOB / Sex | Trailing empty fields (`GT1-7` business phone, `GT1-8` DOB, `GT1-9` sex). |

---

## 6. `IN1` — Insurance

- **1-Liner Bio:** Holds health insurance payer, group, policy, and insured subscriber information for billing and claims.
- **Field Limits (HL7 v2.3):** Minimum **3 required** fields (`IN1-1`, `IN1-2`, `IN1-3`) | Maximum **39** fields in v2.3 (**53** fields in v2.3.1–v2.5; this message uses v2.3.1+ field positions up to `IN1-53`).

```hl7
IN1|1||39026|UMR FKA UMR WAUSAU|^^^^|||76420134||||||||MARTIN^RICHARD|Self|19670211|3300 BAY AREA BLVD APT 12112|||||||||||||||||155102112929||||||1||||M|||||||
```

| Field | Value | Field Name | Explanation / Purpose |
| :--- | :--- | :--- | :--- |
| **IN1-1** | `1` | Set ID – Insurance | Sequence number (`1`) for primary insurance. |
| **IN1-2** | *(empty)* | Insurance Plan ID | Plan code/ID (empty in this sample despite standard `R` status). |
| **IN1-3** | `39026` | Insurance Company ID | Payer identifier (`39026`). |
| **IN1-4** | `UMR FKA UMR WAUSAU` | Insurance Company Name | Name of the insurance carrier/payer. |
| **IN1-5** | `^^^^` | Insurance Company Address | Carrier address (empty components). |
| **IN1-6–7** | *(empty)* | Contact / Phone | Insurance contact person (`6`) and phone (`7`). |
| **IN1-8** | `76420134` | Group Number | Employer/insurance group number. |
| **IN1-9–15** | *(empty)* | Group / Plan Dates / Type | Group name, employer info, effective/expiration dates, plan type. |
| **IN1-16** | `MARTIN^RICHARD` | Name of Insured | Policy subscriber's name (`MARTIN^RICHARD`). |
| **IN1-17** | `Self` | Insured's Relationship | Relationship between patient and subscriber (`Self`). |
| **IN1-18** | `19670211` | Insured's Date of Birth | Subscriber DOB (`1967-02-11`). |
| **IN1-19** | `3300 BAY AREA BLVD APT 12112` | Insured's Address | Subscriber street address. |
| **IN1-20–35** | *(empty)* | Assignment / Coordination / Employer | Benefits assignment, COB priority, notice/verification fields, etc. |
| **IN1-36** | `155102112929` | Policy Number | Subscriber's insurance policy/member number. |
| **IN1-37–41** | *(empty)* | Deductible / Limits / Billing | Policy deductible, co-pay, and billing indicator fields. |
| **IN1-42** | `1` | Insured's Employment Status | *(v2.3.1+)* Employment status code of the insured (`1`). |
| **IN1-43–45** | *(empty)* | Sex / Employer Address / Verify | Insured sex (`43`), employer address (`44`), verification status (`45`). |
| **IN1-46** | `M` | Prior Insurance Plan ID | *(v2.3.1+)* Standard position is Prior Insurance Plan ID (`M` here may reflect a site-specific mapping such as marital status/sex). |
| **IN1-47–53** | *(empty)* | Trailing v2.3.1+ Fields | Coverage type, handicap, policy IDs (`47`–`53`). |

---

## 7. `NK1` — Next of Kin / Associated Parties

- **1-Liner Bio:** Records emergency contacts, next of kin, or related parties along with their relationship and contact info.
- **Field Limits (HL7 v2.3):** Minimum **1 required** field (`NK1-1`) | Maximum **37** fields (`NK1-1`–`NK1-37`).

```hl7
NK1|1|Martin^Blake^^|SON|^^^^|8323181649||EMERGENCY
```

| Field | Value | Field Name | Explanation / Purpose |
| :--- | :--- | :--- | :--- |
| **NK1-1** | `1` | Set ID – NK1 | Sequence number (`1`) for this contact entry. |
| **NK1-2** | `Martin^Blake^^` | Name | Last name `Martin`, First name `Blake`. |
| **NK1-3** | `SON` | Relationship | Relationship to the patient (`SON`). |
| **NK1-4** | `^^^^` | Address | Contact address (empty components). |
| **NK1-5** | `8323181649` | Phone Number | Home/primary contact phone number. |
| **NK1-6** | *(empty)* | Business Phone Number | Work phone number. |
| **NK1-7** | `EMERGENCY` | Contact Role | Role of this associated party (`EMERGENCY` contact). |

---
---

# EPD HL7 v2.3 Response (`ACK^A04`) Segment Breakdown

This document breaks down the **ACK (Acknowledgment)** response returned by **EPD**, including 1-liner bios, HL7 v2.3 minimum (required) and maximum field counts, and field-by-field explanation tables.

| Segment | Details | Min (Required) Fields | Max Fields (HL7 v2.3) | Highest Field in Sample |
| --- | --- | --- | --- | --- |
| MSH | Message routing header from EPD (sender, receiver, timestamp, ACK type, version). | 6 (`MSH-1, 2, 9, 10, 11, 12`) | 20 | `MSH-12` |
| MSA | Acknowledgment status confirming whether the original message was accepted or rejected. | 2 (`MSA-1, MSA-2`) | 6 | `MSA-2` |
---

## 1. `MSH` — Message Header — Field Explanation Table
| Field | Value | Field Name | Explanation / Purpose |
| --- | --- | --- | --- |
| MSH-1 | `\|` | Field Separator | Delimiter separating fields across the message (counts as field 1 itself). |
| MSH-2 | `^~\&` | Encoding Characters | Sub-delimiters: component (`^`), repetition (`~`), escape (`\`), subcomponent (`&`). |
| MSH-3 | `EPD` | Sending Application | Application sending this ACK (`EPD`). |
| MSH-4 | `456` | Sending Facility | Facility ID sending the response (`456`). |
| MSH-5 | (empty) | Receiving Application | Target receiving application (omitted here). |
| MSH-6 | `456` | Receiving Facility | Target receiving facility ID (`456`). |
| MSH-7 | `202612313301` | Date/Time of Message | Response timestamp (`202612313301`; hour `33` is non-standard). |
| MSH-8 | (empty) | Security | Optional security/authentication string. |
| MSH-9 | `ACK^A04` | Message Type | `ACK` (Acknowledgment) for trigger event `A04` (Patient Registration). |
| MSH-10 | `20261231133513` | Message Control ID | Unique ID of this ACK message. |
| MSH-11 | `P` | Processing ID | Environment mode (`P` = Production). |
| MSH-12 | `2.3` | Version ID | HL7 standard version (`2.3`). |
---

## 2. `MSA` — Message Acknowledgment — Field Explanation Table
| Field | Value | Field Name | Explanation / Purpose |
| --- | --- | --- | --- |
| MSA-1 | `AA` | Acknowledgment Code | `AA` = Application Accept (`AE` = Application Error, `AR` = Application Reject). |
| MSA-2 | `20261231133513` | Message Control ID | Echoes `MSH-10` from the outbound `ADT^A04` message to match request and response. |
| MSA-3 | (omitted) | Text Message | Optional human-readable status/error description. |
| MSA-4 | (omitted) | Expected Sequence Number | Optional sequence number for legacy sequencing protocols. |
| MSA-5 | (omitted) | Delayed Acknowledgment Type | Optional indicator for delayed ACK mode. |
| MSA-6 | (omitted) | Error Condition | Optional coded error reason when `MSA-1` is `AE` or `AR`. |
