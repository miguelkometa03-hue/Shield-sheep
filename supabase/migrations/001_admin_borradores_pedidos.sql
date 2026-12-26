-- Ya aplicada en el proyecto. Se guarda como referencia.
create table public.admins (user_id uuid primary key references auth.users(id) on delete cascade);
alter table public.admins enable row level security;
create policy "cada quien ve si es admin" on public.admins for select to authenticated using (user_id = (select auth.uid()));
grant select on public.admins to authenticated;

create table public.borradores (
  id int primary key check (id = 1),
  productos jsonb not null,
  ajustes jsonb not null,
  actualizado timestamptz not null default now()
);
alter table public.borradores enable row level security;
create policy "solo admin" on public.borradores for all to authenticated
  using (exists (select 1 from public.admins a where a.user_id = (select auth.uid())))
  with check (exists (select 1 from public.admins a where a.user_id = (select auth.uid())));
grant select, insert, update, delete on public.borradores to authenticated;

create table public.pedidos (
  id bigint generated always as identity primary key,
  creado timestamptz not null default now(),
  tipo text not null check (tipo in ('carrito','personalizado')),
  cliente text check (char_length(cliente) <= 80),
  detalle text not null check (char_length(detalle) between 1 and 2000),
  total integer check (total between 0 and 100000000),
  estado text not null default 'nuevo' check (estado in ('nuevo','atendido'))
);
alter table public.pedidos enable row level security;
create policy "cualquiera crea un pedido" on public.pedidos for insert to anon, authenticated with check (estado = 'nuevo');
create policy "admin lee pedidos" on public.pedidos for select to authenticated using (exists (select 1 from public.admins a where a.user_id = (select auth.uid())));
create policy "admin actualiza pedidos" on public.pedidos for update to authenticated using (exists (select 1 from public.admins a where a.user_id = (select auth.uid())));
grant insert on public.pedidos to anon, authenticated;
grant select, update on public.pedidos to authenticated;
