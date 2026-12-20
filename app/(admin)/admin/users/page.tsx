import React from "react";
import PageHeader from "../_components/PageHeader";
import UsersTable from "../_components/UsersTable";

export const metadata = { title: "Users" };

const UsersPage = () => {
  return (
    <>
      <PageHeader
        title="Users"
        description="Everyone who has signed up, with full profile and account details."
      />
      <UsersTable />
    </>
  );
};

export default UsersPage;
