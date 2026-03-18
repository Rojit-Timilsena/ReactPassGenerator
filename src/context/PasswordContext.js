import { createContext } from "react";

export const PasswordContext = createContext({
    password : "",
    setPassword: () => {},
    length : 18,
});