import { NextRequest, NextResponse } from "next/server"


const getUserFromCookie =(cookies: any)=> {
  const user = cookies.get("userCookie")?.value
  
  if (!user) return null

  return JSON.parse(user)
}

export const middleware =async(request: NextRequest)=>{
    const user =await getUserFromCookie(request.cookies)
    if (!user) {
        return NextResponse.redirect(new URL("/", request.url))
    }
}