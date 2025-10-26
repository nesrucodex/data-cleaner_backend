import { StatusCodes } from "http-status-codes";
import { dmsPrisma, entitiesPrisma } from "../config/db";
import APIResponseWriter from "../utils/apiResponseWriter";
import expressAsyncWrapper from "../utils/asyncHandler";
import { format, formatDuration, intervalToDuration } from "date-fns";

export const checkHealthController = expressAsyncWrapper(async (_, res) => {
  const start = Date.now();
  let dmsOk = false;
  let entitiesOk = false;
  let dmsError: string | null = null;
  let entitiesError: string | null = null;

  try { await dmsPrisma.$queryRaw`SELECT 1`; dmsOk = true; } catch (e: any) { dmsError = e?.message || 'unreachable'; }
  try { await entitiesPrisma.$queryRaw`SELECT 1`; entitiesOk = true; } catch (e: any) { entitiesError = e?.message || 'unreachable'; }

  const latency = Date.now() - start;

  const uptimeSeconds = Math.floor(process.uptime());
  const duration = intervalToDuration({ start: 0, end: uptimeSeconds * 1000 });

  return APIResponseWriter({
    res,
    success: true,
    message: "OK",
    statusCode: StatusCodes.OK,
    data: {
      timestamp: format(new Date(), "yyyy-MM-dd HH:mm:ss"),
      uptime: formatDuration(duration),
      latency: `${latency}ms`,
      services: {
        dms_db: dmsOk ? 'up' : 'down',
        entities_db: entitiesOk ? 'up' : 'down',
      },
      errors: {
        dms_db: dmsError,
        entities_db: entitiesError,
      }
    },
  });
});
