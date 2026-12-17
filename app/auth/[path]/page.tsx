import { AuthView } from "@neondatabase/auth-ui";

export const dynamicParams = false;
export default async function AuthPage({ params }: { params: Promise<{ path: string }> }) {
  const { path } = await params;
  return (
    <main className="mx-auto flex min-h-[75vh] max-w-7xl items-center justify-center px-5 py-16">
      <section className="glass w-full max-w-md rounded-3xl p-6 md:p-9">
        <div className="mb-6 text-center"><div className="neon-text text-3xl">◈</div><h1 className="mt-2 text-2xl font-bold">Welcome to Worldcore</h1><p className="mt-2 text-sm text-slate-400">Your trusted marketplace starts here.</p></div>
        <AuthView path={path} />
      </section>
    </main>
  );
}
