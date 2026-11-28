import { appRoot } from "@prisma/composer";
import { rawPostgres, variable } from "@prisma/composer-prisma-cloud";
import webService from "./src/service.ts";

export default appRoot("prisma-fileshare-demo", ({ provision }) => {
  const db = provision(rawPostgres({ name: "database" }));
  const deletePassword = provision(variable.secret({ name: "DELETE_PASSWORD" }));
  provision(webService, { deps: { db }, input: { deletePassword } });
});
