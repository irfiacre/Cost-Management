import { Department, Scenario } from './firebaseUtils';

// Demo departments data
export const demoDepartments: Department[] = [
  { id: '1', name: 'Math', availableTeachers: 2, facilityCapacity: 100 },
  { id: '2', name: 'English', availableTeachers: 2, facilityCapacity: 120 }
];

export const demoScenarios: Scenario[] = [
  // {
  //   id: '1',
  //   scenarioName: 'Demo Scenario - 100 Students',
  //   timestamp: new Date() as any,
  //   inputStudents: 100,
  //   departments: [
  //     {
  //       name: 'Math',
  //       allocatedStudents: 50,
  //       costPerCreditHour: 80.00,
  //       facilityUtilization: 0.50
  //     },
  //     {
  //       name: 'English',
  //       allocatedStudents: 50,
  //       costPerCreditHour: 80.00,
  //       facilityUtilization: 0.42
  //     }
  //   ]
  // }
];
