QUIZ['colecoes'] = [
  { q: 'Qual a diferença entre `Collection` e `Collections`?',
    ops: ['`Collection` é classe com métodos static; `Collections` é a interface-raiz das coleções', 'São a mesma interface, e a segunda é apenas o nome antigo da primeira delas', '`Collection` é interface-raiz das coleções, e `Collections` é classe com métodos static', '`Collection` guarda vetores, e `Collections` guarda apenas objetos do tipo `String`'],
    c: 2, exp: '`Collection` (sem s) é a interface-raiz da hierarquia. `Collections` (com s) é uma classe utilitária com métodos static como `sort`, `reverse`, `shuffle`, `binarySearch`, `min`, `max` e `copy`. Para vetores existe `Arrays`.' },

  { q: 'Qual destas estruturas NÃO faz parte da hierarquia de `Collection`?',
    ops: ['`Queue`', '`Set`', '`List`', '`Map`'],
    c: 3, exp: '`Map` guarda pares chave e valor e tem hierarquia própria. `List`, `Set` e `Queue` estendem `Collection`.' },

  { q: 'Qual a saída?',
    code: 'List<Integer> n = new ArrayList<>(List.of(10, 20, 30, 1));\nn.remove(1);\nSystem.out.println(n);',
    ops: ['[10, 20, 30]', '[10, 30, 1]', '[20, 30, 1]', '[10, 20, 30, 1]'],
    c: 1, exp: 'Com argumento `int`, `remove(1)` remove pela posição 1 (o valor 20), sobrando [10, 30, 1]. Para remover o valor 1 seria `remove(Integer.valueOf(1))`.' },

  { q: 'Qual o resultado do código?',
    code: 'List<String> l = new ArrayList<>(List.of("a", "b", "c"));\nIterator<String> it = l.iterator();\nl.add("d");\nit.next();',
    ops: ['Retorna "a" normalmente, pois o iterador foi criado antes do `add`', 'Lança `ConcurrentModificationException` na chamada de `next()`', 'Lança `NoSuchElementException`, porque o `add` esvazia o iterador', 'Não compila, pois `add` não pode ser chamado depois de `iterator()`'],
    c: 1, exp: 'A lista foi alterada por um método dela mesma depois de criado o iterador. O iterador fica inválido e `next()` lança `ConcurrentModificationException`.' },

  { q: 'Qual a forma SEGURA de remover elementos de uma lista durante um laço?',
    ops: ['Chamar `lista.remove(x)` dentro do for-each', 'Chamar `lista.clear()` dentro do laço', 'Chamar `lista.add(x)` antes de cada `next()`', 'Usar `iterator.remove()` após `next()`'],
    c: 3, exp: '`iterator.remove()` remove o último elemento lido e mantém o iterador consistente. Alterar pela lista durante a iteração invalida o iterador.' },

  { q: 'Qual a saída?',
    code: 'String[] v = {"a", "b"};\nList<String> l = Arrays.asList(v);\nl.set(0, "X");\nl.add("c");',
    ops: ['Troca "a" por "X" e adiciona "c" ao final, ficando com 3 itens', 'Lança `UnsupportedOperationException` já no `set`, pois a lista é fixa', 'Troca "a" por "X" e depois o `add` lança `UnsupportedOperationException`', 'Não compila, pois `asList` devolve um vetor e `set` não existe nele'],
    c: 2, exp: '`Arrays.asList` tem tamanho fixo: o `set` é permitido (e escreve no vetor `v`), mas `add` e `remove` lançam `UnsupportedOperationException`.' },

  { q: 'Qual afirmação sobre `List.of("A", "B")` é correta?',
    ops: ['Aceita `set` mas não `add`', 'Aceita elementos `null`', 'Foi criada no Java 1.2', 'É imutável e não aceita `null`'],
    c: 3, exp: '`List.of` (Java 9+) devolve lista imutável: `add`, `remove` e `set` falham, e `null` lança `NullPointerException`. Quem aceita `set` e `null` é `Arrays.asList`.' },

  { q: 'Qual a saída?',
    code: 'Stack<String> p = new Stack<>();\np.push("A"); p.push("B"); p.push("C");\np.pop();\nSystem.out.println(p.peek() + " " + p.search("A"));',
    ops: ['C 3', 'B 2', 'B 1', 'A 2'],
    c: 1, exp: 'Depois do `pop`, a pilha é [A, B] com B no topo. `peek()` devolve B. `search("A")` conta a distância a partir do topo (começando em 1): B está a 1, A está a 2.' },

  { q: 'Numa `Queue` vazia, o que fazem `remove()` e `poll()`?',
    ops: ['Os dois devolvem `null`', 'Os dois lançam `NoSuchElementException`', '`remove()` devolve `null` e `poll()` lança exceção', '`remove()` lança exceção e `poll()` devolve `null`'],
    c: 3, exp: 'Em fila com elementos são iguais. Em fila vazia, `remove()` lança `NoSuchElementException` e `poll()` devolve `null`.' },

  { q: 'Qual a saída?',
    code: 'PriorityQueue<Integer> f = new PriorityQueue<>();\nf.add(30); f.add(10); f.add(50); f.add(20); f.add(40);\nSystem.out.println(f.poll() + " " + f.poll() + " " + f.peek());',
    ops: ['10 20 30', '50 40 30', '30 10 50', '10 20 50'],
    c: 0, exp: 'A `PriorityQueue` entrega primeiro o menor (ordem natural): poll dá 10, depois 20, e `peek` mostra o próximo, 30. Só o `println(fila)` mostraria a ordem interna do heap.' },

  { q: 'Inserindo Dog(2), Dog(1), Dog(3), Dog(5), Dog(4) nesta ordem (Dog é `Comparable` por tamanho), qual Set imprime Dog(2) Dog(1) Dog(3) Dog(5) Dog(4)?',
    ops: ['`TreeSet`', '`HashSet`', '`LinkedHashSet`', 'Nenhum deles'],
    c: 2, exp: '`LinkedHashSet` preserva a ordem de inserção. `TreeSet` imprimiria 1 2 3 4 5 e `HashSet` não garante ordem.' },

  { q: 'O que acontece ao adicionar um objeto que não é `Comparable` num `TreeSet` sem passar `Comparator`?',
    ops: ['Fica no início do conjunto, antes dos elementos comparáveis', 'É ignorado em silêncio e o conjunto continua sem alterações', 'Lança `ClassCastException` em tempo de execução, no `add`', 'Dá erro de compilação, pois o tipo não implementa `Comparable`'],
    c: 2, exp: 'O `TreeSet` precisa comparar os elementos. Sem `Comparable` nem `Comparator`, o `add` lança `ClassCastException`.' },

  { q: 'Qual a saída?',
    code: 'Map<String, Integer> m = new HashMap<>();\nm.put("a", 1);\nm.put("b", 2);\nm.put("a", 3);\nm.replace("z", 9);\nSystem.out.println(m.size() + " " + m.get("a") + " " + m.get("z"));',
    ops: ['3 3 9', '2 1 null', '2 3 null', '3 1 9'],
    c: 2, exp: '`put("a", 3)` substitui o valor da chave existente (não cria par novo). `replace("z", 9)` não faz nada porque a chave não existe. Resultado: tamanho 2, "a" vale 3 e "z" dá `null`.' },

  { q: 'Qual a forma de percorrer um `Map` obtendo chave e valor sem buscar de novo no mapa?',
    ops: ['`for (K k : map.keySet())` com `map.get(k)`', '`for (V v : map.values())`', '`for (Map.Entry<K,V> e : map.entrySet())`', '`for (K k : map)`'],
    c: 2, exp: '`entrySet()` entrega os pares (`Map.Entry`) com `getKey()` e `getValue()`. `Map` não é `Iterable`, então o último nem compila.' },

  { q: 'Dadas as contas (266 Marco), (290 Pedro), (19 Pedro), (101 Andre), qual ordenação produz Andre 101, Marco 266, Pedro 19, Pedro 290?',
    ops: ['`comparing(Conta::getNome)`', '`comparing(Conta::getNum)`', '`comparing(Conta::getNum).thenComparing(Conta::getNome)`', '`comparing(Conta::getNome).thenComparing(Conta::getNum)`'],
    c: 3, exp: 'Primeiro por nome e, em empate, por número. Só por nome o sort estável deixaria Pedro 290 antes de Pedro 19.' },

  { q: 'Qual a diferença entre `Comparable` e `Comparator`?',
    ops: ['`Comparable` ordena só números e `Comparator` ordena só os textos de uma lista', '`Comparable` compara dois objetos externos (`compare`), e `Comparator` é implementado pela própria classe', 'Ambos têm o método `compareTo`, só que ficam em pacotes diferentes do Java', '`Comparable` dá a ordem natural (`compareTo`) e `Comparator` dá ordens externas (`compare`)'],
    c: 3, exp: '`Comparable<T>` tem `compareTo(T o)` e dá uma única ordem natural. `Comparator<T>` tem `compare(T o1, T o2)` e permite várias ordens sem mexer na classe.' },

  { q: 'Qual a diferença entre `ArrayList` e `Vector`?',
    ops: ['`ArrayList` aceita elementos duplicados e o `Vector` rejeita qualquer repetição', '`Vector` guarda só primitivos e `ArrayList` guarda apenas objetos', '`Vector` é sincronizado e mais lento, e `ArrayList` não é sincronizado e é mais rápido', '`ArrayList` é sincronizado e o `Vector` não é sincronizado'],
    c: 2, exp: 'Ambos são listas baseadas em vetor que crescem sozinhas. O `Vector` é sincronizado (seguro para threads, mais lento); o `ArrayList` não é.' },

  { q: 'Qual o resultado de `Collections.binarySearch` numa lista NÃO ordenada?',
    ops: ['Lança `IllegalArgumentException`, pois a lista precisa estar ordenada', 'Ordena a lista automaticamente e depois faz a busca binária', 'O resultado é indefinido: pode não achar um elemento existente', 'Devolve sempre `-1`, indicando que a lista não está ordenada'],
    c: 2, exp: 'A busca binária só funciona em lista já ordenada. Em lista desordenada o resultado não é confiável, e o método não ordena nada por conta própria.' }
];

