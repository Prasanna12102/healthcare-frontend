import { useEffect, useState } from "react";
import {
  DollarSign,
  Download,
  Eye,
  TrendingUp,
  CreditCard,
  CheckCircle,
  Clock,
} from "lucide-react";
import { cn } from "@/lib/utils";
import API from "@/services/api";

const statusStyles = {
  Paid: { style: "bg-success/10 text-success", icon: CheckCircle },
  Pending: { style: "bg-warning/10 text-warning", icon: Clock },
  Overdue: { style: "bg-destructive/10 text-destructive", icon: Clock },
};

const Billing = () => {
  const [invoices, setInvoices] = useState<any[]>([]);
  const [selectedInvoice, setSelectedInvoice] = useState<any>(null);

  useEffect(() => {
    fetchBills();
  }, []);

  const fetchBills = async () => {
    try {
      const res = await API.get("/billing");
      setInvoices(res.data);
    } catch (error) {
      console.error("Error fetching bills:", error);
    }
  };

  const totalRevenue = invoices.reduce(
    (sum, inv) => sum + Number(inv.amount),
    0
  );

  const paidAmount = invoices
    .filter((inv) => inv.status === "Paid")
    .reduce((sum, inv) => sum + Number(inv.amount), 0);

  const pendingAmount = invoices
    .filter((inv) => inv.status !== "Paid")
    .reduce((sum, inv) => sum + Number(inv.amount), 0);

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="animate-fade-up">
        <h1 className="text-3xl font-bold font-heading text-foreground">
          Billing & Invoicing
        </h1>
        <p className="text-muted-foreground mt-1">
          Track payments, generate invoices, manage claims
        </p>
      </div>

      {/* STATS */}
      <div
        className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-fade-up"
        style={{ animationDelay: "100ms" }}
      >
        <div className="glass-card rounded-xl p-5">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-accent/10">
              <DollarSign className="w-5 h-5 text-accent" />
            </div>
            <div>
              <p className="text-2xl font-bold font-heading text-foreground">
                ${totalRevenue.toLocaleString()}
              </p>
              <p className="text-xs text-muted-foreground">Total Billed</p>
            </div>
          </div>
        </div>

        <div className="glass-card rounded-xl p-5">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-success/10">
              <TrendingUp className="w-5 h-5 text-success" />
            </div>
            <div>
              <p className="text-2xl font-bold font-heading text-foreground">
                ${paidAmount.toLocaleString()}
              </p>
              <p className="text-xs text-muted-foreground">Collected</p>
            </div>
          </div>
        </div>

        <div className="glass-card rounded-xl p-5">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-warning/10">
              <CreditCard className="w-5 h-5 text-warning" />
            </div>
            <div>
              <p className="text-2xl font-bold font-heading text-foreground">
                ${pendingAmount.toLocaleString()}
              </p>
              <p className="text-xs text-muted-foreground">Outstanding</p>
            </div>
          </div>
        </div>
      </div>

      {/* TABLE */}
      <div
        className="glass-card rounded-xl overflow-hidden animate-fade-up"
        style={{ animationDelay: "200ms" }}
      >
        <div className="px-5 py-4 border-b border-border">
          <h3 className="text-lg font-semibold font-heading text-foreground">
            Recent Invoices
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase px-5 py-3">
                  Invoice
                </th>
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase px-5 py-3">
                  Patient
                </th>
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase px-5 py-3">
                  Amount
                </th>
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase px-5 py-3">
                  Status
                </th>
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase px-5 py-3">
                  Date
                </th>
                <th className="px-5 py-3"></th>
              </tr>
            </thead>

            <tbody>
              {invoices.map((inv, i) => {
                const config =
                  statusStyles[inv.status] || statusStyles.Pending;

                return (
                  <tr
                    key={inv.id}
                    className="border-b border-border/50 hover:bg-muted/30 transition-colors animate-slide-right"
                    style={{ animationDelay: `${250 + i * 50}ms` }}
                  >
                    <td className="px-5 py-4">
                      <span className="text-xs font-mono font-semibold text-foreground">
                        {inv.id.slice(0, 8)}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-sm text-foreground">
                      {inv.patients?.name}
                    </td>

                    <td className="px-5 py-4 text-sm font-semibold text-foreground">
                      ${Number(inv.amount).toLocaleString()}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={cn(
                          "text-[10px] font-semibold px-2.5 py-1 rounded-full capitalize flex items-center gap-1 w-fit",
                          config.style
                        )}
                      >
                        <config.icon className="w-2.5 h-2.5" />
                        {inv.status}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-xs text-muted-foreground">
                      {new Date(inv.billing_date).toLocaleDateString()}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex gap-1.5">
                        {/* VIEW */}
                        <button
                          className="p-1.5 rounded-md hover:bg-muted transition-colors"
                          onClick={() => setSelectedInvoice(inv)}
                        >
                          <Eye className="w-3.5 h-3.5 text-muted-foreground" />
                        </button>

                        {/* DOWNLOAD */}
                        <button
                          className="p-1.5 rounded-md hover:bg-muted transition-colors"
                          onClick={() => {
                            const content = `
Invoice ID: ${inv.id}
Patient: ${inv.patients?.name}
Amount: $${inv.amount}
Status: ${inv.status}
Date: ${new Date(inv.billing_date).toLocaleDateString()}
                            `;

                            const blob = new Blob([content], {
                              type: "text/plain",
                            });
                            const url = window.URL.createObjectURL(blob);
                            const a = document.createElement("a");
                            a.href = url;
                            a.download = `invoice-${inv.id}.txt`;
                            a.click();
                            window.URL.revokeObjectURL(url);
                          }}
                        >
                          <Download className="w-3.5 h-3.5 text-muted-foreground" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* VIEW MODAL */}
      {selectedInvoice && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-xl w-96 space-y-3">
            <h2 className="text-lg font-semibold">Invoice Details</h2>

            <p><strong>Patient:</strong> {selectedInvoice.patients?.name}</p>
            <p><strong>Amount:</strong> ${Number(selectedInvoice.amount).toLocaleString()}</p>
            <p><strong>Status:</strong> {selectedInvoice.status}</p>
            <p><strong>Date:</strong> {new Date(selectedInvoice.billing_date).toLocaleDateString()}</p>

            <div className="flex justify-end pt-3">
              <button
                className="px-4 py-2 bg-accent text-white rounded"
                onClick={() => setSelectedInvoice(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Billing;