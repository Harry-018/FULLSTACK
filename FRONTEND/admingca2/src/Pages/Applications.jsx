import Panel from "../Components/SidePanel.jsx";
import StudentData from "../TableData/StudentData.json";
import CheckList from "../Components/Table.jsx";
import Applicants from "../Components/Table.jsx";
import Calendar from "../Components/TemplateCalendar.jsx";
import SearchBar from "../Components/Inputs/SearchBar.jsx";
import SendBtn from "../Components/Buttons/GreenButton.jsx";
import StudentInfoForm from "../Components/Forms/StudentInfo.jsx";
import RedButton from "../Components/Buttons/RedButton.jsx";
import FilterButton from "../Components/Buttons/FilterButton.jsx";
import View from "../Components/Modals/ViewModal.jsx";
import React from "react";

import { Check, X, MoreHorizontal } from "lucide-react";

import { createColumnHelper } from "@tanstack/react-table";
import { useState } from "react";

const columnHelper = createColumnHelper();

function Applications() {
  const [data] = React.useState(() => [...StudentData]);
  const CheckListcolumns = [
    columnHelper.accessor("subnumber", {
      header: "Submission Number ",
    }),
    columnHelper.accessor(
      (row) => `${row.guardianfirstname} ${row.guardianlastname}`,
      {
        id: "guardianFullName",
        header: "Guardian",
      },
    ),

    columnHelper.display({
      header: "Action ",
      cell: (props) => {
        const userId = props.row.original.id;

        return (
          <div className="flex items-center justify-start gap-3">
            <button
              onClick={() => Accept(userId)}
              className="flex h-5 w-5 items-center justify-center gap-x-1 rounded-sm text-sm text-lime-green outline outline-neutral-400 duration-150 hover:cursor-pointer focus:bg-lime-green focus:text-white active:scale-90"
            >
              <Check className="h-3" />
            </button>
            <button
              onClick={() => Reject(userId)}
              className="flex h-5 w-5 items-center justify-center gap-x-1 rounded-sm text-sm text-reject outline outline-neutral-400 duration-150 hover:cursor-pointer focus:bg-reject focus:text-white focus:outline-0 active:scale-90"
            >
              <X className="h-3" />
            </button>
          </div>
        );
      },
    }),
  ];

  const Applicantscolumns = [
    columnHelper.accessor(
      (row) => `${row.guardianfirstname} ${row.guardianlastname}`,
      {
        id: "guardianFullName",
        header: "Guardian",
      },
    ),

    columnHelper.accessor("guardianemail", {
      header: "Email ",
    }),

    columnHelper.display({
      header: "Action ",
      cell: (props) => {
        const userId = props.row.original.id;

        return (
          <div className="flex items-center justify-start gap-3">
            <button className="cursor-pointer rounded-md text-xs text-neutral-800 transition-all duration-100 hover:text-neutral-400 active:scale-90">
              View
            </button>
          </div>
        );
      },
    }),

    columnHelper.display({
      header: "Select ",
      cell: (props) => {
        return (
          <div className="flex items-center">
            <input
              id="checkbox"
              type="checkbox"
              value=""
              className="h-5 w-5 cursor-pointer appearance-none rounded-sm bg-neutral-50 ring-0 checked:bg-swamp-green"
            />
          </div>
        );
      },
    }),
  ];

  return (
    <div className="flex h-screen w-full bg-egg font-[Poppins]">
      <Panel />
      <div className="flex h-full w-full gap-x-10 p-5">
        <div className="mx-5 flex w-180 flex-col gap-y-5">
          <div className="flex min-h-15 w-full items-center justify-between rounded-lg bg-neutral-100 pr-2 pl-5 inset-shadow-small">
            <span className="flex min-h-15 items-center text-sm">
              Applicants
            </span>
            <span className="flex w-50 items-center gap-x-2">
              <SearchBar
                InputType={"search"}
                InputId={"searchbar"}
                InputPlaceholder={"Search Email"}
              />
            </span>
          </div>

          <div className="flex h-195 w-full flex-col gap-x-5 gap-y-5">
            <div className="flex min-w-15 items-center justify-between">
              <span className="flex items-center gap-x-3">
                <span className="text-xs">Filter by: </span>
                <FilterButton label={"All"} />
                <FilterButton label={"Accepted"} />
                <FilterButton label={"Rejected"} />
              </span>

              <span className="h-10 w-35">
                <SendBtn label={"Send Confirmation"} />
              </span>
            </div>
            <span className="h-180 min-w-150">
              <Applicants columns={Applicantscolumns} data={data} />
            </span>
          </div>
        </div>
        <div className="flex w-180 flex-col gap-y-5">
          <span className="flex min-h-15 items-center rounded-lg bg-neutral-100 pl-5 text-sm inset-shadow-small">
            Submissions Checklists
          </span>

          <div className="flex w-full gap-x-5">
            <div className="custom-tailwind-calendar">
              <Calendar />
            </div>
            <div className="flex w-full justify-between gap-x-5">
              <div className="flex w-full flex-col gap-y-3">
                <span className="flex h-15 w-full items-center rounded-lg bg-neutral-100 px-5 text-xs inset-shadow-small">
                  Required Documents for New Students
                </span>
                <div className="flex h-auto w-full flex-col justify-between gap-y-3 rounded-md bg-neutral-100 p-5 text-xs text-neutral-800/60 inset-shadow-small">
                  <span className="border-b border-neutral-800/20 pb-2">
                    Birth Certificate
                  </span>
                  <span className="border-b border-neutral-800/20 pb-2">
                    Completed Form
                  </span>
                  <span className="border-b border-neutral-800/20 pb-2">
                    Tuition Fee
                  </span>
                </div>
              </div>
              <div className="flex w-full flex-col gap-y-3">
                <span className="flex h-15 w-full items-center rounded-lg bg-neutral-100 px-5 text-xs inset-shadow-small">
                  Required Documents for Transferees
                </span>
                <div className="flex h-auto w-full flex-col justify-between gap-y-3 rounded-md bg-neutral-100 p-5 text-xs text-neutral-800/60 inset-shadow-small">
                  <span className="border-b border-neutral-800/20 pb-2">
                    Birth Certificate
                  </span>
                  <span className="border-b border-neutral-800/20 pb-2">
                    Completed Form
                  </span>
                  <span className="border-b border-neutral-800/20 pb-2">
                    Tuition Fee
                  </span>
                  <span className="border-b border-neutral-800/20 pb-2">
                    Grades from previous school
                  </span>
                  <span className="border-b border-neutral-800/20 pb-2">
                    Good Moral
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="max-h-195 min-h-90 w-full">
            <CheckList columns={CheckListcolumns} data={data} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Applications;
