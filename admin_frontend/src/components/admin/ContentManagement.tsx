import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Plus, Edit, Trash2, Image } from "lucide-react";

const API_URL = "http://localhost:3000/api";

type Article = {
  _id?: string;
  title: string;
  category: string;
  status: "published" | "draft" | "review";
  author: string;
  publishDate?: string;
  views?: number;
  content?: string;
};

type FAQ = {
  _id?: string;
  question: string;
  category: string;
  status: "published" | "draft" | "review";
  lastUpdated?: string;
  answer?: string;
};

type Page = {
  _id?: string;
  title: string;
  slug: string;
  content?: string;
  lastUpdated?: string;
};

type About = {
  _id?: string;
  title: string;
  subtitle?: string;
  content: string;
  imageUrl?: string;
  lastUpdated?: string;
};

type ArticleFormProps = {
  initial: Article;
  onSave: (article: Article) => void;
  onCancel: () => void;
};

type FaqFormProps = {
  initial: FAQ;
  onSave: (faq: FAQ) => void;
  onCancel: () => void;
};

type PageFormProps = {
  initial: Page;
  onSave: (page: Page) => void;
  onCancel: () => void;
};

const emptyArticle: Article = {
  title: "",
  category: "Startup Legal",
  status: "draft",
  author: "",
  content: "",
};

const emptyFaq: FAQ = {
  question: "",
  category: "Startup",
  status: "draft",
  answer: "",
};

const emptyPage: Page = {
  title: "",
  slug: "",
  content: "",
};

const emptyAbout: About = {
  title: "",
  subtitle: "",
  content: "",
  imageUrl: "",
};

const getStatusColor = (status: string) => {
  switch (status) {
    case "published":
      return "default";
    case "draft":
      return "secondary";
    case "review":
      return "destructive";
    default:
      return "outline";
  }
};

