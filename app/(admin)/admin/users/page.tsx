import type { Metadata } from "next";
import PageHeader from "../_components/PageHeader";
import UsersTable from "../_components/UsersTable";

export const metadata: Metadata = { title: "Users" };

const UsersPage = () => {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Users"
        description="Manage accounts, roles, plans and access."
      />
      <UsersTable />
    </div>
  );
};

export default UsersPage;
