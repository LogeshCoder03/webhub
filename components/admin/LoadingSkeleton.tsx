"use client"
import { motion, useReducedMotion } from "motion/react";


const Bone=({ className = "" }:{className:string})=> {
    const reduce = useReducedMotion();
    return (
        <motion.span
            aria-hidden
    className={`block bg-size:[200%_100%] bg-linear-to-r from-muted via-muted-foreground/20 to-muted ${className}`}
    animate={reduce ? undefined : { backgroundPosition: ["200% 0", "-200% 0"] }}
    transition={{ duration: 1.8, ease: "linear", repeat: Infinity }}
    />
);
}

const GRID = "grid grid-cols-[2.5rem_2fr_1.5fr_1fr_1fr_2rem] items-center gap-4";

const NAME_W = ["w-32", "w-40", "w-28", "w-36", "w-44", "w-32", "w-36", "w-28"];
const SUB_W = ["w-20", "w-24", "w-16", "w-28"];
const COL_W = ["w-28", "w-24", "w-32", "w-20"];

const HeaderRow=()=> {
    return (
        <div className={`${GRID} border-b border-border px-4 py-3`}>
    <Bone className="size-4 rounded-sm" />
    <Bone className="h-3 w-16 rounded-sm" />
    <Bone className="h-3 w-20 rounded-sm" />
    <Bone className="h-3 w-14 rounded-sm" />
    <Bone className="h-3 w-14 rounded-sm" />
        <span />
        </div>
);
}

const BodyRow=({ i }:{i:number})=> {
    return (
        <div className={`${GRID} border-b border-border/60 px-4 py-4 last:border-0`}>
    <Bone className="size-4 rounded-sm" />
        {/* avatar + two text lines */}
        <div className="flex items-center gap-3">
    <Bone className="size-9 shrink-0 rounded-full" />
    <div className="space-y-2">
    <Bone className={`h-3.5 rounded-sm ${NAME_W[i % NAME_W.length]}`} />
    <Bone className={`h-3 rounded-sm ${SUB_W[i % SUB_W.length]}`} />
    </div>
    </div>
    <Bone className={`h-3.5 rounded-sm ${COL_W[i % COL_W.length]}`} />
    {/* status pill */}
    <Bone className="h-6 w-20 rounded-full" />
    <Bone className="h-3.5 w-16 rounded-sm" />
        {/* row action (kebab) */}
        <Bone className="size-6 rounded-md" />
        </div>
);
}

 const LoadingSkeleton=({ rows = 8 }:{rows:number})=> {
    return (
        <div
            role="status"
    aria-busy="true"
    aria-live="polite"
    className="min-h-screen bg-background p-6 text-foreground md:p-10"
    >
    <span className="sr-only">Loading table…</span>

    <div className="mx-auto max-w-5xl">
        {/* Page header: title on the left, search + create on the right */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
    <div className="space-y-2">
    <Bone className="h-7 w-48 rounded-md" />
    <Bone className="h-3.5 w-64 rounded-sm" />
        </div>

        <div className="flex items-center gap-3">
    <Bone className="h-10 w-full rounded-lg sm:w-64" /> {/* search */}
        <Bone className="h-10 w-28 shrink-0 rounded-lg" /> {/* create button */}
        </div>
        </div>

    {/* Table card */}
    <div className="overflow-hidden rounded-xl border border-border bg-card text-card-foreground">
        <HeaderRow />
        {Array.from({ length: rows }, (_, i) => (
                <BodyRow key={i} i={i} />
))}
    </div>

    {/* Footer: "showing x of y" + previous / next */}
    <div className="mt-4 flex items-center justify-between">
    <Bone className="h-3.5 w-40 rounded-sm" />
    <div className="flex items-center gap-2">
    <Bone className="h-9 w-24 rounded-lg" /> {/* previous */}
        <Bone className="h-9 w-24 rounded-lg" /> {/* next */}
        </div>
        </div>
        </div>
        </div>
);
}

export default LoadingSkeleton