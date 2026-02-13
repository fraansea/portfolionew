import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getStoredProjects, saveProjects } from "@/lib/adminStorage";
import type { ProjectDataInterface } from "@/lib/projectData";
import { ProjectForm } from "@/components/admin/ProjectForm";
import { HeroCarouselSection } from "@/components/admin/HeroCarouselSection";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [projects, setProjects] = useState<ProjectDataInterface[]>(() =>
    getStoredProjects()
  );
  const [editingId, setEditingId] = useState<string | null>(null);
  const [addingNew, setAddingNew] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const refreshProjects = () => {
    setProjects(getStoredProjects());
  };


  const handleDelete = (id: string) => {
    setDeleteId(id);
  };

  const confirmDelete = () => {
    if (!deleteId) return;
    const updated = projects.filter((p) => p.id !== deleteId);
    saveProjects(updated);
    setProjects(updated);
    setDeleteId(null);
    setEditingId(null);
    toast.success("Project deleted");
  };

  return (
    <div className="min-h-screen bg-zinc-50 p-4">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Admin Dashboard</h1>
            <p className="text-zinc-600">
              Manage your portfolio projects and images
            </p>
          </div>
          <Button variant="outline" onClick={() => navigate("/")}>
            View Site
          </Button>
        </div>

        {!addingNew && !editingId && (
          <Button
            className="mb-6"
            onClick={() => {
              setAddingNew(true);
              setEditingId(null);
            }}
          >
            <Plus className="mr-2 h-4 w-4" />
            Add New Project
          </Button>
        )}

        {(addingNew || editingId) && (
          <div className="mb-8">
            <ProjectForm
              project={
                editingId
                  ? projects.find((p) => p.id === editingId) ?? null
                  : null
              }
              onSuccess={() => {
                setAddingNew(false);
                setEditingId(null);
                refreshProjects();
              }}
              onCancel={() => {
                setAddingNew(false);
                setEditingId(null);
              }}
            />
          </div>
        )}

        <HeroCarouselSection />

        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Your Projects</h2>
          {projects.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center text-zinc-500">
                No projects yet. Add one above or they’ll appear after you add
                them.
              </CardContent>
            </Card>
          ) : (
            projects.map((project) => (
              <Card key={project.id}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <div className="flex items-center gap-3">
                    {project.titleImageUrl && (
                      <img
                        src={project.titleImageUrl}
                        alt=""
                        className="h-16 w-24 rounded object-cover"
                      />
                    )}
                    <div>
                      <CardTitle className="text-lg">{project.title}</CardTitle>
                      <CardDescription>{project.id}</CardDescription>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => {
                        setEditingId(project.id);
                        setAddingNew(false);
                      }}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handleDelete(project.id)}
                    >
                      <Trash2 className="h-4 w-4 text-red-600" />
                    </Button>
                  </div>
                </CardHeader>
              </Card>
            ))
          )}
        </div>
      </div>

      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete project?</AlertDialogTitle>
            <AlertDialogDescription>
              This will remove the project from your portfolio. This cannot be
              undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              className="bg-red-600 hover:bg-red-700"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default AdminDashboard;
