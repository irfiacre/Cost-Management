import React, { useState } from "react";
import BaseCard from "../cards/BaseCard";
import isAuth from "../isAuth";
import BaseInput from "../inputs/BaseInput";
import BaseButton from "../BaseButton";

export interface EnrollmentType {
  englishEnrollment: number|null;
  englishTeachers: number|null;
  englishFacility: number|null;

  mathEnrollment: number|null;
  mathTeachers: number|null;
  mathFacility: number|null;
}

const ConfirmModel = ({
  title,
  handleClose,
}: {
  title: string;
  handleClose: (data: EnrollmentType) => void;
}) => {
  const [state, setState] = useState<EnrollmentType>({
    englishEnrollment: null,
    englishTeachers: null,
    englishFacility: null,
    mathEnrollment: null,
    mathTeachers: null,
    mathFacility: null
  });

  const handleInputChange = (e: any) => {
    e.preventDefault();

    setState((prevState: any) => ({
      ...prevState,
      [e.target.id]: parseInt(e.target.value),
    }));
  };

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-50 transition-opacity flex justify-center items-center z-50">
      <div className="h-4/5 w-4/5">
        <BaseCard className="p-5 space-y-5 h-full w-full">
          <div>
            <h1 className="text-3xl"> English Department</h1>
            <BaseInput
              label="Number of students enrolled"
              value={`${state.englishEnrollment}`}
              placeholder="Number of students"
              id="englishEnrollment"
              onInputChange={handleInputChange}
              required
              inputType="number"
            />
            <BaseInput
              label="Available Teachers"
              value={`${state.englishTeachers}`}
              placeholder="Enter available teachers"
              id="englishTeachers"
              onInputChange={handleInputChange}
              inputType="number"
              required
            />
            <BaseInput
              label="Facility Capacity"
              value={`${state.englishFacility}`}
              placeholder="Enter facility student capacity"
              id="englishFacility"
              onInputChange={handleInputChange}
              inputType="number"
              required
            />
          </div>
          <div>
            <h1 className="text-3xl">Math Department</h1>
            <BaseInput
              label="Number of students enrolled"
              value={`${state.mathEnrollment}`}
              placeholder="Number of students"
              id="mathEnrollment"
              onInputChange={handleInputChange}
              required
              inputType="number"
            />
            <BaseInput
              label="Available Teachers"
              value={`${state.mathTeachers}`}
              placeholder="Amount"
              id="mathTeachers"
              onInputChange={handleInputChange}
              required
              inputType="number"
            />
            <BaseInput
              label="Facility Capacity"
              value={`${state.mathFacility}`}
              placeholder="Amount"
              id="mathFacility"
              onInputChange={handleInputChange}
              required
              inputType="number"
            />
          </div>
          <div>
            <BaseButton
              text="Make Budget"
              handleSubmit={() => handleClose(state)}
            />
          </div>
        </BaseCard>
      </div>
    </div>
  );
};

export default isAuth(ConfirmModel);
