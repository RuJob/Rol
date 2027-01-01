create schema trywin_arbiter;
revoke all on schema trywin_arbiter from public,anon,authenticated;
create function trywin_arbiter.read_case(ticket uuid) returns jsonb
language sql stable security invoker set search_path='' as $$
 select b#>'{review,brief}' from public.trywin_games g
 cross join lateral jsonb_array_elements(g.state->'fronts') b
 where b#>>'{review,code}'=ticket::text and b#>'{review,proposal}' is null
$$;
create function trywin_arbiter.propose(ticket uuid,p jsonb) returns boolean
language plpgsql security invoker set search_path='' as $$
declare gid uuid; rev bigint; pos text; sides jsonb; side jsonb; grades jsonb;
begin
 select g.id,g.revision,(idx-1)::text,b->'sides' into gid,rev,pos,sides
 from public.trywin_games g cross join lateral jsonb_array_elements(g.state->'fronts') with ordinality q(b,idx)
 where b#>>'{review,code}'=ticket::text and b#>'{review,proposal}' is null;
 if not found then return false; end if;
 if (jsonb_typeof(p)='object' and jsonb_typeof(p->'grades')='object' and
 jsonb_typeof(p->'finish')='boolean' and jsonb_typeof(p->'reason')='string'
 and length(btrim(p->>'reason')) between 1 and 800 and jsonb_typeof(p->'bulletin')='string'
 and length(p->>'bulletin')<=450 and p-array['grades','reason','bulletin','finish']='{}'::jsonb) is not true then return false; end if;
 grades:=p->'grades';
 for side in select value from jsonb_array_elements(sides) loop
 if (jsonb_typeof(grades->(side->>'i'))='number' and grades->>(side->>'i') ~ '^([0-9]|10)$') is not true then return false; end if;
 grades:=grades-(side->>'i');
 end loop;
 if grades<>'{}'::jsonb then return false; end if;
 update public.trywin_games set state=jsonb_set(state,array['fronts',pos,'review','proposal'],p),revision=revision+1 where id=gid and revision=rev;
 return found;
end $$;
revoke all on all functions in schema trywin_arbiter from public,anon,authenticated;
