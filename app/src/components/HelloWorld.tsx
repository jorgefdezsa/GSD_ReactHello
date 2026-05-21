type HelloWorldProps = {
  message?: string;
};

export default function HelloWorld({ message = 'Hello World' }: HelloWorldProps) {
  return (
    <section className="hello-world-card">
      <h1>{message}</h1>
      <p>Welcome to the starter app built with React, Vite, and TypeScript.</p>
    </section>
  );
}
