export interface PatientUser {
    szUserId: string;
    szName: string;
    szNIK: string;
    szPhone: string;
    permissions: string[];
}

export interface PatientProfile {
    szPatientProfileId: string;
    szUserId: string;
    iAge: number;
    szSex: string;
    szJob: string;
    szAddress1: string;
    szAddress2: string;
    szAddress3: string;
    user: PatientUser;
    diagnose?: PatientDiagnose;
}

export interface PatientDiagnose {
    szDiagnose: string;
}
