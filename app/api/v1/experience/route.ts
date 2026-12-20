import { apiResponse } from "@/lib/api";
import { deploys } from "@/data/profile";

export function GET() {
  return apiResponse(deploys);
}

// Se genera al compilar como fichero estático (output: "export").
export const dynamic = "force-static";
