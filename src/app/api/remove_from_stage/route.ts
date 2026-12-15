import {
  Controller,
  RemoveFromStageParams,
  getSessionFromReq,
} from "@/lib/controller";

// TODO: validate request with Zod

export async function POST(req: Request) {
  try {
    const controller = new Controller();
    const session = getSessionFromReq(req);
    const reqBody = await req.json();
    await controller.removeFromStage(session, reqBody as RemoveFromStageParams);

    return Response.json({});
  } catch (err) {
    if (err instanceof Error) {
      return new Response(err.message, { status: 500 });
    }

    return new Response(null, { status: 500 });
  }
}
