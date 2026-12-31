import { Injectable } from '@nestjs/common';
import Client, { HL7_2_5, Message } from "node-hl7-client";
import { AdtEventEnum } from '../enums/adt-event.enum';


@Injectable()
export class Hl7EpdService {

  createPatientHL7(patient: any): any {
    const triggerEvent = patient.eventType || AdtEventEnum.REGISTER;
    const messageControlId = `MSG_${Date.now()}`;

    // Initialize Message directly with MSH header values
    const message = new Message({
      messageHeader: {
        msh_3: process.env.HL7_SENDING_APP || 'EXTERNAL_APP',
        msh_4: process.env.HL7_SENDING_FACILITY || 'CLINIC_A',
        msh_5: process.env.HL7_RECEIVING_APP || 'EPD_SYSTEM',
        msh_6: process.env.HL7_RECEIVING_FACILITY || 'HOSPITAL_EPD',
        msh_9_1: 'ADT',
        msh_9_2: triggerEvent,
        msh_10: messageControlId,
        msh_11_1:  'T',
        // msh_12: '2.5',
        // msh_18: 'UTF-8',
      },
    });

    // Add EVN Segment
    const evn = message.addSegment('EVN');
    evn.set('1', triggerEvent);
    evn.set('2', new Date());

    // Add PID Segment
    const pid = message.addSegment('PID');
    pid.set('1', '1');
    pid.set('3.1', patient.mrn);
    pid.set('3.4', 'LOCAL_MRN');
    pid.set('3.5', 'PI');

    pid.set('5.1', patient.lastName);
    pid.set('5.2', patient.firstName);
    if (patient.middleName) {
      pid.set('5.3', patient.middleName);
    }

    pid.set('7', new Date(patient.dob));
    pid.set('8', patient.gender);

    pid.set('11.1', patient.street);
    pid.set('11.3', patient.city);
    pid.set('11.5', patient.postalCode);
    pid.set('11.6', patient.country || 'NLD');

    if (patient.phone) {
      pid.set('13', patient.phone);
    }

    // Add PV1 Segment
    const pv1 = message.addSegment('PV1');
    pv1.set('1', '1');
    pv1.set('2', 'O');

    return {
      msg:"Patient detail convert to HL7",
      data:message.toString()
  };
  }


     // ======================  Send Generated HL7 to EPD/TSystem =====================
  // async function sendToEPD(hl7Message) {
  // const client = new Client({ host: "10.0.0.50", version: "2.5" });

  // const connection = client.createConnection({ port: 2575 }, async (res) => {
  //   const ackCode = res.getMessage().get("MSA.1").toString();
  //   // AA = Application Accept, AE = Application Error, AR = Application Reject
  //   console.log("EPD Response Code:", ackCode);
  //   await connection.close();
  // });

  // await connection.sendMessage(hl7Message);
// }

 
}
