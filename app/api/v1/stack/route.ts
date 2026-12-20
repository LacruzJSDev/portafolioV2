import { apiResponse } from "@/lib/api";
import { dependencies } from "@/data/profile";

export function GET() {
  return apiResponse(dependencies);
}

// Se genera al compilar como fichero estático (output: "export").
export const dynamic = "force-static";
