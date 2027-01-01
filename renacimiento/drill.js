demo.f[1].units.slice(0,4).forEach(u=>u.hex=b)
demo.h[b].owner=1
demo.h[b].terrain='Bosque'
demo=simulate(demo,0,'assault',{unit:demo.f[0].units[0].id,hex:b})
demo=simulate(demo,null,'closeTurn',{turn:demo.turn})
demo.drill=b
