
interface Patient {
  name: string;
  age: number;
  isEmergency: boolean;
  symptoms: string[];
}

const admittedWards: readonly string[] = ["Ward A", "Ward B", "ICU"];

type Vitals = [number, number, boolean];

function rejectIntake(reason: string): never {
  throw new Error(`Intake rejected: ${reason}`);
}

function parsePatient(raw: unknown): Patient {
  if (typeof raw !== "object" || raw === null) {
    rejectIntake("intake data is not an object");
  }

  const data = raw as Patient;

  if (typeof data.name !== "string" || typeof data.age !== "number") {
    rejectIntake("missing required patient fields");
  }

  return data;
}

function admitPatient(
  patient: Patient,
  vitals: Vitals,
  priority: number = 1,
  notes?: string
): string {
  const [temperature, heartRate, isStable] = vitals;

  const stabilityLabel = isStable ? "stable" : "unstable";

  const ward = patient.isEmergency ? admittedWards[2] : admittedWards[0];

  let summary =
    `Admitted ${patient.name} (age ${patient.age}) to ${ward}\n` +
    `  Vitals: ${temperature}°C, ${heartRate}bpm, ${stabilityLabel}\n` +
    `  Symptoms: ${patient.symptoms.join(", ")}\n` +
    `  Priority: ${priority}`;

  if (notes) {
    summary += `\n  Notes: ${notes}`;
  }

  return summary;
}

type Admission = (p: Patient) => string;

const quickAdmit: Admission = (p) => `${p.name} logged for triage.`;


const incomingData: unknown = {
  name: "Ada Obi",
  age: 34,
  isEmergency: true,
  symptoms: ["fever", "shortness of breath"],
};

const patient = parsePatient(incomingData);
const vitals: Vitals = [38.9, 112, false];

console.log(admitPatient(patient, vitals, 1, "Flagged for ICU review"));
console.log(quickAdmit(patient));