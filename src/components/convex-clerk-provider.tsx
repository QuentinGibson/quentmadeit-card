'use client'

import React, {type ReactNode} from 'react'
import {ConvexQueryClient} from "@convex-dev/react-query";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import {ConvexReactClient} from 'convex/react'
import {ConvexProviderWithClerk} from 'convex/react-clerk'
import {ClerkProvider, useAuth} from '@clerk/nextjs'

if (!process.env.NEXT_PUBLIC_CONVEX_URL) {
    throw new Error('Missing NEXT_PUBLIC_CONVEX_URL in your .env file')
}

const convex = new ConvexReactClient(process.env.NEXT_PUBLIC_CONVEX_URL)

const convexQueryClient = new ConvexQueryClient(convex);
const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            queryKeyHashFn: convexQueryClient.hashFn(),
            queryFn: convexQueryClient.queryFn(),
        },
    },
});
convexQueryClient.connect(queryClient)

export default function ConvexClientProvider({children}: { children: ReactNode }) {
    return (
        <ClerkProvider>
            <ConvexProviderWithClerk client={convex} useAuth={useAuth}>
                <QueryClientProvider client={queryClient}>
                    {children}
                </QueryClientProvider>
            </ConvexProviderWithClerk>
        </ClerkProvider>

    )
}