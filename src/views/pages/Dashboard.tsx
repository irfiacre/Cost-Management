"use client";
import AnalyticsCard from "@/src/components/cards/AnalyticsCard";
import React, { useEffect, useState } from "react";
import { getEvents, getUserAnalytics } from "@/services/backend";
import { toast } from "react-toastify";
import { formatPrice } from "@/util/helpers";
import Head from "next/head";
import BaseInput from "@/src/components/inputs/BaseInput";
import BaseButton from "@/src/components/BaseButton";
import ListModel from "@/src/components/models/BudgetModel";
import MetricsDisplay from "@/src/components/tables/MetricsDisplay";
import {
  addEnrollmentProjection,
  addScenario,
  getScenarios,
  Scenario,
} from "@/src/lib/firebaseUtils";
import { demoScenarios } from "@/src/lib/demoData";
import {
  calculateResourceAllocation,
  generateScenarioName,
} from "@/src/lib/calculations";

interface EnrollmentType {
  english: number;
  englishEnrollment: number;
  math: number;
  mathEnrollment: number;
}

const DashboardPage = () => {
  const [analytics, setAnalytics] = useState<Array<any>>([]);
  const [open, setOpen] = useState<boolean>(false);
  const [enrollmentDetails, setEnrollmentDetails] =
    useState<EnrollmentType | null>(null);

  const [scenarios, setScenarios] = useState<Scenario[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isInitializing, setIsInitializing] = useState(true);
  const [isDemoMode, setIsDemoMode] = useState(true);

  useEffect(() => {
    const initializeApp = async () => {
      try {
        setIsInitializing(true);

        const hasFirebaseConfig =
          process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID &&
          process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID !== "your_project_id";

        setAnalytics([
          {
            title: "Current Enrollment",
            count: 0,
          },
          {
            title: "Departments",
            count: "2",
          },
          {
            title: "Teachers",
            count: "4",
          },
        ]);

        if (!hasFirebaseConfig) {
          setIsDemoMode(true);
          setScenarios(demoScenarios);
        } else {
          const existingScenarios = await getScenarios();
          setScenarios(existingScenarios);
        }
      } catch (error) {
        console.error("Error initializing app:", error);
        setIsDemoMode(true);
        setScenarios(demoScenarios);
      } finally {
        setIsInitializing(false);
      }
    };

    initializeApp();
  }, []);

  const handleCalculate = async (data: EnrollmentType) => {
    try {
      setIsLoading(true);

      if (isDemoMode) {
        const allocationResults = calculateResourceAllocation({
          englishEnrollment: data.englishEnrollment,
          mathEnrollment: data.mathEnrollment,
        });

        const scenarioName = generateScenarioName();
        const newScenario: Scenario = {
          id: Date.now().toString(),
          scenarioName,
          timestamp: new Date() as any,
          inputStudents: data.englishEnrollment + data.mathEnrollment,
          departments: allocationResults,
        };

        setScenarios((prev) => [newScenario, ...prev]);
      } else {
        // // Firebase mode
        // await addEnrollmentProjection({
        //   semester: new Date().toLocaleDateString("en-US", {
        //     year: "numeric",
        //     month: "long",
        //   }),
        //    data.englishEnrollment + data.mathEnrollment,
        // });
        // const allocationResults = calculateResourceAllocation({
        //    data.englishEnrollment + data.mathEnrollment,
        // });
        // const scenarioName = generateScenarioName();
        // const scenarioData = {
        //   scenarioName,
        //   inputStudents:  data.englishEnrollment + data.mathEnrollment,
        //   departments: allocationResults,
        // };
        // await addScenario(scenarioData);
        // const updatedScenarios = await getScenarios();
        // setScenarios(updatedScenarios);
      }
    } catch (error) {
      console.error("Error calculating allocation:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCloseModel = (data: EnrollmentType | null) => {
    if (data) {
      setEnrollmentDetails(data);
      handleCalculate(data);
    }
    setOpen(false);
  };

  return (
    <div className="flex flex-col gap-5 space-y-2.5">
      <Head>
        <title>Dashboard</title>
      </Head>
      {open && <ListModel title="My Booking" handleClose={handleCloseModel} />}
      <div className="flex flex-row flex-wrap justify-start max-md:justify-start items-center gap-5 py-1.5">
        {analytics.map((item) => (
          <div className="w-1/4 py-1.5 max-sm:w-32" key={item.title}>
            <AnalyticsCard title={item.title} count={item.count} />
          </div>
        ))}
      </div>
      <div>
        <h1 className="text-primary text-2xl capitalize pb-4">
          Budget Management
        </h1>
        <div className="w-2/6">
          {!enrollmentDetails && (
            <BaseButton
              text="Add Enrollment"
              handleSubmit={() => {
                setOpen(true);
              }}
            />
          )}
        </div>
        <div>
          <MetricsDisplay scenarios={scenarios} isLoading={isLoading} />
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
