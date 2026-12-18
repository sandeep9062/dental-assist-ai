"use client";

import * as React from "react";

function Input({
  type = "text",
  minLength,
  ...props
}: React.ComponentProps<"input"> & {
  minLength?: number;
  label?: string;
}) {
  return <input type={type} minLength={minLength} {...props} />;
}

export { Input };