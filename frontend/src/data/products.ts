import type { Product } from '../types'
const p = (id: string, name: string, category: Product['category'], rarity: Product['rarity'], price: number, stock: number, popularity: number, description: string, [ataque, defesa, velocidade, magia, nivel]: number[]): Product =>
  ({ id, name, category, rarity, price, stock, popularity, description, image: '', stats: { ataque, defesa, velocidade, magia, nivel } })
export const PRODUCTS: Product[] = [
  p('1','Espada do Dragão','espadas','lendario',1800,2,98,'Forjada com escamas de um dragão ancião. A lâmina ainda esquenta ao amanhecer.',[92,20,60,45,30]),
  p('2','Lâmina Sombria','espadas','epico',950,5,87,'Aço escurecido em sombras de lua nova. Corta antes que o inimigo perceba.',[78,10,85,60,22]),
  p('3','Machado do Bárbaro','machados','raro',420,9,70,'Pesado, brutal e honesto. Cabo de carvalho, cabeça de ferro das montanhas.',[70,8,35,0,14]),
  p('4','Armadura do Guardião','armaduras','epico',1250,3,76,'Placas sobrepostas, seladas com runas de proteção. Feita para quem segura a linha.',[5,88,25,30,24]),
  p('5','Elmo do Rei','capacetes','lendario',1500,1,92,'Coroa e elmo num só. Dizem que sussurra estratégias de guerra.',[10,70,40,55,28]),
  p('6','Poção de Vida','pocoes','comum',35,120,95,'Restaura vitalidade em segundos. Gosto de ervas e um pouco de fogo.',[0,0,0,40,1]),
  p('7','Escudo Ancestral','escudos','raro',560,6,64,'Relíquia de um reino esquecido, ainda marcada por batalhas antigas.',[12,76,20,18,16]),
  p('8','Arco Élfico','arcos','incomum',300,10,68,'Leve, silencioso e certeiro. Madeira trançada à mão nas florestas do norte.',[55,5,90,25,10]),
  p('9','Adaga de Ferro','espadas','comum',90,40,50,'A primeira lâmina de todo aventureiro. Simples, afiada, confiável.',[25,2,80,0,3]),
  p('10','Cota de Malha','armaduras','incomum',380,12,58,'Milhares de anéis de aço unidos um a um. Leve o bastante para correr.',[2,52,55,0,9]),
]
