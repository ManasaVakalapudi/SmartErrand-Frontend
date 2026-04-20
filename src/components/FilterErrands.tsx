import React from "react";
interface FilterErrandsProps {
  statusFilter: string;
  setStatusFilter: (status: string) => void;
}
const FilterErrands = ({
  statusFilter,
  setStatusFilter,
}: FilterErrandsProps) => {
    
  return (
    <div>
      <select
        className="border-2 rounded-lg px-4 py-2"
        value={statusFilter}
        onChange={(e) => setStatusFilter(e.target.value)}
      >
        <option value="all">All Errands</option>
        <option value="pending">Pending</option>
        <option value="accepted">Accepted</option>
        <option value="in_progress">In Progress</option>
        <option value="completed">Completed</option>
        <option value="cancelled">Cancelled</option>
      </select>
    </div>
  );
};

export default FilterErrands;
