import type { GreeterProps } from "./GreeterProps";

function Greeter({first, last}: GreeterProps) {
  return <h1>Hello, {first} {last}</h1>;
}

export default Greeter