import React from "react";

export interface ChildrenType {
  children: React.ReactNode;
}

export interface ClassNameType {
  className?: string;
}

export interface Params {
  params: Promise<{ locale: string }>;
}

export type DynamicIconType =
  | "DirectInbox"
  | "Flash"
  | "Truck"
  | "CloudConnection"
  | "Diagram";
