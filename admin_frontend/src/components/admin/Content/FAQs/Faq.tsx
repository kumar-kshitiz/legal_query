import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  Button,
  Input,
  Badge,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  Plus,
  Edit,
  Trash2,
} from "@/components/ui/index";

import { getStatusColor } from "@/utils/status";

const MyComponent = ({ status }: { status: string }) => {
  return <Badge variant={getStatusColor(status)}>{status}</Badge>;
};


type FAQ = {
  _id?: string;
  question: string;
  category: string;
  status: "published" | "draft" | "review";
  lastUpdated?: string;
  answer?: string;
};

type FaqFormProps = {
  initial: FAQ;
  onSave: (faq: FAQ) => void;
  onCancel: () => void;
};

const emptyFaq: FAQ = {
  question: "",
  category: "Startup",
  status: "draft",
  answer: "",
};

import { API_URL } from "@/config/api";
import FaqForm from "./FaqForm";

export default function FAQs(){

    const [faqs, setFaqs] = useState<FAQ[]>([]);
    const [faqSearch, setFaqSearch] = useState("");
    const [faqDialog, setFaqDialog] = useState<{ open: boolean; faq?: FAQ }>({
        open: false,
    });
    const [loadingFaqs, setLoadingFaqs] = useState(false);

    // === Fetch FAQs ===
    useEffect(() => {
    setLoadingFaqs(true);
    const params = [];
    if (faqSearch) params.push(`search=${encodeURIComponent(faqSearch)}`);
    fetch(`${API_URL}/faqs${params.length ? "?" + params.join("&") : ""}`)
      .then((res) => res.json())
      .then(setFaqs)
      .finally(() => setLoadingFaqs(false));
    }, [faqSearch]);

    const handleSaveFaq = (faq: FAQ) => {
    const method = faq._id ? "PUT" : "POST";
    const url = faq._id ? `${API_URL}/faqs/${faq._id}` : `${API_URL}/faqs`;
    fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(faq),
    }).then(() => {
      setFaqDialog({ open: false });
      setLoadingFaqs(true);
      fetch(`${API_URL}/faqs`)
        .then((res) => res.json())
        .then(setFaqs)
        .finally(() => setLoadingFaqs(false));
    });
  };
  const handleDeleteFaq = (id: string) => {
    fetch(`${API_URL}/faqs/${id}`, { method: "DELETE" }).then(() =>
      setFaqs(faqs.filter((f) => f._id !== id))
    );
  };

  return(
    <>
        {/* <TabsContent value="faqs" className="space-y-4"> */}
          <Card>
            <CardHeader>
              <CardTitle>FAQ Management</CardTitle>
              <CardDescription>
                Manage frequently asked questions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <Input
                    placeholder="Search FAQs..."
                    className="max-w-sm"
                    value={faqSearch}
                    onChange={(e) => setFaqSearch(e.target.value)}
                  />
                  <Button
                    onClick={() => setFaqDialog({ open: true, faq: emptyFaq })}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add FAQ
                  </Button>
                </div>
                {loadingFaqs ? (
                  <p>Loading...</p>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Question</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Last Updated</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {faqs.map((faq) => (
                        <TableRow key={faq._id}>
                          <TableCell className="font-medium">
                            {faq.question}
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">{faq.category}</Badge>
                          </TableCell>
                          <TableCell>
                            <Badge variant={getStatusColor(faq.status)}>
                              {faq.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            {faq.lastUpdated
                              ? new Date(faq.lastUpdated).toLocaleDateString()
                              : ""}
                          </TableCell>
                          <TableCell>
                            <div className="flex space-x-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() =>
                                  setFaqDialog({ open: true, faq })
                                }
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleDeleteFaq(faq._id!)}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </div>
            </CardContent>
          </Card>
          {/* --- FAQ DIALOG --- */}
          <Dialog
            open={faqDialog.open}
            onOpenChange={(v) => setFaqDialog({ open: v, faq: faqDialog.faq })}
          >
            <DialogContent className="max-w-4xl">
              <DialogHeader>
                <DialogTitle>
                  {faqDialog.faq?._id ? "Edit FAQ" : "New FAQ"}
                </DialogTitle>
                <DialogDescription>
                  {faqDialog.faq?._id ? "Edit FAQ" : "Create a new FAQ"}
                </DialogDescription>
              </DialogHeader>
              {faqDialog.faq && (
                <FaqForm
                  initial={faqDialog.faq}
                  onSave={handleSaveFaq}
                  onCancel={() => setFaqDialog({ open: false })}
                />
              )}
            </DialogContent>
          </Dialog>
        {/* </TabsContent> */}
    </>
  )
} 

