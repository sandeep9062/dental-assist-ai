import React from "react";
import PageHeader from "../../../_components/PageHeader";
import UserForm from "../../../_components/UserForm";

export const metadata = { title: "Edit user" };

const EditUserPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;

  return (
    <>
      <PageHeader title="Edit user" description="Update profile and account details." />
      <UserForm userId={id} />
    </>
  );
};

export default EditUserPage;
