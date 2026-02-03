import React from "react";
import { useWixSession } from "./session";
import { SignInView } from "../screens/members/MemberAreaScreen/SignInView";
// import {RegisterView} from "../screens/members/MemberAreaScreen/RegisterView";

export function AuthGuard({ children }) {
  const { session } = useWixSession();
  // Adjust this check to your session structure
  if (!session?.refreshToken?.role || session.refreshToken.role !== "member") {
    return <SignInView />;
  }
  return children;
}