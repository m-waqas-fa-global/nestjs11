// src/hl7-epd/enums/adt-event.enum.ts
export enum AdtEventEnum {
  ADMIT = 'A01',               // Admit / Visit Notification (Inpatient)
  TRANSFER = 'A02',            // Transfer a Patient
  DISCHARGE = 'A03',           // Discharge / End Visit
  REGISTER = 'A04',            // Register a Patient (Outpatient / New Patient)
  PRE_ADMIT = 'A05',           // Pre-admit a Patient
  UPDATE = 'A08',              // Update Patient Information (Demographics)
  CANCEL_ADMIT = 'A11',        // Cancel Admit / Visit Notification
  CANCEL_DISCHARGE = 'A13',    // Cancel Discharge
  ADD_PERSON = 'A28',          // Add Person Information (MPI / Demographics only)
  UPDATE_PERSON = 'A31',       // Update Person Information (MPI / Demographics only)
  MERGE_PATIENT = 'A40',       // Merge Patient - Patient Identifier List
}
