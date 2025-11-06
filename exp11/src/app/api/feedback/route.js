import connectDB from "@/lib/mongodb";
import Feedback from "@/models/Feedback";

export async function GET() {
  await connectDB;
  const feedbacks = await Feedback.find().sort({ createdAt: -1 });
  return Response.json(feedbacks);
}

export async function POST(request) {
  await connectDB;
  const data = await request.json();

  if (!data.name || !data.comment) {
    return Response.json({ error: "All fields are required" }, { status: 400 });
  }

  const newFeedback = await Feedback.create({
    name: data.name,
    comment: data.comment,
  });

  return Response.json(newFeedback);
}
