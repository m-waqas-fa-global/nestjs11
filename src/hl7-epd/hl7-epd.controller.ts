import { Controller, Get, Header } from '@nestjs/common';
import { Hl7EpdService } from './services/hl7-epd.service';


@Controller('hl7-epd')
export class Hl7EpdController {
  constructor(private readonly hl7EpdService: Hl7EpdService) {}

  private patientDetail = {
  "message_header": {
    "standard": "HL7 v2.x",
    "message_type": "ORM^O01",
    "message_datetime": "2026-12-30T14:30:00",
    "sending_facility": "Procare Pearland"
  },
  "patient": {
    "patient_id": "MRN-849201",
    "assigning_authority": "EPD",
    "name": {
      "family_name": "M",
      "given_name": "WAQAS",
      "middle_initial": "Ali"
    },
    "date_of_birth": "1974-05-18",
    "age": 23,
    "sex": "M",
    "address": {
      "street": "4120 Oak Lawn Ave",
      "city": "Dallas",
      "state": "TX",
      "postal_code": "75219",
      "country": "USA"
    },
    "phone": "214-555-0194"
  },
  "visit": {
    "visit_number": "VST2026123001",
    "patient_class": {
      "code": "E",
      "description": "Emergency"
    },
    "assigned_location": {
      "point_of_care": "ED_BAY_04",
      "facility": "MAIN_HOSP"
    },
    "admit_datetime": "2026-12-30T14:15:00",
    "chief_complaint": "Acute substernal chest pain radiating to left arm",
    "diagnosis": {
      "coding_system": "ICD-10-CM",
      "code": "R07.9",
      "description": "Chest pain, unspecified"
    },
    "attending_doctor": {
      "npi": "1234567893",
      "family_name": "SMITH",
      "given_name": "JANE",
      "middle_initial": "A",
      "degree": "MD"
    },
    "vitals": {
      "blood_pressure_mmHg": "148/92",
      "heart_rate_bpm": 98,
      "respiratory_rate_rpm": 20,
      "spo2_percent": 97,
      "temperature_f": 98.6
    },
    "orders": [
      {
        "placer_order_number": "ORD1001",
        "order_control": "NW",
        "order_datetime": "2026-12-30T14:30:00",
        "procedure_code": "93005",
        "procedure_description": "Electrocardiogram (12-lead ECG)"
      },
      {
        "placer_order_number": "ORD1002",
        "order_control": "NW",
        "order_datetime": "2026-12-30T14:30:00",
        "procedure_code": "84484",
        "procedure_description": "Troponin I, quantitative"
      }
    ]
  }
  }

  private patientData = {
          mrn: "1004592",
          bsn: "999999999",
          firstName: "Ali",
          lastName: "WAQAS",
          dob: "1985-04-12",
          gender: "M",
          street: "Gulshan Colony Lahore",
          city: "Lahore",
          postalCode: "1015",
          phone: "+31612345678",
  };

  @Get("generate-hl7")
  send():any{
     return this.hl7EpdService.createPatientHL7(this.patientData)
  }
}
