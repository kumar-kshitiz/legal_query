import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  Button,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  Plus,
  Badge,
  Edit,
  Trash2,
} from "@/components/ui/index";

import AssistanceForm, { Assistance } from "./AssistanceForm";
import axios from "axios";
import { API_URL } from "@/config/api";

const ALL_CATEGORIES = ["Startup Compliance", 
                        "Legal Aid & Access", 
                        "Dispute Resolution", 
                        "Common Legal Issues", 
                        "Some Miscellaneous", 
                        "Legal Initiatives"];

export default function AssistanceManager() {
 const emptyAssistance: Assistance = {
  heading: "",
  subheading: "",
  description: "",
  category: "",
  buttonText: "", 
  path: "",       
};

  const [assistances, setAssistances] = useState<Assistance[]>([]);
  const [assistanceDialog, setAssistanceDialog] = useState<{
    open: boolean;
    assistance: Assistance;
  }>({
    open: false,
    assistance: emptyAssistance,
  });

  // --- Fetch all assistance data ---
  useEffect(() => {
    const fetchAssistances = async () => {
      try {
        const res = await axios.get(`${API_URL}/assistance`);
        if (res.data) setAssistances(res.data);
      } catch (err) {
        console.error("Failed to fetch assistances:", err);
      }
    };
    fetchAssistances();
  }, []);

  // --- Save or update assistance ---
  const handleSaveAssistance = async (assistance: Assistance) => {
    try {
      let res;
      if (assistance._id) {
        res = await axios.put(`${API_URL}/assistance/${assistance._id}`, assistance);
        setAssistances((prev) =>
          prev.map((a) => (a._id === assistance._id ? res.data : a))
        );
      } else {
        // Create new
        res = await axios.post(`${API_URL}/assistance`, assistance);
        setAssistances((prev) => [...prev, res.data]);
      }
    } catch (err) {
      console.error("Failed to save assistance:", err);
    } finally {
      setAssistanceDialog({ open: false, assistance: emptyAssistance });
    }
  };

  // --- Delete assistance ---
  const handleDeleteAssistance = async (_id?: string) => {
    if (!_id) return;
    try {
      await axios.delete(`${API_URL}/assistance/${_id}`);
      setAssistances((prev) => prev.filter((a) => a._id !== _id));
    } catch (err) {
      console.error("Failed to delete assistance:", err);
    }
  };

  // --- Get available categories ---
  const availableCategories = ALL_CATEGORIES.filter(
    (c) =>
      !assistances.some(
        (a) => a.category === c && a._id !== assistanceDialog.assistance._id
      )
  );

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Service Description Management</CardTitle>
          <CardDescription>Add and manage service descriptions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex justify-between">
              <Button
                onClick={() =>
                  setAssistanceDialog({ open: true, assistance: emptyAssistance })
                }
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Service
              </Button>
            </div>

            <div className="space-y-2">
              {assistances.map((a) => (
                <div
                  key={a._id}
                  className="flex items-center justify-between p-4 border rounded-lg"
                >
                  <div>
                    <h4 className="font-medium">{a.heading}</h4>
                    <div className="text-sm text-gray-600">{a.subheading}</div>
                    <div className="text-xs text-gray-500">{a.description}</div>
                    <Badge variant="outline" className="mt-1">
                      {a.category}
                    </Badge>
                  </div>
                  <div className="flex space-x-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        setAssistanceDialog({ open: true, assistance: a })
                      }
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleDeleteAssistance(a._id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* --- ASSISTANCE DIALOG --- */}
      <Dialog
        open={assistanceDialog.open}
        onOpenChange={(v) =>
          setAssistanceDialog({
            open: v,
            assistance: v ? assistanceDialog.assistance : emptyAssistance,
          })
        }
      >
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>
              {assistanceDialog.assistance._id ? "Edit Service" : "Add New Service"}
            </DialogTitle>
          </DialogHeader>
          <AssistanceForm
            initial={assistanceDialog.assistance}
            onSave={handleSaveAssistance}
            onCancel={() =>
              setAssistanceDialog({ open: false, assistance: emptyAssistance })
            }
            categories={availableCategories}
          />
        </DialogContent>
      </Dialog>
    </>
  );
}
