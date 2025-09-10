'use client'

import { Authenticated, Unauthenticated, AuthLoading } from 'convex/react'
import {type ReactNode} from "react";

export default function Home({children}: {children: ReactNode}) {
    return (
        <>
            <Authenticated>
                {children}
            </Authenticated>
            <Unauthenticated>
                <div className={"justify-center flex items-center"}>Unauthenticated</div>
            </Unauthenticated>
            <AuthLoading>
                <p>Still loading</p>
            </AuthLoading>
        </>
    )
}