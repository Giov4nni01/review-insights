export async function POST(request) {
  let data;

  try {
    data = await request.json();
  } catch {
    return Response.json({ message: "Invalid JSON." }, { status: 400 });
  }

  if (typeof data?.review !== "string" || !data.review.trim()) {
    return Response.json(
      { message: "Please enter a non-empty review." },
      { status: 400 },
    );
  }

  return Response.json({ success: true, message: "Review received" });
}
