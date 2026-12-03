QUIZ['streams'] = [
  { q: 'O que o código imprime?',
    code: 'Stream.of(1, 2, 3).filter(n -> {\n    System.out.println("T" + n);\n    return n > 1;\n});',
    ops: ['T1 T2 T3', 'T2 T3', 'Nada', 'Erro de compilação'],
    c: 2, exp: '`filter` é operação intermediária, portanto lazy. Sem uma operação terminal (`collect`, `forEach`, `count`...), o pipeline nunca executa e nada é impresso.' },

  { q: 'Qual interface funcional representa "testar uma condição" e qual o nome do método?',
    ops: ['`Function<T,R>` com `R apply(T t)`', '`Predicate<T>` com `boolean test(T t)`', '`Consumer<T>` com `void accept(T t)`', '`Supplier<T>` com `T get()`'],
    c: 1, exp: '`Predicate<T>` responde sim ou não: `boolean test(T t)`, usado no `filter`. `Function` transforma, `Consumer` age sem devolver, `Supplier` entrega sem receber.' },

  { q: 'Quantas vezes aparece "P" na saída?',
    code: 'static String padrao() { System.out.println("P"); return "x"; }\n// ...\nOptional<String> o = Optional.of("Ana");\no.orElse(padrao());\no.orElseGet(() -> padrao());',
    ops: ['Zero vezes', 'Duas vezes', 'Uma vez, vinda do `orElse`', 'Uma vez, vinda do `orElseGet`'],
    c: 2, exp: 'O argumento de `orElse` é avaliado antes da chamada, mesmo com o Optional preenchido (eager), então imprime "P". O `orElseGet` só chama o Supplier se o Optional estiver vazio, e aqui não está.' },

  { q: 'O que acontece com `Optional.of(null)`?',
    ops: ['Retorna um Optional vazio', 'Lança `NullPointerException`', 'Retorna `null`', 'Lança `NoSuchElementException`'],
    c: 1, exp: '`Optional.of` não aceita null e lança `NullPointerException`. Para valor possivelmente nulo use `Optional.ofNullable` (que devolve vazio) ou `Optional.empty()`.' },

  { q: 'Qual o tipo de retorno de `lista.stream().filter(...).findFirst()`?',
    ops: ['O tipo do elemento, ou `null` se não achar', '`boolean`', '`Stream<T>` com um elemento', '`Optional<T>`'],
    c: 3, exp: '`findFirst` é terminal e devolve `Optional<T>`, porque pode não existir elemento. Isso torna a ausência explícita em vez de devolver `null`.' },

  { q: 'O que ocorre ao reutilizar um stream depois de uma operação terminal?',
    code: 'Stream<Integer> s = List.of(1, 2, 3).stream();\ns.forEach(System.out::println);\ns.filter(n -> n < 3);',
    ops: ['Lança `IllegalStateException`', 'Funciona e filtra os elementos', 'Lança `NullPointerException`', 'Não compila'],
    c: 0, exp: 'O stream é consumido pela terminal `forEach`. Usá-lo de novo lança `IllegalStateException` ("stream has already been operated upon or closed"). Crie outro com `lista.stream()`.' },

  { q: 'Sobre `Stream` e `Iterable`, qual afirmação é CORRETA na API real do Java?',
    ops: ['`Stream` implementa `Iterable`, então `for (x : stream)` funciona', '`Stream` estende `Collection`', '`Stream` não implementa `Iterable`; seu `forEach` é próprio e terminal', '`Stream` e `List` compartilham o mesmo `forEach` herdado de `Iterable`'],
    c: 2, exp: 'O slide erra ao dizer que Stream implementa Iterable. Não implementa: `for (x : stream)` não compila. O `forEach` de `List` vem de `Iterable`; o de `Stream` é um método próprio e terminal.' },

  { q: 'Qual o valor de `r.get()`?',
    code: 'List<Integer> n = List.of(4, 1, 9, 6, 8, 3);\nOptional<Integer> r = n.stream()\n    .filter(x -> x > 5)\n    .map(x -> x * x)\n    .reduce((a, b) -> a + b);',
    ops: ['23', '81', '181', '36'],
    c: 2, exp: 'O filtro deixa 9, 6, 8. O `map` dá 81, 36, 64. O `reduce` soma: 81 + 36 + 64 = 181. A versão de 1 argumento devolve `Optional`.' },

  { q: 'O que acontece com o `toMap` abaixo (há dois produtos da categoria "Moveis")?',
    code: 'produtos.stream().collect(\n    Collectors.toMap(Produto::categoria, Produto::nome));',
    ops: ['O último produto de cada categoria sobrescreve o anterior', 'Mantém o primeiro produto de cada categoria', 'Lança `IllegalStateException: Duplicate key`', 'Agrupa os nomes numa lista automaticamente'],
    c: 2, exp: 'Sem função de merge (3º argumento), chave repetida em `toMap` lança `IllegalStateException`. Para agrupar em lista use `groupingBy`; para resolver o conflito passe um merge, como `(a, b) -> a`.' },

  { q: 'Qual o tipo devolvido por `Collectors.partitioningBy(p -> p.preco() > 1000)`?',
    ops: ['`Map<String, List<Produto>>`', '`Map<Boolean, List<Produto>>`', '`List<List<Produto>>`', '`Set<Boolean>`'],
    c: 1, exp: '`partitioningBy` divide em dois grupos e sempre devolve `Map<Boolean, List<T>>`, com as chaves `true` e `false`.' },

  { q: 'Qual o tipo do resultado?',
    code: 'var qtd = produtos.stream().collect(\n    Collectors.groupingBy(Produto::categoria, Collectors.counting()));',
    ops: ['`Map<String, Integer>`', '`Map<String, List<Produto>>`', '`Map<Boolean, Long>`', '`Map<String, Long>`'],
    c: 3, exp: 'O primeiro argumento define a chave (categoria, `String`). O coletor downstream `counting()` transforma cada grupo num `Long`. Logo, `Map<String, Long>`.' },

  { q: 'Qual a saída?',
    code: 'System.out.println(Stream.of("a", "b", "c")\n    .collect(Collectors.joining("-", "[", "]")));',
    ops: ['a-b-c', '[a, b, c]', '[a-b-c]', '[-a-b-c-]'],
    c: 2, exp: '`joining(delimitador, prefixo, sufixo)` coloca "-" entre os elementos e envolve o resultado com "[" e "]": [a-b-c]. O formato `[a, b, c]` é o `toString` de uma lista, outra coisa.' },

  { q: 'Qual referência de método equivale ao lambda `s -> System.out.println(s)`?',
    ops: ['`System.out::println`', '`System::out.println`', '`System.out::println()`', '`System.out.println::s`'],
    c: 0, exp: '`objeto::método` referencia o método de um objeto específico (aqui `System.out`). Nunca se usam parênteses depois do nome do método.' },

  { q: 'Qual o valor de `q`?',
    code: 'long q = List.of(List.of(1, 2), List.of(3))\n    .stream()\n    .flatMap(l -> l.stream())\n    .count();',
    ops: ['3', '1', '2', '0'],
    c: 0, exp: 'O `flatMap` achata as duas listas em um único stream com 1, 2 e 3, então `count()` devolve 3. Com `map`, o stream teria 2 elementos (as duas listas).' },

  { q: 'Qual operação terminal pode parar sem percorrer todos os elementos (curto-circuito)?',
    ops: ['`count()`', '`forEach(...)`', '`sum()`', '`anyMatch(...)`'],
    c: 3, exp: '`anyMatch` para assim que acha um elemento que satisfaz. Também fazem curto-circuito `findFirst`, `findAny` e `allMatch` (que para no primeiro que falha). `forEach` e `sum` percorrem todos os elementos, e `count` não é operação de curto-circuito.' },

  { q: 'Por que este código não compila?',
    code: 'List<Integer> v = List.of(2, 5, 8);\nint s = v.stream().filter(n -> n > 4).sum();',
    ops: ['`sum()` não existe em `Stream<Integer>`; falta `mapToInt`', '`filter` não aceita lambda', '`List.of` não pode gerar stream', '`int` não pode receber o resultado de uma lista'],
    c: 0, exp: '`sum()` existe apenas em streams numéricas como `IntStream`. Converta com `mapToInt(n -> n)` antes: `v.stream().filter(n -> n > 4).mapToInt(n -> n).sum()`, que dá 13.' },

  { q: 'Qual destas é uma expressão lambda sintaticamente válida?',
    ops: ['`(a, b) => a + b`', '`(a, b) -> { a + b }`', '`(a, b) -> a + b`', '`a, b -> a + b`'],
    c: 2, exp: 'A seta é `->` (não `=>`). Com chaves seria preciso `return a + b;`. Com 2 ou mais parâmetros, os parênteses são obrigatórios.' },

  { q: 'Qual o resultado?',
    code: 'Stream.of(5, 3, 8, 1)\n    .sorted()\n    .skip(1)\n    .limit(2)\n    .collect(Collectors.toList());',
    ops: ['[3, 5]', '[1, 3]', '[5, 3]', '[3, 5, 8]'],
    c: 0, exp: '`sorted` dá [1, 3, 5, 8]; `skip(1)` pula o 1 e fica [3, 5, 8]; `limit(2)` mantém os dois primeiros: [3, 5].' }
];

