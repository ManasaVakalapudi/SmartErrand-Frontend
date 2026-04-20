import React from "react";

interface ErrandStatusBadgeProps {
  status: string;
}

const ErrandStatusBadge = ({ status }: ErrandStatusBadgeProps) => {
  const statusClasses: { [key: string]: string } = {
    pending: "text-yellow-500 bg-yellow-100",
    accepted: "text-blue-500 bg-blue-100",
    in_progress: "text-purple-500 bg-purple-100",
    completed: "text-green-500 bg-green-100",
    cancelled: "text-red-500 bg-red-100",
  };
  const currentStatusClasses =
    statusClasses[status] ?? "text-gray-500 bg-gray-100";

  return (
    <div>
      {" "}
      <p className={`px-2 py-1 ${currentStatusClasses}`}>{status}</p>
    </div>
  );
};

export default ErrandStatusBadge;
