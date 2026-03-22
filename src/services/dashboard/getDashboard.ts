import { response } from "../../utils";

export async function getDashboard({ set }: any) {
  set.status = 200;
  return response(null, "Successfull login", true);
}
