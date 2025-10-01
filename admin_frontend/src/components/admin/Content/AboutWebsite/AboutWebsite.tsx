import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  Button,
  Input,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  Plus,
  Edit,
  Trash2,
} from "@/components/ui/index";
import AboutForm from "./AboutForm";

type About = {
  _id?: string;
  title: string;
  subtitle?: string;
  content: string;
  imageUrl?: string;
  lastUpdated?: string;
};

const emptyAbout: About = {
  title: "",
  subtitle: "",
  content: "",
  imageUrl: "",
};

import { API_URL } from "@/config/api";

export default function AboutWebsite(){
    const [abouts, setAbouts] = useState<About[]>([]);
    const [aboutDialog, setAboutDialog] = useState<{
        open: boolean;
        about?: About;
    }>({ open: false });
    const [aboutSearch, setAboutSearch] = useState("");
    const [loadingAbouts, setLoadingAbouts] = useState(false);

    useEffect(() => {
    setLoadingAbouts(true);
    const params = [];
    if (aboutSearch) params.push(`search=${encodeURIComponent(aboutSearch)}`);
    fetch(`${API_URL}/abouts${params.length ? "?" + params.join("&") : ""}`)
      .then((res) => res.json())
      .then(setAbouts)
      .finally(() => setLoadingAbouts(false));
  }, [aboutSearch]);

  //About CRUD
  const handleSaveAbout = (about: About) => {
    const method = about._id ? "PUT" : "POST";
    const url = about._id
      ? `${API_URL}/abouts/${about._id}`
      : `${API_URL}/abouts`;
    fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(about),
    }).then(() => {
      setAboutDialog({ open: false });
      setLoadingAbouts(true);
      fetch(`${API_URL}/abouts`)
        .then((res) => res.json())
        .then(setAbouts)
        .finally(() => setLoadingAbouts(false));
    });
  };

  const handleDeleteAbout = (id: string) => {
    fetch(`${API_URL}/abouts/${id}`, { method: "DELETE" }).then(() =>
      setAbouts(abouts.filter((a) => a._id !== id))
    );
  };

  return(
    <>
        <Card>
            <CardHeader>
              <CardTitle>About Website Management</CardTitle>
              <CardDescription>
                Manage your website's About page sections (mission, vision,
                etc).
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <Input
                    placeholder="Search About..."
                    className="max-w-sm"
                    value={aboutSearch}
                    onChange={(e) => setAboutSearch(e.target.value)}
                  />
                  <Button
                    onClick={() =>
                      setAboutDialog({ open: true, about: emptyAbout })
                    }
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add About Section
                  </Button>
                </div>
                {loadingAbouts ? (
                  <p>Loading...</p>
                ) : (
                  <div className="space-y-2">
                    {abouts.map((about) => (
                      <div
                        key={about._id}
                        className="flex items-center justify-between p-4 border rounded-lg"
                      >
                        <div>
                          <h4 className="font-medium">{about.title}</h4>
                          {about.subtitle && (
                            <div className="text-xs text-gray-500">
                              {about.subtitle}
                            </div>
                          )}
                          <div className="text-sm text-gray-600 line-clamp-2">
                            {about.content}
                          </div>
                          {about.imageUrl && (
                            <img
                              src={about.imageUrl}
                              alt={about.title}
                              className="h-10 w-10 object-cover mt-1 rounded"
                            />
                          )}
                          <p className="text-xs text-gray-500 mt-1">
                            Last updated:{" "}
                            {about.lastUpdated
                              ? new Date(about.lastUpdated).toLocaleDateString()
                              : ""}
                          </p>
                        </div>
                        <div className="flex space-x-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() =>
                              setAboutDialog({ open: true, about })
                            }
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleDeleteAbout(about._id!)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
          {/* --- ABOUT DIALOG --- */}
          <Dialog
            open={aboutDialog.open}
            onOpenChange={(v) =>
              setAboutDialog({ open: v, about: aboutDialog.about })
            }
          >
            <DialogContent className="max-w-4xl">
              <DialogHeader>
                <DialogTitle>
                  {aboutDialog.about?._id
                    ? "Edit About Section"
                    : "New About Section"}
                </DialogTitle>
                <DialogDescription>
                  {aboutDialog.about?._id
                    ? "Edit about section content"
                    : "Add a new about section"}
                </DialogDescription>
              </DialogHeader>
              {aboutDialog.about && (
                <AboutForm
                  initial={aboutDialog.about}
                  onSave={handleSaveAbout}
                  onCancel={() => setAboutDialog({ open: false })}
                />
              )}
            </DialogContent>
          </Dialog>
    </>
  )

}
