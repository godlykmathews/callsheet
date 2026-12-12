import { useLayoutEffect, useMemo } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, FileQuestion } from "lucide-react";

import CallSheetPreview from "../components/callsheet/CallSheetPreview";
import { getCallSheetById } from "../utils/storage";

export default function CallSheetViewPage() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const sheet = useMemo(() => {
    try {
      return id ? getCallSheetById(id) : undefined;
    } catch {
      return undefined;
    }
  }, [id]);

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const handleBack = () => {
    if (location.state?.fromDashboard) {
      navigate(-1);
    } else {
      navigate("/", { replace: true });
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-3">
      <button
        type="button"
        onClick={handleBack}
        className="flex min-h-11 items-center gap-2 text-sm font-semibold text-[#904F7D] hover:text-[#783F69]"
      >
        <ArrowLeft size={18} />
        All call sheets
      </button>

      {sheet ? (
        <CallSheetPreview
          data={sheet}
          detail
          onEdit={() =>
            navigate(`/callsheets/${sheet.id}/edit`, {
              state: { fromDetail: true },
            })
          }
        />
      ) : (
        <div role="alert" className="flex flex-col items-center gap-4 rounded-2xl border border-gray-200 bg-white px-5 py-16 text-center">
          <FileQuestion size={40} strokeWidth={1.5} className="text-[#904F7D]" />
          <h1 className="text-2xl font-bold">Call sheet unavailable</h1>
          <p className="text-sm text-slate-500">
            This call sheet could not be found or loaded on this device.
          </p>
        </div>
      )}
    </div>
  );
}
