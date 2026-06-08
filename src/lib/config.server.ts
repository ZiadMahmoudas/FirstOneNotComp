// import process from "node:process";

export function getServerConfig() {
  return {
    nodeEnv: import.meta.env.MODE,
  };
}