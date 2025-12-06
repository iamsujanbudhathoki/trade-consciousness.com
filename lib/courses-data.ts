export interface Course {
    id: string
    title: string
    description: string
    longDescription: string
    lessons: number
    hours: number
    rating: number
    reviews: number
    students: number
    price: number
    originalPrice: number
    level: string
    image: string
    tag?: string
    instructor: string
    curriculum: { title: string; lessons: { name: string; duration: string }[] }[]
    whatYouLearn: string[]
}

export const coursesData: Course[] = [
    {
        id: "umc-foundation",
        title: "UMC Foundation",
        description: "Master the fundamentals of Unwritten Market Concept. Build your analytical foundation from scratch.",
        longDescription:
            "Begin your journey into the Unwritten Market Concept. This comprehensive foundation course introduces you to original market analysis methodology that differs from everything you've learned before.",
        lessons: 32,
        hours: 18,
        rating: 4.9,
        reviews: 1245,
        students: 2940,
        price: 299,
        originalPrice: 499,
        level: "Beginner",
        image: "/yt-bg.png",
        tag: "Most Popular",
        instructor: "William Harrison Jr.",
        whatYouLearn: [
            "Core UMC principles",
            "Market structure basics",
            "Entry & exit logic",
            "Risk management",
            "Live analysis practice",
        ],
        curriculum: [
            {
                title: "Module 1: Introduction to UMC",
                lessons: [
                    { name: "Welcome to Unwritten Market Concept", duration: "12 min" },
                    { name: "What Makes UMC Different?", duration: "18 min" },
                    { name: "Understanding Market Participants", duration: "25 min" },
                    { name: "The Reality of Market Movement", duration: "32 min" },
                    { name: "Setting Up Your Trading Environment", duration: "22 min" },
                ],
            },
            {
                title: "Module 2: Core UMC Principles",
                lessons: [
                    { name: "The Concept of Smart Money", duration: "28 min" },
                    { name: "Identifying Institutional Footprints", duration: "35 min" },
                    { name: "Liquidity: The Fuel of Markets", duration: "42 min" },
                    { name: "Order Blocks Explained", duration: "38 min" },
                    { name: "Fair Value Gaps (FVG)", duration: "31 min" },
                    { name: "Break of Structure (BOS)", duration: "29 min" },
                ],
            },
            {
                title: "Module 3: Market Structure Analysis",
                lessons: [
                    { name: "Higher Highs and Higher Lows", duration: "26 min" },
                    { name: "Lower Highs and Lower Lows", duration: "24 min" },
                    { name: "Market Structure Shifts (MSS)", duration: "33 min" },
                    { name: "Internal vs External Structure", duration: "37 min" },
                    { name: "Multi-Timeframe Analysis", duration: "41 min" },
                ],
            },
            {
                title: "Module 4: Trading Psychology & Discipline",
                lessons: [
                    { name: "The Trader's Mindset", duration: "21 min" },
                    { name: "Overcoming Fear and Greed", duration: "27 min" },
                    { name: "Building Confidence Through Process", duration: "23 min" },
                    { name: "Journal Your Trades", duration: "19 min" },
                    { name: "Emotional Control Techniques", duration: "25 min" },
                ],
            },
            {
                title: "Module 5: Risk Management & Position Sizing",
                lessons: [
                    { name: "The 1% Rule Explained", duration: "22 min" },
                    { name: "Calculating Position Size", duration: "28 min" },
                    { name: "Stop Loss Placement Strategies", duration: "34 min" },
                    { name: "Risk-to-Reward Ratios", duration: "26 min" },
                    { name: "Managing Multiple Positions", duration: "31 min" },
                ],
            },
            {
                title: "Module 6: Practical Application & Live Analysis",
                lessons: [
                    { name: "Putting It All Together", duration: "36 min" },
                    { name: "Live Chart Analysis Session 1", duration: "52 min" },
                    { name: "Live Chart Analysis Session 2", duration: "48 min" },
                    { name: "Common Mistakes to Avoid", duration: "29 min" },
                    { name: "Your Trading Plan Template", duration: "24 min" },
                    { name: "Next Steps in Your Journey", duration: "18 min" },
                ],
            },
        ],
    },
    {
        id: "advanced-structures",
        title: "Advanced Market Structures",
        description: "Deep dive into complex market structures and institutional behavior patterns.",
        longDescription:
            "Take your UMC knowledge to the next level. Learn to identify and trade complex market structures used by institutional traders.",
        lessons: 45,
        hours: 26,
        rating: 4.9,
        reviews: 823,
        students: 1876,
        price: 599,
        originalPrice: 899,
        level: "Advanced",
        image: "/images/william-lifestyle.png",
        tag: "Best Seller",
        instructor: "William Harrison Jr.",
        whatYouLearn: [
            "Institutional flow",
            "Complex structures",
            "Multi-timeframe analysis",
            "Advanced entries",
            "Position management",
        ],
        curriculum: [
            {
                title: "Module 1: Institutional Analysis",
                lessons: [
                    { name: "Understanding Smart Money", duration: "55 min" },
                    { name: "Order Flow Dynamics", duration: "48 min" },
                    { name: "Liquidity Concepts", duration: "61 min" },
                ],
            },
        ],
    },
    {
        id: "live-sessions",
        title: "Live Market Analysis",
        description: "Join daily live sessions where William breaks down markets in real-time using UMC.",
        longDescription:
            "Get exclusive access to daily live market analysis sessions. Watch UMC methodology applied to real market conditions in real-time.",
        lessons: 120,
        hours: 80,
        rating: 4.9,
        reviews: 1567,
        students: 3421,
        price: 799,
        originalPrice: 1299,
        level: "All Levels",
        image: "/market-structure.jpg",
        tag: "Live Sessions",
        instructor: "William Harrison Jr.",
        whatYouLearn: [
            "Real-time analysis",
            "Live Q&A sessions",
            "Daily market breakdowns",
            "Community insights",
            "Trading psychology",
        ],
        curriculum: [
            {
                title: "Live Sessions",
                lessons: [
                    { name: "Daily Market Open", duration: "varies" },
                    { name: "Market Close Review", duration: "varies" },
                    { name: "Weekly Wrap-up", duration: "60 min" },
                ],
            },
        ],
    },
    {
        id: "masterclass",
        title: "Complete UMC Masterclass",
        description: "The complete package. All courses, all sessions, lifetime access to everything.",
        longDescription:
            "Get lifetime access to all UMC courses, live sessions, and future content. This is the complete educational package for serious traders.",
        lessons: 200,
        hours: 120,
        rating: 4.9,
        reviews: 892,
        students: 1543,
        price: 1499,
        originalPrice: 2499,
        level: "All Levels",
        image: "/masterclass-premium-trading-course-gold-dark-theme.jpg",
        tag: "Complete Package",
        instructor: "William Harrison Jr.",
        whatYouLearn: [
            "Complete UMC methodology",
            "All course content included",
            "Live session recordings",
            "Community access",
            "Personal support",
        ],
        curriculum: [
            {
                title: "All Modules Included",
                lessons: [
                    { name: "UMC Foundation Complete", duration: "18 hours" },
                    { name: "Advanced Structures Complete", duration: "26 hours" },
                    { name: "All Live Sessions", duration: "40+ hours" },
                ],
            },
        ],
    },
]
