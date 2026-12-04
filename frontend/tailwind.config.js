export default { content: ['./index.html','./src/**/*.{ts,tsx}'], theme: { extend: {
 colors: { void:'#0b0812', plum:{900:'#150f21',800:'#1d1530',700:'#2a1e45',600:'#3b2a60'}, ember:{DEFAULT:'#ff7a1a',dark:'#c9540a'}, gold:'#e0b04c', parch:'#e9e2d3' },
 borderRadius:{none:'0',DEFAULT:'0',sm:'0',md:'0',lg:'0',full:'0'}, fontFamily: { display:['"Press Start 2P"','monospace'], body:['VT323','monospace'] },
 keyframes:{ rise:{'0%':{transform:'translateY(0)',opacity:'0'},'20%':{opacity:'1'},'100%':{transform:'translateY(-160px)',opacity:'0'}}, pop:{'0%':{transform:'scale(.9)'},'50%':{transform:'scale(1.15)'},'100%':{transform:'scale(1)'}} },
 animation:{ rise:'rise 4s ease-in infinite', pop:'pop .35s ease-out' } } }, plugins: [] }
