import { notFound } from "next/navigation"
import { coursesData as courses } from "@/lib/courses-data"
import { CourseDetailClient } from "@/components/courses/course-detail-client"

export async function generateStaticParams() {
  return courses.map((course) => ({
    slug: course.id,
  }))
}

export default async function CourseDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const course = courses.find((c) => c.id === slug)

  if (!course) {
    notFound()
  }

  return <CourseDetailClient course={course} />
}
