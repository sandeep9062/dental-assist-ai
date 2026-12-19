import React from "react";
import PageHeader from "../_components/PageHeader";
import AppointmentsTable from "../_components/AppointmentsTable";

export const metadata = { title: "Appointments" };

const AppointmentsPage = () => {
  return (
    <>
      <PageHeader
        title="Appointments"
        description="Every booking made through the AI assistant, with urgency and status."
      />
      <AppointmentsTable />
    </>
  );
};

export default AppointmentsPage;
