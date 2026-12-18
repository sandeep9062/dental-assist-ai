import React from "react";
import HistoryList from "./_components/HistoryList";

import DoctorAgentList from "./_components/DoctorAgentList";
import AddNewSession from "./_components/AddNewSession";

const Dashboard = () => {
  return (
    <div className="mx-auto px-6 py-10 space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-[#F07832]">
          PearlDesk Medical Dashboard
        </h1>
        {/* <Button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-md shadow-md transition">
          + Consult with Doctor
        </Button> */}

        <AddNewSession />
      </div>
      <div className="p-6">
        <h2 className="text-l font-semibold text-[#F07832] mb-2 ">
          PearlDesk Consultation History
        </h2>
        <HistoryList />
      </div>
      <div>
        <DoctorAgentList />
      </div>{" "}
    </div>
  );
};

export default Dashboard;
