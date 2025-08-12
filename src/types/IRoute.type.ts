import type { ReactElement } from "react";

export interface IRoute {
    path: string;
    title: string;
    permissions?: Array<string>;
    component: ReactElement;
    showInMenu?: boolean;
}