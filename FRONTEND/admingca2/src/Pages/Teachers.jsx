import Panel from "../Components/SidePanel.jsx";
import SearchBar from "../Components/Inputs/SearchBar.jsx";
import TeacherTable from "../Components/Table.jsx";
import TeacherData from "../TableData/TeacherData.json";
import { MoreHorizontal } from "lucide-react";
import CreateButton from "../Components/Buttons/GreenButton.jsx";

import { createColumnHelper } from "@tanstack/react-table";
import React from "react";

const columnHelper = createColumnHelper();

const Teachercolumns = [
  columnHelper.accessor("userid", {
    header: "Employee Id ",
  }),
  columnHelper.accessor("name.first", {
    header: "First Name ",
  }),
  columnHelper.accessor("name.last", {
    header: "Last Name ",
  }),

  columnHelper.accessor("info.gender", {
    header: "Gender ",
  }),
  columnHelper.accessor("info.role", {
    header: "Role ",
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

function Teachers() {
  const [data] = React.useState(() => [...TeacherData]);

  return (
    <div className="flex h-screen w-full bg-egg font-[Poppins]">
      <Panel />
      <div className="mx-5 flex h-full w-full flex-col gap-y-5 p-5">
        <div className="flex h-15 w-375 items-center justify-between rounded-lg bg-neutral-100 pr-2 pl-5 inset-shadow-small">
          <span className="text-sm">Teachers</span>
          <span className="flex w-75 gap-x-2">
            <SearchBar
              InputType={"search"}
              InputId={"searchbar"}
              InputPlaceholder={"Search Teacher"}
            />

            <span className="h-10 w-20">
              <CreateButton label={"Add"} />
            </span>
          </span>
        </div>
        <div className="h-195 w-375 rounded-xl bg-neutral-100">
          <TeacherTable columns={Teachercolumns} data={data} />
        </div>
      </div>
    </div>
  );
}
export default Teachers;
