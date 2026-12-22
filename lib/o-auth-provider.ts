// This is to make reduce boiler plate
// so incase any other social provider is available, 
// we can just modify here

import { ComponentProps, ElementType } from "react";

import { GitHubIcon } from "@/components/ui/svg-auth";

// This are the "list" of the supported social provider
export const SUPPORTED_OAUTH_PROVIDERS = ['github'] as const

export type SupportedOAuthProvider = (typeof SUPPORTED_OAUTH_PROVIDERS)[number]

export const SUPPORTED_OAUTH_PROVIDERS_DETAILS: 
Record<SupportedOAuthProvider,
{
    name: string; Icon: ElementType<ComponentProps<"svg">>}> = {
    github:{
        name:"Github",
        Icon: GitHubIcon
    }
}