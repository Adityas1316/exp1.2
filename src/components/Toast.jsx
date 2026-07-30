import "./Toast.css";

/** Small feedback banner. `kind`: "ok" | "error". Renders nothing if empty. */
export default function Toast({ message, kind = "ok" }) {
  if (!message) return null;
  return <div className={"toast toast-" + kind}>{message}</div>;
}
