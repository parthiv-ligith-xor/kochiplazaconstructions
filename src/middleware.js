import { NextResponse } from "next/server";

const CANONICAL_HOST = "www.kochiplaza.in";
const REDIRECT_HOSTS = new Set(["kochiplaza.in", "www.kochiplaza.in"]);

export function middleware(request) {
  const url = request.nextUrl.clone();
  const host = (request.headers.get("host") || url.host).split(":")[0].toLowerCase();
  const forwardedProtocol = request.headers.get("x-forwarded-proto");
  const protocol = forwardedProtocol || url.protocol.replace(":", "");

  if (
    REDIRECT_HOSTS.has(host) &&
    (host !== CANONICAL_HOST || protocol !== "https")
  ) {
    url.protocol = "https:";
    url.host = CANONICAL_HOST;
    return NextResponse.redirect(url, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
