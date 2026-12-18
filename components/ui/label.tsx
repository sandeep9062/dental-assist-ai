"use client";

import * as React from "react";

function Label({
  children,
  htmlFor,
  ...props
}: React.ComponentProps<"label"> & {
  htmlFor?: string;
}) {
  return <label htmlFor={htmlFor} {...props}>{children}</label>;
}

export { Label };