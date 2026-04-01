import "./Greetings.css";

export default function Greeting({ name }) {
  return (
    <h1 className={`greeting ${name.toLowerCase()}`}>
      Hello, {name}!
    </h1>
  );
}