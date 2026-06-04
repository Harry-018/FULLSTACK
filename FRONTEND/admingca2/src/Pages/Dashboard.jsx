import Panel from "../Components/SidePanel.jsx";
import DCard from "../Components/DashboardCard.jsx";
import GenderChart from "../Components/Graphs/DoughnutChart.jsx";
import TuitionChart from "../Components/Graphs/PieChart.jsx";
import ApplicantChart from "../Components/Graphs/PieChart.jsx";
import ClassChart from "../Components/Graphs/BarGraph.jsx";
import LineChart from "../Components/Graphs/LineChart.jsx";
import LogsTable from "../Components/Table.jsx";

import { GraduationCap, FileUser, User2, Activity } from "lucide-react";
import UserData from "../TableData/TeacherData.json";
import StudentData from "../TableData/StudentData.json";

import { createColumnHelper } from "@tanstack/react-table";
import React from "react";

const columnHelper = createColumnHelper();

const columns = [
  columnHelper.accessor("userid", {
    header: "User Id",
  }),

  columnHelper.accessor((row) => `${row.name.first} ${row.name.last}`, {
    id: "teacherFullName",
    header: "Fullname",
  }),

  columnHelper.accessor("info.logged", {
    header: "Logs",
    cell: (info) => {
      const date = new Date(info.getValue());
      return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    },
  }),
];

function Dashboard() {
  const [data] = React.useState(() => [...UserData]);

  //gender function
  const genderCounts = StudentData.reduce((sum, student) => {
    const gender = student.gender || "Unknown";
    sum[gender] = (sum[gender] || 0) + 1;
    return sum;
  }, {});

  //tuition function
  const tuitionCounts = StudentData.reduce((sum, student) => {
    const tuition = student.tuition || "Unknown";
    sum[tuition] = (sum[tuition] || 0) + 1;
    return sum;
  }, {});

  //applicant function
  const applicantCounts = StudentData.reduce((sum, student) => {
    const applicant = student.applicationstatus || "Unknown";
    sum[applicant] = (sum[applicant] || 0) + 1;
    return sum;
  }, {});

  //grade level function
  const gradeLevelCounts = StudentData.reduce((sum, student) => {
    const gradeLevel = student.gradelevel || "Unknown";
    sum[gradeLevel] = (sum[gradeLevel] || 0) + 1;
    return sum;
  }, {});

  //class section function
  const classSectionCounts = StudentData.reduce((sum, student) => {
    const classSection = student.classsection || "Unknown";
    sum[classSection] = (sum[classSection] || 0) + 1;
    return sum;
  }, {});

  //student per year function
  const stdPerYearCounts = StudentData.reduce((sum, student) => {
    const stdPerYear = student.enrolledyear || "Unknown";
    sum[stdPerYear] = (sum[stdPerYear] || 0) + 1;
    return sum;
  }, {});

  //gender
  const genderTitle = "Student per Gender";
  const genderLabel = Object.keys(genderCounts); // ['Male', 'Female']
  const genderDataValues = Object.values(genderCounts); // [5, 5]

  //tuition
  const tuitionTitle = "Tuition Status";
  const tuitionLabel = Object.keys(tuitionCounts); // ['Pending', 'Rejected', 'Accepted']
  const tuitionDataValues = Object.values(tuitionCounts); // [5, 5]

  //applicant
  const applicantTitle = "Applicants Summary";
  const applicantLabel = Object.keys(applicantCounts); // ['Pending', 'Rejected', 'Accepted']
  const applicantDataValues = Object.values(applicantCounts); // [5, 5]

  //gradelevel
  const gradelevelTitle = "Students per Grade Level";
  const gradelevelLabel = Object.keys(gradeLevelCounts); // ['Male', 'Female']
  const gradelevelDataValues = Object.values(gradeLevelCounts); // [5, 5]

  //class section level
  const classSectionTitle = "Students per Section";
  const classSectionLabel = Object.keys(classSectionCounts); // ['Male', 'Female']
  const classSectionDataValues = Object.values(classSectionCounts); // [5, 5]

  //students per year
  const stdPerYearTitle = "Students per Year";
  const stdPerYearLabel = Object.keys(stdPerYearCounts); // ['Male', 'Female']
  const stdPerYearDataValues = Object.values(stdPerYearCounts); // [5, 5]

  //colors
  const colors = ["#606f49", "#97a97c", "#c2d5aa"];

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "right",
        maxWidth: 250,
        labels: {
          boxWidth: 12,
        },
      },
    },
  };
  const optionsBar = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
        maxHeight: 250,
        labels: {
          boxWidth: 12,
        },
      },
    },
  };

  return (
    <div className="flex h-screen w-full gap-x-5 bg-egg">
      <Panel />
      <div className="flex h-screen w-full gap-x-10 p-5">
        {/*cards*/}
        <div className="flex w-150 flex-col gap-y-10">
          <div className="flex w-full gap-5">
            <div className="flex flex-col gap-5">
              <DCard
                label={"Total Students"}
                Icon={<GraduationCap className="h-10 w-10" />}
                value={120}
              />
              <DCard
                label={"Total Applicants"}
                Icon={<FileUser className="h-10 w-10" />}
                value={244}
              />
            </div>

            <div className="flex flex-col gap-5">
              <DCard
                label={"Total Staff"}
                Icon={<User2 className="h-10 w-10" />}
                value={25}
              />
              <DCard
                label={"Activites"}
                Icon={<Activity className="h-10 w-10" />}
                value={5}
              />
            </div>
          </div>
          {/*TABLE */}
          <div className="h-130">
            <LogsTable columns={columns} data={data} />
          </div>
        </div>

        {/*graphs*/}
        <div className="flex h-180 w-full flex-col gap-y-5">
          {/*Linechart*/}
          <div className="flex h-100 w-220 gap-5">
            <LineChart
              title={stdPerYearTitle}
              chartLabel={stdPerYearLabel}
              options={optionsBar}
              dataValue={stdPerYearDataValues}
              colors={colors}
            />
          </div>

          {/*circle graph*/}
          <div className="flex w-full gap-5">
            <GenderChart
              title={genderTitle}
              chartLabel={genderLabel}
              options={options}
              dataValue={tuitionDataValues}
              colors={colors}
            />
            <TuitionChart
              title={tuitionTitle}
              chartLabel={tuitionLabel}
              options={options}
              dataValue={genderDataValues}
              colors={colors}
            />
            <ApplicantChart
              title={applicantTitle}
              chartLabel={applicantLabel}
              options={options}
              dataValue={applicantDataValues}
              colors={colors}
            />
          </div>

          {/*bar graph*/}
          <div className="flex w-full gap-x-5">
            <ClassChart
              title={gradelevelTitle}
              chartLabel={gradelevelLabel}
              options={optionsBar}
              dataValue={gradelevelDataValues}
              colors={colors}
            />
            <ClassChart
              title={classSectionTitle}
              chartLabel={classSectionLabel}
              options={optionsBar}
              dataValue={classSectionDataValues}
              colors={colors}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
