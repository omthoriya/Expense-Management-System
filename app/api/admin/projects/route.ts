import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const projects = await prisma.projects.findMany({
      include: {
        users: {
            select: { UserName: true, EmailAddress: true }
        }
      },
      orderBy: {
        Created: 'desc'
      }
    });

    const activeProjects = projects.filter(p => p.IsActive !== false).length;

    return NextResponse.json({
      stats: {
          totalCount: projects.length,
          activeCount: activeProjects
      },
      projects
    }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: "Error fetching all projects", error: String(error) },
      { status: 500 }
    );
  }
}
