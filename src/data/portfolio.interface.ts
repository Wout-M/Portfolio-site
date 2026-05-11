import type { ReactNode } from "react";

export interface Link {
    readonly icon: ReactNode;
    readonly url: string;
}

export interface Project {
    readonly name: string;
    readonly img: string;
    readonly description: string;
    readonly technologies: string[];
    readonly link: string;
    readonly github: string;
}