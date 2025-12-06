import { toast as sonnerToast } from "sonner"

interface ToastOptions {
    title?: string
    description?: string
    duration?: number
}

export const toast = {
    success: (message: string, options?: ToastOptions) => {
        sonnerToast.success(options?.title || message, {
            description: options?.description,
            duration: options?.duration || 3000,
        })
    },

    error: (message: string, options?: ToastOptions) => {
        sonnerToast.error(options?.title || message, {
            description: options?.description,
            duration: options?.duration || 4000,
        })
    },

    info: (message: string, options?: ToastOptions) => {
        sonnerToast.info(options?.title || message, {
            description: options?.description,
            duration: options?.duration || 3000,
        })
    },

    warning: (message: string, options?: ToastOptions) => {
        sonnerToast.warning(options?.title || message, {
            description: options?.description,
            duration: options?.duration || 3500,
        })
    },

    promise: <T,>(
        promise: Promise<T>,
        options: {
            loading: string
            success: string | ((data: T) => string)
            error: string | ((error: Error) => string)
        }
    ) => {
        return sonnerToast.promise(promise, options)
    },

    // Specific application toasts
    courseAdded: (courseName: string) => {
        sonnerToast.success("Course Added to Comparison", {
            description: `${courseName} has been added to your comparison list.`,
            duration: 2500,
        })
    },

    courseRemoved: (courseName: string) => {
        sonnerToast.info("Course Removed", {
            description: `${courseName} has been removed from comparison.`,
            duration: 2000,
        })
    },

    comparisonLimit: () => {
        sonnerToast.warning("Comparison Limit Reached", {
            description: "You can only compare up to 3 courses at a time.",
            duration: 3000,
        })
    },

    filterApplied: (filterType: string, value: string) => {
        sonnerToast.info("Filter Applied", {
            description: `Showing ${value} courses`,
            duration: 2000,
        })
    },

    searchPerformed: (resultsCount: number) => {
        sonnerToast.info("Search Results", {
            description: `Found ${resultsCount} ${resultsCount === 1 ? 'course' : 'courses'}`,
            duration: 2000,
        })
    },
}
