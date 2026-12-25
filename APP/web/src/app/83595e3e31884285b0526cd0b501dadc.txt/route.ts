// Public IndexNow proof for the marketing domain only. This deployment also
// serves client domains, so a shared static file would verify other hosts.
export function GET(request: Request) {
  if (request.headers.get("host") !== "finacalleos.com") {
    return new Response(null, { status: 404 });
  }
  return new Response("83595e3e31884285b0526cd0b501dadc", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
