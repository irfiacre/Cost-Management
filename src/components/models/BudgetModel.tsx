import React, { useState } from "react";
import BaseCard from "../cards/BaseCard";
import isAuth from "../isAuth";
import BaseInput from "../inputs/BaseInput";
import BaseButton from "../BaseButton";

interface EnrollmentType {
  english: number;
  englishEnrollment: number;
  math: number;
  mathEnrollment: number;
}

const ConfirmModel = ({
  title,
  handleClose,
}: {
  title: string;
  handleClose: (data: EnrollmentType) => void;
}) => {
  const [state, setState] = useState<EnrollmentType>({
    english: 0,
    englishEnrollment: 0,
    math: 0,
    mathEnrollment: 0,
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
            <BaseInput
              label="English School Fees"
              value={`${state.english}`}
              placeholder="Amount"
              id="english"
              onInputChange={handleInputChange}
              required
              inputType="number"
            />
            <BaseInput
              label="Number of students enrolled"
              value={`${state.englishEnrollment}`}
              placeholder="Number of students"
              id="englishEnrollment"
              onInputChange={handleInputChange}
              required
              inputType="number"
            />
          </div>
          <div>
            <BaseInput
              label="Math School Fees"
              value={`${state.math}`}
              placeholder="Amount"
              id="math"
              onInputChange={handleInputChange}
              required
              inputType="number"
            />
            <BaseInput
              label="Number of students enrolled"
              value={`${state.mathEnrollment}`}
              placeholder="Number of students"
              id="mathEnrollment"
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