CARDS.push(
  { m: 'streams', f: 'O que é uma expressão lambda?', v: 'Uma função anônima: sem nome, com zero ou mais parâmetros e corpo (expressão ou bloco). Sintaxe: `(parâmetros) -> { corpo }`.' },
  { m: 'streams', f: 'Quando um lambda com chaves precisa de `return`?', v: 'Quando o bloco `{ }` deve devolver valor: `(a, b) -> { return a + b; }`. Sem chaves, o `return` é implícito: `(a, b) -> a + b`.' },
  { m: 'streams', f: 'O que é interface funcional?', v: 'Interface com um único método abstrato. O lambda fornece a implementação desse método. Ex.: `Predicate`, `Function`, `Comparator`.' },
  { m: 'streams', f: 'Os 3 (4) tipos de referência de método com `::`', v: '`Classe::estático` (`Integer::parseInt`), `Classe::instância` (`Conta::getNome`), `objeto::método` (`System.out::println`) e construtor `Classe::new`. O slide diz "quatro" mas lista só três.' },
  { m: 'streams', f: '`Predicate<T>`', v: 'Testa uma condição: `boolean test(T t)`. Usado no `filter`. Combina com `and`, `or`, `negate`.' },
  { m: 'streams', f: '`Consumer<T>`', v: 'Realiza uma ação sem devolver nada: `void accept(T t)`. Usado no `forEach`.' },
  { m: 'streams', f: '`Supplier<T>`', v: 'Fornece um valor sem receber parâmetro: `T get()`. O valor só é produzido quando `get()` é chamado.' },
  { m: 'streams', f: '`Function<T,R>`', v: 'Transforma T em R: `R apply(T t)`. Usado no `map`.' },
  { m: 'streams', f: 'Mnemônico das 4 interfaces funcionais', v: 'Predicate = pergunta. Consumer = ação. Supplier = entrega. Function = transforma.' },
  { m: 'streams', f: 'O que `and`, `or` e `negate` fazem num `Predicate`?', v: '`and`: as duas verdadeiras. `or`: pelo menos uma. `negate`: inverte o resultado.' },
  { m: 'streams', f: 'Para que serve `Optional<T>`?', v: 'Representa valor presente ou ausente, deixando explícito que um método pode não achar resultado. Não elimina todos os `null` do Java.' },
  { m: 'streams', f: '`Optional.of` x `ofNullable` x `empty`', v: '`of(v)`: v não pode ser null (senão `NullPointerException`). `ofNullable(v)`: null vira vazio. `empty()`: Optional vazio.' },
  { m: 'streams', f: '`orElse(valor)` x `orElseGet(supplier)`', v: '`orElse` avalia o argumento sempre (eager), mesmo com valor presente. `orElseGet` só chama o Supplier se estiver vazio (lazy).' },
  { m: 'streams', f: 'O que é um Stream? Ele armazena dados?', v: 'Um fluxo de elementos de uma fonte por um pipeline de operações, sem modificar a fonte. Não armazena nem é uma nova lista.' },
  { m: 'streams', f: 'Estrutura de um pipeline de Stream', v: 'Fonte (`lista.stream()`), zero ou mais operações intermediárias (`filter`, `map`...), e uma operação terminal (`collect`, `forEach`...).' },
  { m: 'streams', f: 'Lazy x eager no Stream', v: 'Intermediárias são lazy: só definem e rodam quando a terminal pede. Terminais são eager e disparam a execução. Sem terminal, nada executa.' },
  { m: 'streams', f: 'Posso reutilizar um Stream depois da terminal?', v: 'Não. Lança `IllegalStateException` (stream already operated upon or closed). Crie um novo stream a partir da fonte.' },
  { m: 'streams', f: '`Stream` implementa `Iterable`?', v: 'Não (o slide erra). `for (x : stream)` não compila. O `forEach` de `List` vem de `Iterable`; o do `Stream` é próprio e terminal.' },
  { m: 'streams', f: 'Operações intermediárias do Stream', v: '`filter`, `map`, `flatMap`, `distinct`, `sorted`, `limit`, `skip`. Todas devolvem Stream e são lazy.' },
  { m: 'streams', f: 'Operações terminais do Stream', v: '`collect`, `forEach`, `count`, `findFirst`, `anyMatch`, `allMatch`, `sum`, `reduce`. Encerram o stream.' },
  { m: 'streams', f: 'O que `flatMap` faz?', v: 'Transforma cada elemento em um Stream e achata tudo em um único Stream (abre as caixas e junta o conteúdo).' },
  { m: 'streams', f: 'Como somar valores de uma `List<Integer>` com Stream?', v: '`lista.stream().mapToInt(n -> n).sum()`. O `sum()` só existe em `IntStream` e similares, por isso o `mapToInt`.' },
  { m: 'streams', f: '`reduce`: quantas versões e o que devolvem?', v: 'Três versões (1, 2 e 3 argumentos). A de 1 argumento devolve `Optional<T>`; a com identidade devolve `T`.' },
  { m: 'streams', f: 'O que é curto-circuito? Cite operações', v: 'Parar sem processar todos os elementos. Ex.: `anyMatch`, `allMatch`, `findFirst`, `findAny`, `limit`.' },
  { m: 'streams', f: '`toMap` com chave duplicada', v: '`IllegalStateException: Duplicate key`. Resolva com o 3º argumento (merge), como `(a, b) -> a + b`, ou o 4º (`TreeMap::new`) para escolher o tipo do Map.' },
  { m: 'streams', f: '`groupingBy` x `partitioningBy`', v: '`groupingBy(f)`: N grupos, `Map<K,List<T>>`. `partitioningBy(pred)`: 2 grupos, sempre `Map<Boolean,List<T>>` com chaves true e false.' },
  { m: 'streams', f: 'O que é o coletor "downstream" em `groupingBy(f, down)`?', v: 'O 2º argumento, que diz o que fazer com cada grupo (ex.: `counting()`, `mapping(...)`). Muda o tipo do valor do Map.' },
  { m: 'streams', f: '`Collectors.joining` (3 versões)', v: '`joining()`, `joining(delim)` e `joining(delim, prefixo, sufixo)`. Exige stream de texto, então faça `map` antes.' }
);
