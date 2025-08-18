import { Insertable } from "kysely";
import { db } from "../db/database"
import { Workspace } from "../db/types";



export const ownerOfWorkspace = async (userId: string) => {
  const res = db 
    .selectFrom("workspace")
    .selectAll()
    .where("workspace.adminId" , "=" , userId)
    .executeTakeFirst()
  return res;
}

export const getOneWorkspace = async (name: string , userId: string) => {
  const res = db
    .selectFrom("workspace")
    .selectAll()
    .where("workspace.name", "=", name)
    .where("workspace.adminId", "=", userId)
    .executeTakeFirst();
  return res;
}

export const createWorkspace = async (data: Insertable<Workspace>) => {
  const res = db
    .insertInto("workspace")
    .values(data)
    .returning([
      "id",
      "name",
      "description",
      "address",
      "city",
      "phone", 
      "adminId",
      "createdAt",
      "updatedAt",
    ])
    .executeTakeFirst();
  return res;
}