export default function ContentManagement() {
  // === Articles ===
  const [articles, setArticles] = useState<Article[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [contentFilter, setContentFilter] = useState("all");
  const [articleDialog, setArticleDialog] = useState<{
    open: boolean;
    article?: Article;
  }>({ open: false });
  const [loadingArticles, setLoadingArticles] = useState(false);

  // === FAQs ===
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [faqSearch, setFaqSearch] = useState("");
  const [faqDialog, setFaqDialog] = useState<{ open: boolean; faq?: FAQ }>({
    open: false,
  });
  const [loadingFaqs, setLoadingFaqs] = useState(false);

  // === Pages ===
  const [pages, setPages] = useState<Page[]>([]);
  const [pageSearch, setPageSearch] = useState("");
  const [pageDialog, setPageDialog] = useState<{ open: boolean; page?: Page }>({
    open: false,
  });
  const [loadingPages, setLoadingPages] = useState(false);

  //---- About
  const [abouts, setAbouts] = useState<About[]>([]);
  const [aboutDialog, setAboutDialog] = useState<{
    open: boolean;
    about?: About;
  }>({ open: false });
  const [aboutSearch, setAboutSearch] = useState("");
  const [loadingAbouts, setLoadingAbouts] = useState(false);

  // === Fetch Articles ===
  useEffect(() => {
    setLoadingArticles(true);
    const params = [];
    if (contentFilter && contentFilter !== "all")
      params.push(`status=${contentFilter}`);
    if (searchTerm) params.push(`search=${encodeURIComponent(searchTerm)}`);
    fetch(`${API_URL}/articles${params.length ? "?" + params.join("&") : ""}`)
      .then((res) => res.json())
      .then(setArticles)
      .finally(() => setLoadingArticles(false));
  }, [searchTerm, contentFilter]);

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

  // === Fetch Pages ===
  useEffect(() => {
    setLoadingPages(true);
    const params = [];
    if (pageSearch) params.push(`search=${encodeURIComponent(pageSearch)}`);
    fetch(`${API_URL}/pages${params.length ? "?" + params.join("&") : ""}`)
      .then((res) => res.json())
      .then(setPages)
      .finally(() => setLoadingPages(false));
  }, [pageSearch]);

  // fetch About
  useEffect(() => {
    setLoadingAbouts(true);
    const params = [];
    if (aboutSearch) params.push(`search=${encodeURIComponent(aboutSearch)}`);
    fetch(`${API_URL}/abouts${params.length ? "?" + params.join("&") : ""}`)
      .then((res) => res.json())
      .then(setAbouts)
      .finally(() => setLoadingAbouts(false));
  }, [aboutSearch]);

  // === Article CRUD ===
  const handleSaveArticle = (article: Article) => {
    const method = article._id ? "PUT" : "POST";
    const url = article._id
      ? `${API_URL}/articles/${article._id}`
      : `${API_URL}/articles`;
    fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(article),
    }).then(() => {
      setArticleDialog({ open: false });
      setLoadingArticles(true);
      fetch(`${API_URL}/articles`)
        .then((res) => res.json())
        .then(setArticles)
        .finally(() => setLoadingArticles(false));
    });
  };
  const handleDeleteArticle = (id: string) => {
    fetch(`${API_URL}/articles/${id}`, { method: "DELETE" }).then(() =>
      setArticles(articles.filter((a) => a._id !== id))
    );
  };

  // === FAQ CRUD ===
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

  // === Page CRUD ===
  const handleSavePage = (page: Page) => {
    const method = page._id ? "PUT" : "POST";
    const url = page._id ? `${API_URL}/pages/${page._id}` : `${API_URL}/pages`;
    fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(page),
    }).then(() => {
      setPageDialog({ open: false });
      setLoadingPages(true);
      fetch(`${API_URL}/pages`)
        .then((res) => res.json())
        .then(setPages)
        .finally(() => setLoadingPages(false));
    });
  };
  const handleDeletePage = (id: string) => {
    fetch(`${API_URL}/pages/${id}`, { method: "DELETE" }).then(() =>
      setPages(pages.filter((p) => p._id !== id))
    );
  };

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

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Content Management
          </h1>
          <p className="text-gray-600">
            Manage articles, FAQs, and other platform content
          </p>
        </div>
        <Button
          onClick={() =>
            setArticleDialog({ open: true, article: emptyArticle })
          }
        >
          <Plus className="h-4 w-4 mr-2" />
          New Article
        </Button>
      </div>

      <Tabs defaultValue="articles" className="space-y-4">
        <TabsList>
          <TabsTrigger value="articles">Articles</TabsTrigger>
          <TabsTrigger value="faqs">FAQs</TabsTrigger>
          <TabsTrigger value="media">Media</TabsTrigger>
          <TabsTrigger value="pages">Pages</TabsTrigger>
          <TabsTrigger value="about">About Website</TabsTrigger>
        </TabsList>

        {/* === ARTICLES === */}
        <TabsContent value="articles" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Article Management</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search articles..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <Select value={contentFilter} onValueChange={setContentFilter}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="published">Published</SelectItem>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="review">Under Review</SelectItem>
                  </SelectContent>
                </Select>
                <Button
                  onClick={() =>
                    setArticleDialog({ open: true, article: emptyArticle })
                  }
                >
                  <Plus className="h-4 w-4 mr-2" />
                  New Article
                </Button>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent>
              {loadingArticles ? (
                <p>Loading...</p>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Author</TableHead>
                      <TableHead>Publish Date</TableHead>
                      <TableHead>Views</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {articles.map((article) => (
                      <TableRow key={article._id}>
                        <TableCell className="font-medium">
                          {article.title}
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{article.category}</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant={getStatusColor(article.status)}>
                            {article.status}
                          </Badge>
                        </TableCell>
                        <TableCell>{article.author}</TableCell>
                        <TableCell>
                          {article.publishDate
                            ? new Date(article.publishDate).toLocaleDateString()
                            : "Not published"}
                        </TableCell>
                        <TableCell>{article.views}</TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() =>
                                setArticleDialog({ open: true, article })
                              }
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleDeleteArticle(article._id!)}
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
            </CardContent>
          </Card>
          {/* --- ARTICLE DIALOG --- */}
          <Dialog
            open={articleDialog.open}
            onOpenChange={(v) =>
              setArticleDialog({ open: v, article: articleDialog.article })
            }
          >
            <DialogContent className="max-w-4xl">
              <DialogHeader>
                <DialogTitle>
                  {articleDialog.article?._id ? "Edit Article" : "New Article"}
                </DialogTitle>
                <DialogDescription>
                  {articleDialog.article?._id
                    ? "Edit article content and settings"
                    : "Create a new article"}
                </DialogDescription>
              </DialogHeader>
              {articleDialog.article && (
                <ArticleForm
                  initial={articleDialog.article}
                  onSave={handleSaveArticle}
                  onCancel={() => setArticleDialog({ open: false })}
                />
              )}
            </DialogContent>
          </Dialog>
        </TabsContent>

        {/* === FAQS === */}
        <TabsContent value="faqs" className="space-y-4">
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
        </TabsContent>

        {/* === MEDIA (STATIC) === */}
        <TabsContent value="media" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Media Library</CardTitle>
              <CardDescription>
                Manage images, videos, and documents
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <Input placeholder="Search media..." className="max-w-sm" />
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Upload Media
                  </Button>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
                    <Card key={item} className="p-4">
                      <div className="aspect-square bg-gray-100 rounded-md flex items-center justify-center mb-2">
                        <Image className="h-8 w-8 text-gray-400" />
                      </div>
                      <p className="text-sm font-medium">
                        sample-image-{item}.jpg
                      </p>
                      <p className="text-xs text-gray-600">2.4 MB</p>
                    </Card>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* === PAGES === */}
        <TabsContent value="pages" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Page Management</CardTitle>
              <CardDescription>Manage static pages and content</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <Input
                    placeholder="Search pages..."
                    className="max-w-sm"
                    value={pageSearch}
                    onChange={(e) => setPageSearch(e.target.value)}
                  />
                  <Button
                    onClick={() =>
                      setPageDialog({ open: true, page: emptyPage })
                    }
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Create Page
                  </Button>
                </div>
                {loadingPages ? (
                  <p>Loading...</p>
                ) : (
                  <div className="space-y-2">
                    {pages.map((page) => (
                      <div
                        key={page._id}
                        className="flex items-center justify-between p-4 border rounded-lg"
                      >
                        <div>
                          <h4 className="font-medium">{page.title}</h4>
                          <p className="text-sm text-gray-600">
                            Last updated:{" "}
                            {page.lastUpdated
                              ? new Date(page.lastUpdated).toLocaleDateString()
                              : ""}
                          </p>
                        </div>
                        <div className="flex space-x-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => setPageDialog({ open: true, page })}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleDeletePage(page._id!)}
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
          {/* --- PAGE DIALOG --- */}
          <Dialog
            open={pageDialog.open}
            onOpenChange={(v) =>
              setPageDialog({ open: v, page: pageDialog.page })
            }
          >
            <DialogContent className="max-w-4xl">
              <DialogHeader>
                <DialogTitle>
                  {pageDialog.page?._id ? "Edit Page" : "New Page"}
                </DialogTitle>
                <DialogDescription>
                  {pageDialog.page?._id ? "Edit page" : "Create a new page"}
                </DialogDescription>
              </DialogHeader>
              {pageDialog.page && (
                <PageForm
                  initial={pageDialog.page}
                  onSave={handleSavePage}
                  onCancel={() => setPageDialog({ open: false })}
                />
              )}
            </DialogContent>
          </Dialog>
        </TabsContent>

        <TabsContent value="about" className="space-y-4">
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
        </TabsContent>
      </Tabs>
    </div>
  );
}

// --- Article Form ---
function ArticleForm({ initial, onSave, onCancel }: ArticleFormProps) {
  const [title, setTitle] = useState(initial.title);
  const [category, setCategory] = useState(initial.category);
  const [status, setStatus] = useState<"published" | "draft" | "review">(
    initial.status
  );
  const [author, setAuthor] = useState(initial.author);
  const [content, setContent] = useState(initial.content || "");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSave({ ...initial, title, category, status, author, content });
      }}
      className="space-y-4"
    >
      <div>
        <Label>Title</Label>
        <Input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label>Category</Label>
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Startup Legal">Startup Legal</SelectItem>
              <SelectItem value="Legal Issues">Legal Issues</SelectItem>
              <SelectItem value="ADR">ADR</SelectItem>
              <SelectItem value="IPR">IPR</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label>Status</Label>
          <Select
            value={status}
            onValueChange={(v) =>
              setStatus(v as "draft" | "review" | "published")
            }
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="review">Under Review</SelectItem>
              <SelectItem value="published">Published</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div>
        <Label>Author</Label>
        <Input
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          required
        />
      </div>
      <div>
        <Label>Content</Label>
        <Textarea
          className="min-h-[300px]"
          placeholder="Article content..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
      </div>
      <div className="flex justify-end space-x-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">Save</Button>
      </div>
    </form>
  );
}

// --- FAQ Form ---
function FaqForm({ initial, onSave, onCancel }: FaqFormProps) {
  const [question, setQuestion] = useState(initial.question);
  const [category, setCategory] = useState(initial.category);
  const [status, setStatus] = useState<"published" | "draft" | "review">(
    initial.status
  );
  const [answer, setAnswer] = useState(initial.answer || "");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSave({
          ...initial,
          question,
          category,
          status,
          answer,
          lastUpdated: new Date().toISOString(),
        });
      }}
      className="space-y-4"
    >
      <div>
        <Label>Question</Label>
        <Input
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          required
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label>Category</Label>
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Startup">Startup</SelectItem>
              <SelectItem value="Legal Aid">Legal Aid</SelectItem>
              <SelectItem value="ADR">ADR</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label>Status</Label>
          <Select
            value={status}
            onValueChange={(v) =>
              setStatus(v as "published" | "draft" | "review")
            }
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="review">Under Review</SelectItem>
              <SelectItem value="published">Published</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div>
        <Label>Answer</Label>
        <Textarea
          className="min-h-[150px]"
          placeholder="FAQ answer..."
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
        />
      </div>
      <div className="flex justify-end space-x-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">Save</Button>
      </div>
    </form>
  );
}