CARDS.push(
  { m: 'colecoes', f: 'O que é uma coleção em Java?', v: 'Um objeto que mantém referências a outros objetos. Vive em `java.util` e só guarda objetos (primitivos viram wrappers por autoboxing).' },
  { m: 'colecoes', f: '`Collection` x `Collections` x `Arrays`', v: '`Collection`: interface-raiz. `Collections`: métodos static para coleções (sort, reverse, shuffle, min, max, copy). `Arrays`: métodos static para vetores.' },
  { m: 'colecoes', f: '`Map` estende `Collection`?', v: 'Não. `Map` guarda pares chave e valor e tem hierarquia própria. List, Set e Queue é que estendem `Collection`.' },
  { m: 'colecoes', f: 'Quais são as implementações de `List`?', v: '`ArrayList`, `LinkedList` e `Vector` (e `Stack`, que estende `Vector`).' },
  { m: 'colecoes', f: 'Métodos da classe `Arrays`', v: '`sort`, `binarySearch`, `equals` (compara conteúdo), `fill`, `toString`. Para copiar vetor: `System.arraycopy` ou `Arrays.copyOf`.' },
  { m: 'colecoes', f: 'O que `Arrays.binarySearch` devolve quando não acha o valor?', v: 'Um número negativo: `-(ponto de inserção) - 1`. Por isso se testa `>= 0` para saber se achou. O vetor precisa estar ordenado.' },
  { m: 'colecoes', f: '`list.set(i, e)` devolve o quê?', v: 'O elemento antigo da posição `i` (que foi substituído).' },
  { m: 'colecoes', f: 'Em `List<Integer>`, qual a diferença entre `remove(1)` e `remove(Integer.valueOf(1))`?', v: '`remove(1)` remove pela posição 1. `remove(Integer.valueOf(1))` remove o objeto de valor 1 (a primeira ocorrência).' },
  { m: 'colecoes', f: '`clone()` de `ArrayList` faz que tipo de cópia?', v: 'Rasa: a lista nova é outra, mas aponta para os mesmos objetos elementos.' },
  { m: 'colecoes', f: 'Os 3 métodos de `Iterator`', v: '`hasNext()`, `next()`, `remove()`. O `remove` apaga o último lido e só pode ser chamado uma vez após cada `next()`.' },
  { m: 'colecoes', f: 'Quando ocorre `ConcurrentModificationException`?', v: 'Quando a coleção é alterada por um método dela (`add`, `remove`) depois de criado o iterador (ou durante um for-each) e o iterador é usado. `iterator.remove()` é seguro.' },
  { m: 'colecoes', f: 'O que é `ListIterator` e o que ele tem a mais que `Iterator`?', v: 'Iterador bidirecional de `List`: `hasPrevious()`, `previous()`, `set(e)` e `add(e)`, além de `hasNext`, `next` e `remove`.' },
  { m: 'colecoes', f: '`Arrays.asList(v)`: o que permite e o que lança exceção?', v: 'Permite `set` (escreve no vetor) e aceita `null`. `add` e `remove` lançam `UnsupportedOperationException`.' },
  { m: 'colecoes', f: '`List.of(...)`: características', v: 'Java 9+. Imutável: `add`, `remove` e `set` lançam `UnsupportedOperationException`. Não aceita `null` (`NullPointerException`).' },
  { m: 'colecoes', f: '`toArray()` x `toArray(new String[0])`', v: '`toArray()` devolve `Object[]` (um cast para `String[]` dá `ClassCastException`). `toArray(new String[0])` devolve `String[]` já com o tipo certo.' },
  { m: 'colecoes', f: 'Vector x ArrayList', v: '`Vector` é sincronizado (mais lento, seguro para threads). `ArrayList` não é sincronizado (mais rápido).' },
  { m: 'colecoes', f: '`capacity()` x `size()` num `Vector`', v: '`size()` = quantos elementos há. `capacity()` = quantos cabem antes de crescer (inicial 10).' },
  { m: 'colecoes', f: 'Métodos de `Stack` e quem ela estende', v: 'Estende `Vector`. `push` (põe no topo), `pop` (tira do topo), `peek` (olha o topo), `empty`, `search` (distância do topo, começa em 1).' },
  { m: 'colecoes', f: '`remove()` x `poll()` em `Queue`', v: 'Iguais com a fila com elementos. Fila vazia: `remove()` lança `NoSuchElementException`; `poll()` devolve `null`.' },
  { m: 'colecoes', f: '`peek()` e `offer()` em `Queue`', v: '`peek()` lê o início sem remover (null se vazia). `offer(e)` insere (devolve `false` se não couber, em vez de exceção).' },
  { m: 'colecoes', f: 'Como a `PriorityQueue` ordena? Quem sai primeiro?', v: 'Pela ordem natural (`Comparable`) ou por um `Comparator`. Sai primeiro o de maior prioridade (por padrão o menor valor). `println` mostra a ordem interna do heap, só o `poll` sai em ordem.' },
  { m: 'colecoes', f: 'HashSet x LinkedHashSet x TreeSet', v: '`HashSet`: sem ordem garantida. `LinkedHashSet`: ordem de inserção. `TreeSet`: ordenado (exige `Comparable` ou `Comparator`).' },
  { m: 'colecoes', f: 'O que `put` faz com uma chave que já existe no `Map`?', v: 'Substitui o valor (e devolve o antigo). Não cria par novo nem lança erro.' },
  { m: 'colecoes', f: '`replace(k, v)` no `Map`', v: 'Troca o valor só se a chave já estiver mapeada; se não existe, nada acontece (ao contrário de `put`).' },
  { m: 'colecoes', f: 'Formas de percorrer um `Map`', v: '`entrySet()` (pares `Map.Entry` com `getKey`/`getValue`), `keySet()` (+ `get`), `values()`, ou `Iterator` sobre `entrySet().iterator()`.' },
  { m: 'colecoes', f: '`Comparable` x `Comparator`', v: '`Comparable`: a classe implementa `compareTo(T o)`, define a ordem natural. `Comparator`: classe externa (ou lambda) com `compare(T a, T b)`, define outras ordens.' },
  { m: 'colecoes', f: 'O que `compare` / `compareTo` devolvem?', v: 'Negativo se o primeiro é menor, zero se iguais, positivo se o primeiro é maior.' },
  { m: 'colecoes', f: 'Como ordenar contas por nome e, em empate, por número?', v: '```contas.sort(Comparator.comparing(Conta::getNome).thenComparing(Conta::getNum));```' }
);
