import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
    try {
        const { searchParams } = new URL(req.url);
        const userId = searchParams.get("userId");

        if (!userId) {
            return NextResponse.json({ message: "User ID is required" }, { status: 400 });
        }

        const projects = await prisma.projects.findMany({
            where: { UserID: parseInt(userId) },
            orderBy: { ProjectName: "asc" },
        });

        return NextResponse.json({ projects }, { status: 200 });
    } catch (error) {
        return NextResponse.json(
            { message: "Error fetching projects", error: String(error) },
            { status: 500 }
        );
    }
}

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { UserID, ProjectName, ProjectDetail, ProjectStartDate, ProjectEndDate, IsActive } = body;

        if (!UserID || !ProjectName) {
            return NextResponse.json({ message: "User ID and Project Name are required" }, { status: 400 });
        }

        const project = await prisma.projects.create({
            data: {
                UserID: parseInt(UserID),
                ProjectName,
                ProjectDetail: ProjectDetail || null,
                ProjectStartDate: ProjectStartDate ? new Date(ProjectStartDate) : null,
                ProjectEndDate: ProjectEndDate ? new Date(ProjectEndDate) : null,
                IsActive: IsActive !== undefined ? !!IsActive : true,
            }
        });

        return NextResponse.json({ message: "Project created successfully", project }, { status: 201 });
    } catch (error) {
        return NextResponse.json({ message: "Error creating project", error: String(error) }, { status: 500 });
    }
}

export async function PUT(req: Request) {
    try {
        const body = await req.json();
        const { ProjectID, UserID, ProjectName, ProjectDetail, ProjectStartDate, ProjectEndDate, IsActive } = body;

        if (!ProjectID) {
            return NextResponse.json({ message: "ProjectID is required" }, { status: 400 });
        }

        const existing = await prisma.projects.findFirst({ where: { ProjectID, UserID } });
        if (!existing) {
            return NextResponse.json({ message: "Project not found or unauthorized" }, { status: 404 });
        }

        const project = await prisma.projects.update({
            where: { ProjectID },
            data: {
                ProjectName,
                ProjectDetail: ProjectDetail || null,
                ProjectStartDate: ProjectStartDate ? new Date(ProjectStartDate) : null,
                ProjectEndDate: ProjectEndDate ? new Date(ProjectEndDate) : null,
                IsActive: IsActive !== undefined ? !!IsActive : true,
            }
        });

        return NextResponse.json({ message: "Project updated successfully", project }, { status: 200 });
    } catch (error) {
        return NextResponse.json({ message: "Error updating project", error: String(error) }, { status: 500 });
    }
}

export async function DELETE(req: Request) {
    try {
        const { searchParams } = new URL(req.url);
        const projectId = searchParams.get("id");
        const userId = searchParams.get("userId");

        if (!projectId || !userId) {
            return NextResponse.json({ message: "ID and UserID required" }, { status: 400 });
        }

        const existing = await prisma.projects.findFirst({ where: { ProjectID: parseInt(projectId), UserID: parseInt(userId) } });
        if (!existing) {
            return NextResponse.json({ message: "Project not found or unauthorized" }, { status: 404 });
        }

        await prisma.projects.delete({
            where: { ProjectID: parseInt(projectId) }
        });

        return NextResponse.json({ message: "Project deleted successfully" }, { status: 200 });
    } catch (error) {
        return NextResponse.json({ message: "Cannot delete project in use, or database error.", error: String(error) }, { status: 500 });
    }
}
