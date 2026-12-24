"use client";

import React, { useState } from "react";
import { CustomerEnquiry } from "@/types/database";
import { updateEnquiryStatusAction } from "@/app/admin/actions";

export default function AdminEnquiriesClient({
  initialEnquiries,
  isPreview = false,
}: {
  initialEnquiries: CustomerEnquiry[];
  isPreview?: boolean;
}) {
  const [enquiries, setEnquiries] = useState(initialEnquiries);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleStatusChange = async (
    id: string,
    status: CustomerEnquiry["status"]
  ) => {
    setSavingId(id);
    setError(null);
    try {
      await updateEnquiryStatusAction(id, status);
      setEnquiries((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status } : item))
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update status.");
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div className="space-y-4">
      {error && (
        <div className="p-3 rounded-2xl bg-red-50 border border-red-300 text-red-700 text-xs">
          {error}
        </div>
      )}
      <div className="bg-white border border-[#C8E2F0] rounded-[20px] divide-y divide-[#C8E2F0] shadow-xs">
        {enquiries.length === 0 ? (
          <p className="p-8 text-sm text-[#526A7D] text-center">
            No customer enquiries found.
          </p>
        ) : (
          enquiries.map((enq) => (
            <div
              key={enq.id}
              className="p-4 flex flex-wrap items-center justify-between gap-4 text-sm"
            >
              <div>
                <p className="font-semibold text-[#073B70]">{enq.medicine_query}</p>
                <p className="text-xs text-[#526A7D]">
                  {enq.customer_name} • {enq.phone}
                </p>
              </div>
              <select
                disabled={isPreview || savingId === enq.id}
                value={enq.status}
                onChange={(e) =>
                  handleStatusChange(
                    enq.id,
                    e.target.value as CustomerEnquiry["status"]
                  )
                }
                className="rounded-full border border-[#C8E2F0] bg-[#EDF8FD] px-3 py-1 text-xs font-mono text-[#073B70]"
              >
                <option value="Pending">Pending</option>
                <option value="Contacted">Contacted</option>
                <option value="Resolved">Resolved</option>
              </select>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
