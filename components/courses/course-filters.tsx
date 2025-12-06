"use client"

import { useState } from "react"

const levels = ["All Levels", "Beginner", "Intermediate", "Advanced"]

export function CourseFilters() {
  const [level, setLevel] = useState("All Levels")

  return (
    <div className="mb-12">
      {/* Just Level Filter */}
      <div className="flex items-center gap-4">
        <span className="text-sm font-medium text-muted-foreground">Filter by level:</span>

        {/* Level Pills */}
        <div className="flex flex-wrap gap-2">
          {levels.map((l) => (
            <button
              key={l}
              onClick={() => setLevel(l)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${level === l
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "bg-card border border-border hover:border-primary/60"
                }`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
