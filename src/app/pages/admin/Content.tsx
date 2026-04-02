import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Badge } from "../../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";
import { Search, Plus, MoreVertical, Eye, MessageSquare, Heart } from "lucide-react";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";

const contentItems = [
  {
    id: 1,
    title: "Getting Started with VoiGu",
    type: "Article",
    author: "John Doe",
    status: "Published",
    views: 1234,
    likes: 89,
    comments: 23,
    date: "Mar 15, 2026",
    image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=400&h=250&fit=crop"
  },
  {
    id: 2,
    title: "Top 10 Features You Should Know",
    type: "Video",
    author: "Jane Smith",
    status: "Published",
    views: 3421,
    likes: 234,
    comments: 67,
    date: "Mar 20, 2026",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=250&fit=crop"
  },
  {
    id: 3,
    title: "Community Guidelines",
    type: "Article",
    author: "Admin",
    status: "Draft",
    views: 0,
    likes: 0,
    comments: 0,
    date: "Apr 1, 2026",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=250&fit=crop"
  },
  {
    id: 4,
    title: "Monthly Update - March 2026",
    type: "Article",
    author: "Bob Johnson",
    status: "Published",
    views: 892,
    likes: 56,
    comments: 12,
    date: "Mar 30, 2026",
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=400&h=250&fit=crop"
  },
];

export function AdminContent() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredContent = contentItems.filter(item => 
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.author.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Content</h1>
          <p className="text-gray-600">Manage all content across your platform</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Create Content
        </Button>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList>
          <TabsTrigger value="all">All Content</TabsTrigger>
          <TabsTrigger value="articles">Articles</TabsTrigger>
          <TabsTrigger value="videos">Videos</TabsTrigger>
          <TabsTrigger value="drafts">Drafts</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-6">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    placeholder="Search content..."
                    className="pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                {filteredContent.map((item) => (
                  <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <ImageWithFallback
                      src={item.image}
                      alt={item.title}
                      className="w-full h-48 object-cover"
                    />
                    <CardHeader>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex gap-2">
                          <Badge variant="outline">{item.type}</Badge>
                          <Badge variant={item.status === "Published" ? "default" : "secondary"}>
                            {item.status}
                          </Badge>
                        </div>
                        <Button variant="ghost" size="sm">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </div>
                      <CardTitle className="text-lg">{item.title}</CardTitle>
                      <CardDescription>
                        By {item.author} • {item.date}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex gap-6 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          <Eye className="w-4 h-4" />
                          {item.views}
                        </span>
                        <span className="flex items-center gap-1">
                          <Heart className="w-4 h-4" />
                          {item.likes}
                        </span>
                        <span className="flex items-center gap-1">
                          <MessageSquare className="w-4 h-4" />
                          {item.comments}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="articles">
          <Card>
            <CardHeader>
              <CardTitle>Articles</CardTitle>
              <CardDescription>All published and draft articles</CardDescription>
            </CardHeader>
          </Card>
        </TabsContent>

        <TabsContent value="videos">
          <Card>
            <CardHeader>
              <CardTitle>Videos</CardTitle>
              <CardDescription>All video content</CardDescription>
            </CardHeader>
          </Card>
        </TabsContent>

        <TabsContent value="drafts">
          <Card>
            <CardHeader>
              <CardTitle>Drafts</CardTitle>
              <CardDescription>Unpublished content</CardDescription>
            </CardHeader>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-6">
        <Card>
          <CardHeader>
            <CardDescription>Total Content</CardDescription>
            <CardTitle className="text-2xl">1,293</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>Published</CardDescription>
            <CardTitle className="text-2xl">1,184</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>Drafts</CardDescription>
            <CardTitle className="text-2xl">109</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>Total Views</CardDescription>
            <CardTitle className="text-2xl">234K</CardTitle>
          </CardHeader>
        </Card>
      </div>
    </div>
  );
}
