"use client";
import React from "react";
import Cookies from "js-cookie";
import { redirect } from "next/navigation";

export default function isAuth(Component: any) {
  return function IsAuth(props: any) {
    const user = {}
    // let user: any = Cookies.get("userCookie");
    // console.log("============", Cookies.get());

    // if (!user) {
    //   return redirect("/");
    // }
    
    // user = JSON.parse(user);
    return <Component user={user} {...props} />;
  };
}