// --- Page Form ---
function PageForm({ initial, onSave, onCancel }: PageFormProps) {
  // Defensive: fallback to emptyPage if initial is undefined/null
  const realInitial = initial || emptyPage;
  const [title, setTitle] = useState(realInitial.title);
  const [slug, setSlug] = useState(realInitial.slug);
  const [content, setContent] = useState(realInitial.content || "");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSave({
          ...realInitial,
          title,
          slug,
          content,
          lastUpdated: new Date().toISOString(),
        });
      }}
      className="space-y-4"
    >
      <div>
        <Label>Title</Label>
        <Input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>
      <div>
        <Label>Slug</Label>
        <Input
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
          required
        />
      </div>
      <div>
        <Label>Content</Label>
        <Textarea
          className="min-h-[200px]"
          placeholder="Page content..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
      </div>
      <div className="flex justify-end space-x-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">Save</Button>
      </div>
    </form>
  );
}

function AboutForm({
  initial,
  onSave,
  onCancel,
}: {
  initial: About;
  onSave: (about: About) => void;
  onCancel: () => void;
}) {
  const [title, setTitle] = useState(initial.title);
  const [subtitle, setSubtitle] = useState(initial.subtitle || "");
  const [content, setContent] = useState(initial.content || "");
  const [imageUrl, setImageUrl] = useState(initial.imageUrl || "");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSave({
          ...initial,
          title,
          subtitle,
          content,
          imageUrl,
          lastUpdated: new Date().toISOString(),
        });
      }}
      className="space-y-4"
    >
      <div>
        <Label>Title</Label>
        <Input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>
      <div>
        <Label>Subtitle</Label>
        <Input
          value={subtitle}
          onChange={(e) => setSubtitle(e.target.value)}
          placeholder="Optional"
        />
      </div>
      <div>
        <Label>Content</Label>
        <Textarea
          className="min-h-[150px]"
          placeholder="About section content..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />
      </div>
      <div>
        <Label>Image URL</Label>
        <Input
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          placeholder="https://example.com/image.jpg"
        />
      </div>
      {imageUrl && (
        <div className="mb-2">
          <img
            src={imageUrl}
            alt="Preview"
            className="h-24 w-24 object-cover rounded"
          />
        </div>
      )}
      <div className="flex justify-end space-x-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">Save</Button>
      </div>
    </form>
  );
}
