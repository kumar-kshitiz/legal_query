import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  Button,
  Label,
  Input,
  Plus,
  Edit,
  Trash2,
} from "@/components/ui/index";

import axios from "axios";
import { API_URL } from "@/config/api";

type Home = {
  _id?: string;
  heading: string;
  subHeading: string;
  lastUpdated?: string;
};

export default function Home() {
  const [homeSection, setHomeSection] = useState<Home | null>(null);
  const [isEditing, setIsEditing] = useState(false); // 🔑 for inline editing
  const [heading, setHeading] = useState("");
  const [subHeading, setSubHeading] = useState("");

  // Fetch from backend
  useEffect(() => {
    const fetchHomeSection = async () => {
      try {
        const res = await axios.get(`${API_URL}/home/`);
        if (res.data) {
          setHomeSection(res.data);
          setHeading(res.data.heading);
          setSubHeading(res.data.subHeading);
        } else {
          setHomeSection(null);
        }
      } catch (e) {
        console.log("Failed to fetch home section");
      }
    };
    fetchHomeSection();
  }, []);

  // Save or update
  const saveHomeSection = async (heading: string, subHeading: string) => {
    try {
      let res;
      if (homeSection?._id) {
        res = await axios.put(`${API_URL}/home/${homeSection._id}`, {
          heading,
          subHeading,
        });
      } else {
        res = await axios.post(`${API_URL}/home`, { heading, subHeading });
      }
      setHomeSection(res.data);
      setIsEditing(false); // ✅ exit edit mode
    } catch (err) {
      console.error("Failed to save home section:", err);
    }
  };

  const deleteHomeSection = async () => {
    if (!homeSection?._id) {
      setHomeSection(null);
      return;
    }
    try {
      await axios.delete(`${API_URL}/home/${homeSection._id}`);
      setHomeSection(null);
    } catch (err) {
      console.error("Failed to delete home section:", err);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Home Section</CardTitle>
        <CardDescription>Manage homepage heading and subheading</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {!homeSection ? (
            // No home section yet → create new
            <div className="space-y-4">
              <div>
                <Label>Heading</Label>
                <Input
                  placeholder="Enter main heading"
                  value={heading}
                  onChange={(e) => setHeading(e.target.value)}
                />
              </div>
              <div>
                <Label>Subheading</Label>
                <Input
                  placeholder="Enter subheading"
                  value={subHeading}
                  onChange={(e) => setSubHeading(e.target.value)}
                />
              </div>
              <Button
                onClick={() => {
                  if (heading && subHeading)
                    saveHomeSection(heading, subHeading);
                }}
              >
                <Plus className="h-4 w-4 mr-2" />
                Save Home Section
              </Button>
            </div>
          ) : (
            // Already have data → show or edit inline
            <div className="border rounded-lg p-6 space-y-4 bg-muted">
              {isEditing ? (
                // 🔧 Inline editing mode
                <div className="space-y-4">
                  <div>
                    <Label>Heading</Label>
                    <Input
                      value={heading}
                      onChange={(e) => setHeading(e.target.value)}
                    />
                  </div>
                  <div>
                    <Label>Subheading</Label>
                    <Input
                      value={subHeading}
                      onChange={(e) => setSubHeading(e.target.value)}
                    />
                  </div>
                  <div className="flex space-x-2">
                    <Button
                      onClick={() => saveHomeSection(heading, subHeading)}
                    >
                      Save Changes
                    </Button>
                    <Button variant="outline" onClick={() => setIsEditing(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                // Normal view mode
                <div className="space-y-4">
                  <div>
                    <Label className="text-muted-foreground">Heading</Label>
                    <p className="text-lg font-semibold mt-1">
                      {homeSection.heading}
                    </p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Subheading</Label>
                    <p className="mt-1">{homeSection.subHeading}</p>
                  </div>
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      onClick={() => setIsEditing(true)} // ✅ switch to edit
                    >
                      <Edit className="h-4 w-4 mr-2" />
                      Edit
                    </Button>
                    <Button variant="outline" onClick={deleteHomeSection}>
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete
                    </Button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}