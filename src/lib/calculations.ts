import { EnrollmentType } from "../components/models/BudgetModel";
import { Department } from "./firebaseUtils";

const TEACHER_SALARY = 2000000;
const AVG_FACILITY_COST = 100000;
const EQUIPMENT_COST = 100000;
const ENGLISHCREDITS = 10;
const MATHCREDITS = 15;

export const DEPARTMENTS_FIXED: Department[] = [
  { id: "1", name: "Math", availableTeachers: 2, facilityCapacity: 100 },
  { id: "2", name: "English", availableTeachers: 2, facilityCapacity: 120 },
];

export interface AllocationResult {
  name: string;
  allocatedStudents: number;
  teachers: number;
  costPerCreditHour: number;
  facilityUtilization: number;
  departmentCost: number;
  projectedRevenue: number;
}

export const calculateResourceAllocation = (
  input: EnrollmentType
): AllocationResult[] => {
  const {
    englishEnrollment,
    englishTeachers,
    englishFacility,
    mathEnrollment,
    mathTeachers,
    mathFacility,
  } = input;
  console.log(
    "=====",
    englishEnrollment,
    englishTeachers,
    englishFacility,
    mathEnrollment,
    mathTeachers,
    mathFacility
  );

  const results: AllocationResult[] = DEPARTMENTS_FIXED.map((dept) => {
    const totalProjectedStudents =
      dept.name === "English" ? englishEnrollment : mathEnrollment;

    const totalTeachers =
      dept.name === "English" ? englishTeachers : mathTeachers;
    const allocatedStudents = Math.round(
      totalProjectedStudents / totalTeachers
    );
    const facilityCapacity =
      dept.name === "English" ? englishFacility : mathFacility;

    const totalCost =
      TEACHER_SALARY * totalTeachers + AVG_FACILITY_COST + EQUIPMENT_COST;

    const totalCredits =
      allocatedStudents *
      (dept.name === "English" ? ENGLISHCREDITS : MATHCREDITS);
    const costPerCreditHour = totalCredits > 0 ? totalCost / totalCredits : 0;

    const facilityUtilization = facilityCapacity
      ? allocatedStudents / facilityCapacity
      : 0;

    const projectedRevenue =
      dept.name === "English"
        ? (englishEnrollment || 0) * totalCredits
        : (mathEnrollment || 0) * totalCredits;

    return {
      name: dept.name,
      allocatedStudents,
      teachers: totalTeachers || 0,
      costPerCreditHour: Math.round(costPerCreditHour * 100) / 100,
      facilityUtilization: Math.round(facilityUtilization * 100) / 100,
      departmentCost: totalCost,
      projectedRevenue: projectedRevenue,
    };
  });
  console.log("----", results);

  return results;
};

export const generateScenarioName = (): string => {
  const now = new Date();
  const timestamp = now.toISOString().slice(0, 19).replace("T", " ");
  return `Budget Proposal as of ${timestamp}`;
};
