"use client";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import UserViewComponent from "./UserViewComponent";
import isAuth from "@/src/components/isAuth";

const TopNav = ({ user }: { user: any}) => {
  const router = useRouter()
  const params: any = useParams();
  const [isActive, handleDropdown] = useState(false);
  const [currentTitle, setCurrentTitle] = useState("Overview");

  const handleLogout = async () => {
    localStorage.removeItem("userDetails");
    router.push("/");
  };

  useEffect(() => {
    setCurrentTitle(user.role === "admin"? "school budgeting":"department overview");
  }, [params]);

  return (
    <div className="flex flex-row justify-between">
      <h1 className="text-primary text-2xl capitalize">{currentTitle}</h1>
      <div className="mr-6 flex flex-row gap-3 items-center text-notificationIconColor">
        <div className="">
          {`${user?.firstName} ${user?.lastName}`}
        </div>
        <div>|</div>
        <UserViewComponent
          user={user}
          isActive={isActive}
          handleDropdown={handleDropdown}
          handleLogout={handleLogout}
        />
      </div>
    </div>
  );
};

export default isAuth(TopNav);
