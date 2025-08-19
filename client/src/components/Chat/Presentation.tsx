export default function Presentation({ children }: { children: React.ReactNode }) {

  return (
    <main className="flex h-full flex-col overflow-y-auto" role="main">
            {children}
    </main>
  );
}
