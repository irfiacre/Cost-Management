import { Department, Scenario } from "./firebaseUtils";

// Constants
const TEACHER_SALARY = 50000;
const FACILITY_COST = 10000;
const EQUIPMENT_COST = 50;
const CREDITS = 15;

export const DEPARTMENTS_FIXED: Department[] = [
  { id: "1", name: "Math", availableTeachers: 2, facilityCapacity: 100 },
  { id: "2", name: "English", availableTeachers: 2, facilityCapacity: 120 },
];

export interface AllocationResult {
  name: string;
  allocatedStudents: number;
  costPerCreditHour: number;
  facilityUtilization: number;
}

export interface CalculationInput {
  englishEnrollment: number;
  mathEnrollment: number;
}

export const calculateResourceAllocation = (
  input: CalculationInput
): AllocationResult[] => {
  const { englishEnrollment, mathEnrollment } = input;

  const results: AllocationResult[] = DEPARTMENTS_FIXED.map((dept) => {
    const totalProjectedStudents =
      dept.name === "English" ? englishEnrollment : mathEnrollment;
    const totalTeachers = dept.availableTeachers;
    console.log("--------", dept.availableTeachers, totalTeachers);

    const allocatedStudents = Math.round(
      (dept.availableTeachers / totalTeachers) * totalProjectedStudents
    );

    const totalCost =
      TEACHER_SALARY + FACILITY_COST + EQUIPMENT_COST * allocatedStudents;
    const totalCredits = allocatedStudents * CREDITS;
    const costPerCreditHour = totalCredits > 0 ? totalCost / totalCredits : 0;

    const facilityUtilization =
      dept.facilityCapacity > 0 ? allocatedStudents / dept.facilityCapacity : 0;

    return {
      name: dept.name,
      allocatedStudents,
      costPerCreditHour: Math.round(costPerCreditHour * 100) / 100, // Round to 2 decimal places
      facilityUtilization: Math.round(facilityUtilization * 100) / 100, // Round to 2 decimal places
    };
  });
  console.log("========", results);

  return results;
};

export const generateScenarioName = (): string => {
  const now = new Date();
  const timestamp = now.toISOString().slice(0, 19).replace("T", " ");
  return `Budget Proposal as of ${timestamp}`;
};
