import Panel from "../Components/SidePanel.jsx";
import SearchBar from "../Components/Inputs/SearchBar.jsx";
import EnrolledTable from "../Components/Table.jsx";
import StudentData from "../TableData/StudentData.json";
import { MoreHorizontal } from "lucide-react";
import AddButton from "../Components/Buttons/GreenButton.jsx";

import { createColumnHelper } from "@tanstack/react-table";
import React from "react";

const columnHelper = createColumnHelper();
const Studentcolumns = [
  columnHelper.accessor("studentfirstname", {
    header: "First Name ",
  }),
  columnHelper.accessor("studentlastname", {
    header: "Last Name ",
  }),

  columnHelper.accessor("gender", {
    header: "Gender ",
  }),
  columnHelper.accessor("age", {
    header: "Age ",
  }),
  columnHelper.accessor("gradelevel", {
    header: "Grade Level ",
  }),

  columnHelper.display({
    header: "Action ",
    cell: (props) => {
      const userId = props.row.original.id;

      return (
        <div className="flex items-center justify-start gap-3">
          <button
            onClick={() => Accept(userId)}
            className="flex h-8 w-8 items-center justify-center gap-x-1 rounded-sm text-sm text-swamp-green duration-150 hover:cursor-pointer focus:bg-swamp-green focus:text-white active:scale-90"
          >
            <MoreHorizontal />
          </button>
        </div>
      );
    },
  }),
];

function Students() {
  const [data] = React.useState(() => [...StudentData]);

  return (
    <div className="flex h-screen w-full bg-egg font-[Poppins]">
      <Panel />
      <div className="mx-5 flex h-full w-full flex-col gap-y-5 p-5">
        <div className="flex h-15 w-375 items-center justify-between rounded-lg bg-neutral-100 pr-2 pl-5 inset-shadow-small">
          <span className="text-sm">Students</span>
          <span className="flex w-75 gap-x-2">
            <SearchBar
              InputType={"search"}
              InputId={"searchbar"}
              InputPlaceholder={"Search Student"}
            />

            <span className="h-10 w-20">
              <AddButton label={"Add"} />
            </span>
          </span>
        </div>

        <div className="h-195 w-375 rounded-xl bg-neutral-100">
          <EnrolledTable columns={Studentcolumns} data={data} />
        </div>
      </div>
    </div>
  );
}

export default Students;
