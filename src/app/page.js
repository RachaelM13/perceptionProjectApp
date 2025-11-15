// app/page.js
import Chat from "./components/Chat";

export default function Page() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-4">
      <h1 className="text-3xl font-bold mb-6"></h1>
      <div className="w-full max-w-2xl">
        <Chat />
      </div>
    </main>
  );
}
