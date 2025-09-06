import { 
  collection, 
  addDoc, 
  getDocs, 
  doc, 
  setDoc,
  Timestamp 
} from 'firebase/firestore';
import { db } from './firebase';

// Types
export interface Department {
  id?: string;
  name: string;
  availableTeachers: number;
  facilityCapacity: number;
}

export interface EnrollmentProjection {
  id?: string;
  semester: string;
  totalProjectedStudents: number;
  timestamp: Timestamp;
}

export interface Scenario {
  id?: string;
  scenarioName: string;
  timestamp: Timestamp;
  inputStudents: number;
  departments: {
    name: string;
    allocatedStudents: number;
    costPerCreditHour: number;
    facilityUtilization: number;
  }[];
}

// Department operations
export const addDepartment = async (department: Omit<Department, 'id'>) => {
  try {
    const docRef = await addDoc(collection(db, 'departments'), department);
    return docRef.id;
  } catch (error) {
    console.error('Error adding department: ', error);
    throw error;
  }
};

export const getDepartments = async (): Promise<Department[]> => {
  try {
    const querySnapshot = await getDocs(collection(db, 'departments'));
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as Department));
  } catch (error) {
    console.error('Error getting departments: ', error);
    throw error;
  }
};

// Enrollment projection operations
export const addEnrollmentProjection = async (projection: Omit<EnrollmentProjection, 'id' | 'timestamp'>) => {
  try {
    const docRef = await addDoc(collection(db, 'enrollmentProjections'), {
      ...projection,
      timestamp: Timestamp.now()
    });
    return docRef.id;
  } catch (error) {
    console.error('Error adding enrollment projection: ', error);
    throw error;
  }
};

export const getEnrollmentProjections = async (): Promise<EnrollmentProjection[]> => {
  try {
    const querySnapshot = await getDocs(collection(db, 'enrollmentProjections'));
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as EnrollmentProjection));
  } catch (error) {
    console.error('Error getting enrollment projections: ', error);
    throw error;
  }
};

// Scenario operations
export const addScenario = async (scenario: Omit<Scenario, 'id' | 'timestamp'>) => {
  try {
    const docRef = await addDoc(collection(db, 'scenarios'), {
      ...scenario,
      timestamp: Timestamp.now()
    });
    return docRef.id;
  } catch (error) {
    console.error('Error adding scenario: ', error);
    throw error;
  }
};

export const getScenarios = async (): Promise<Scenario[]> => {
  try {
    const querySnapshot = await getDocs(collection(db, 'scenarios'));
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as Scenario));
  } catch (error) {
    console.error('Error getting scenarios: ', error);
    throw error;
  }
};

// Initialize default departments
export const initializeDefaultDepartments = async () => {
  try {
    const departments = [
      { name: 'Math', availableTeachers: 2, facilityCapacity: 100 },
      { name: 'English', availableTeachers: 2, facilityCapacity: 120 }
    ];

    for (const dept of departments) {
      await addDepartment(dept);
    }
  } catch (error) {
    console.error('Error initializing departments: ', error);
    throw error;
  }
};
