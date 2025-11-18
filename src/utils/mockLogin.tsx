// src/utils/mockServer.ts
if (import.meta.env.DEV) {
  type User = { id: number; first_name: string; last_name: string; email: string; role: string; password: string };
  const USERS: User[] = [
    { id: 1, first_name: "Juan", last_name: "Pérez", email: "juan@columat.com", role: "admin", password: "123456" },
    { id: 2, first_name: "Ana",  last_name: "López", email: "ana@columat.com",  role: "user",  password: "123456" },
  ];
  const originalFetch = window.fetch.bind(window);
  const ok = (data: any, init?: ResponseInit) => new Response(JSON.stringify(data), { status: 200, headers: { "Content-Type":"application/json" }, ...init });
  const err = (s=400,m="Error") => ok({ status:"error", message:m },{ status:s });
  const token = (id:number)=>`token-${id}`;
  const parse = (h:string|null)=> (h?.match(/^Bearer\s+token-(\d+)$/)?.[1] ? Number(RegExp.$1) : null);

  window.fetch = async (input: RequestInfo | URL, init: RequestInit = {}) => {
    const url = typeof input === "string" ? input : input.toString();
    const method = (init.method || "GET").toUpperCase();

    if (url.endsWith("/api/sessions/login") && method === "POST") {
      const { email, password } = JSON.parse(String(init.body || "{}"));
      const u = USERS.find(x => x.email === email && x.password === password);
      if (!u) return err(401, "Credenciales inválidas");
      const { password: _p, ...user } = u;
      return ok({ status:"success", payload:{ user, accessToken: token(u.id) } });
    }
    if (url.endsWith("/api/sessions/me") && method === "GET") {
      const h = init.headers instanceof Headers ? init.headers.get("Authorization") : (init.headers as any)?.Authorization ?? null;
      const id = parse(h); const u = id ? USERS.find(x=>x.id===id) : null;
      if (!u) return err(401, "No autorizado");
      const { password: _p, ...user } = u;
      return ok({ status:"success", payload:{ user } });
    }
    if (url.endsWith("/api/sessions/logout") && method === "POST") {
      return ok({ status:"success", payload:true });
    }
    return originalFetch(input, init);
  };
}
