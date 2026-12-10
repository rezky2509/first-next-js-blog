import { NextResponse } from "next/server"

// This is a route handler or public api
export async function POST(request: Request) {
    console.log('Hello from route handler')
    console.log(request)
    return NextResponse.json({
        success:true
    })
}