import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import GhootJedi from "./GhootJedi"
import "./ghoot.css"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <GhootJedi />
  </StrictMode>,
)
