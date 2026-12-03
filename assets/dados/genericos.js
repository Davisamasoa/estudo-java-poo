QUIZ['genericos'] = [
  { q: 'Qual é a principal motivação para criar métodos genéricos?',
    ops: ['Fazer o programa rodar mais rápido em tempo de execução', 'Evitar sobrecargas idênticas que só variam no tipo dos parâmetros', 'Permitir que tipos primitivos como int sejam argumento de tipo', 'Dispensar o uso de classes empacotadoras (wrappers) em coleções'],
    c: 1, exp: 'Sem genéricos, seria preciso escrever printArray(Integer[]), printArray(Double[]) etc., todos com o mesmo corpo. O método genérico substitui todos por um só. Genéricos não ganham velocidade e não aceitam primitivos.' },

  { q: 'Qual declaração de método genérico está sintaticamente correta?',
    ops: ['public static void <E> printArray(E[] a)', 'public <E> static void printArray(E[] a)', 'public static <E> void printArray(E[] a)', 'public static void printArray<E>(E[] a)'],
    c: 2, exp: 'A seção de parâmetro de tipo <E> vem antes do tipo de retorno e depois dos modificadores. As outras posições são erros de sintaxe (a última lembra C++/C#).' },

  { q: 'O que acontece ao compilar este código?',
    code: 'public static <E> void printArray(E[] a) { }\n...\nint[] v = {1, 2, 3};\nprintArray(v);',
    ops: ['Compila, pois o compilador converte o int[] em Integer[] por autoboxing', 'Erro de compilação: int[] é vetor de primitivos e não casa com E[]', 'Compila, mas gera aviso de unchecked cast na chamada de printArray', 'Compila, mas lança ClassCastException ao executar a chamada'],
    c: 1, exp: 'Parâmetros de tipo representam apenas tipos de referência. int[] é vetor de primitivos e não pode ser E[]. Com Integer[] funcionaria.' },

  { q: 'O que é o apagamento de tipos (erasure)?',
    ops: ['O compilador gera uma cópia do método para cada tipo usado', 'O parâmetro de tipo é removido e todos os valores passam a ser nulos', 'Os tipos genéricos são apagados do código-fonte pelo compilador', 'O parâmetro de tipo vira um tipo real (por padrão Object) no bytecode'],
    c: 3, exp: 'Em bytecode, printArray(E[]) equivale a printArray(Object[]): existe uma só versão. A cópia por tipo é o que C++ faz. O código-fonte não é alterado, só o bytecode gerado.' },

  { q: 'Qual a diferença entre genéricos de Java e templates de C++, segundo os slides?',
    ops: ['Java cria uma cópia do código por tipo e C++ usa uma só versão com Object', 'Java resolve o tipo em tempo de execução e C++ em tempo de compilação', 'Java mantém uma só versão (tipo vira Object) e C++ gera uma cópia por tipo', 'Não há diferença: nas duas linguagens o compilador trata o tipo do mesmo modo'],
    c: 2, exp: 'Esta é uma pergunta clássica: o erasure em Java mantém uma só versão do método com Object; em C++ há uma cópia por tipo. A primeira alternativa inverte as duas linguagens.' },

  { q: 'Qual é a saída?',
    code: 'static void p(Integer[] a)   { System.out.println("A"); }\nstatic <E> void p(E[] a)     { System.out.println("B"); }\n...\np(new Integer[]{1});\np(new String[]{"x"});',
    ops: ['B, B', 'A, B', 'B, A', 'Erro de compilação por ambiguidade'],
    c: 1, exp: 'Para Integer[], os dois métodos servem, mas o específico tem precedência sobre o genérico (A). Para String[], só o genérico se aplica (B). Não há ambiguidade, pois o específico é mais especializado.' },

  { q: 'Qual linha NÃO compila?',
    ops: ['Stack<Integer> s = new Stack<Integer>(5);', 'Stack<String> s = new Stack<String>(5);', 'Stack<int> s = new Stack<int>(5);', 'Stack<Double> s = new Stack<Double>(5);'],
    c: 2, exp: 'O argumento de tipo precisa ser de referência. int é primitivo; o certo é Stack<Integer>.' },

  { q: 'O que é autoboxing?',
    ops: ['A conversão automática de um primitivo em seu objeto empacotador', 'A conversão automática de um objeto empacotador em seu primitivo', 'A criação automática de um array genérico a partir de uma lista', 'A conversão de uma classe genérica em Object feita pelo compilador'],
    c: 0, exp: 'Autoboxing: int vira Integer (implícito). O inverso, de Integer para int, é auto-unboxing. Não tem a ver com o apagamento de tipos.' },

  { q: 'Quais são as 8 classes empacotadoras (wrappers) de Java?',
    ops: ['Byte, Short, Int, Long, Float, Double, Char, Boolean', 'Byte, Short, Integer, Long, Float, Double, Character, Boolean', 'Byte, Short, Integer, Long, Float, Double, String, Boolean', 'Number, Short, Integer, Long, Float, Double, Character, Boolean'],
    c: 1, exp: 'Os nomes que fogem do padrão são Integer (de int) e Character (de char). Int e Char não existem; String não é wrapper de primitivo; Number é a superclasse abstrata dos numéricos, e não um wrapper.' },

  { q: 'Por que, no construtor de Stack<E>, escreve-se elements = (E[]) new Object[size];?',
    ops: ['Porque Object é mais rápido que qualquer outro tipo', 'Porque o vetor deve aceitar elementos de qualquer tipo ao mesmo tempo', 'Porque o cast para E[] é exigido pela sintaxe de classes genéricas', 'Porque new E[size] é proibido: cria-se um Object[] e faz-se o cast'],
    c: 3, exp: 'Como o tipo E é apagado, o Java não consegue criar new E[size]. O truque é criar Object[] e converter. O vetor, porém, guarda só elementos E dentro da classe.' },

  { q: 'No Stack<E> do professor, o que o construtor faz com new Stack<Double>(0)?',
    code: 'public Stack(int s) {\n  size = s > 0 ? s : 10;\n  top = -1;\n  elements = (E[]) new Object[size];\n}',
    ops: ['Cria uma pilha com capacidade 10, o valor padrão', 'Cria uma pilha com capacidade 0', 'Lança IllegalArgumentException', 'Erro de compilação, pois 0 não é permitido'],
    c: 0, exp: 'O operador ternário usa 10 quando s não é positivo. Logo, s = 0 resulta em capacidade 10, sem exceção.' },

  { q: 'Em uma pilha de capacidade 5 vazia, quantos push com sucesso ocorrem antes de FullStackException?',
    code: 'public void push(E v) {\n  if (top == size - 1) throw new FullStackException();\n  elements[++top] = v;\n}',
    ops: ['4', '6', '5', '10'],
    c: 2, exp: 'top começa em -1. Os pushes levam top a 0, 1, 2, 3, 4 (cinco sucessos). No sexto, top == 4 == size - 1 e a exceção é lançada.' },

  { q: 'Qual é a saída?',
    code: 'Stack<Integer> s = new Stack<Integer>(3);\ns.push(10); s.push(20); s.push(30);\nSystem.out.print(s.pop() + " ");\nSystem.out.print(s.pop() + " ");\ns.push(40);\nSystem.out.print(s.pop() + " ");\nSystem.out.print(s.pop());',
    ops: ['30 20 40 10', '30 20 10 40', '10 20 40 30', '30 40 20 10'],
    c: 0, exp: 'Pilha é LIFO. Pops: 30, 20. Push 40 (pilha: 10, 40). Pop: 40. Pop: 10. Resultado: 30 20 40 10.' },

  { q: 'Em StackTest, o que torna testPush um método genérico?',
    code: 'public <T> void testPush(String name, Stack<T> stack, T[] elements)',
    ops: ['O fato de estar dentro de uma classe que usa Stack', 'O fato de receber um parâmetro chamado stack', 'O fato de ter uma cláusula try/catch', 'A seção <T> antes do retorno, que declara o tipo do método'],
    c: 3, exp: 'O que declara um método como genérico é a seção de parâmetro de tipo <T> antes do retorno. Usar uma classe genérica (Stack<T>) é outra coisa: Stack<E> é genérica por causa do <E> da própria classe.' },

  { q: 'Qual afirmação sobre FullStackException e EmptyStackException no exemplo do professor está correta?',
    ops: ['Estendem Exception diretamente, então push e pop precisam declarar throws', 'Estendem Error, então são falhas graves da JVM e não podem ser capturadas', 'Estendem RuntimeException, logo são não verificadas e dispensam throws', 'Estendem Throwable diretamente, o que não é permitido em classes próprias'],
    c: 2, exp: 'As duas estendem RuntimeException (não verificadas). Por isso push e pop não precisam de throws e o chamador não é obrigado a usar try/catch.' },

  { q: 'Extra: sobre <T extends Comparable<T>> T maximo(T a, T b), qual afirmação é correta?',
    ops: ['Aceita qualquer tipo, pois o compilador acrescenta compareTo quando falta', 'Restringe T a tipos Comparable, então o corpo pode chamar compareTo', 'Só funciona com tipos primitivos, que já têm comparação nativa', 'No apagamento, T é substituído por Number, o limite dos numéricos'],
    c: 1, exp: 'O limite superior restringe T a tipos Comparable, o que permite compareTo no corpo. O apagamento troca T pelo limite (Comparable), não por Number, e primitivos continuam proibidos.' }
];
CARDS.push(
  { m: 'genericos', f: 'O que é programação genérica?', v: 'Criar modelos genéricos: um método genérico especifica um conjunto de métodos relacionados; uma classe genérica especifica um conjunto de tipos relacionados.' },
  { m: 'genericos', f: 'Qual a motivação dos métodos genéricos?', v: 'Evitar várias sobrecargas com corpo idêntico que diferem só no tipo (ex.: printArray para Integer[], Double[] e Character[]). Um método serve para todos.' },
  { m: 'genericos', f: 'Onde fica a seção de parâmetro de tipo em um método genérico?', v: 'Entre `< >`, ANTES do tipo de retorno: `public static <E> void printArray(E[] a)`. Pode ter vários parâmetros separados por vírgula.' },
  { m: 'genericos', f: 'Que tipos podem ser parâmetro de tipo?', v: 'Somente tipos de referência (classes e interfaces). Nunca `int`, `double` ou `char`; use `Integer`, `Double`, `Character`.' },
  { m: 'genericos', f: 'O que é erasure (apagamento de tipos)?', v: 'Ao gerar bytecode, o parâmetro de tipo é substituído por um tipo real, por padrão `Object` (ou pelo limite superior). `printArray(E[])` vira `printArray(Object[])`.' },
  { m: 'genericos', f: 'Genéricos de Java x templates de C++?', v: 'Java: uma única versão do código (tipo apagado para Object). C++: o compilador cria uma cópia para cada tipo usado.' },
  { m: 'genericos', f: 'Entre um método específico e um genérico aplicáveis, qual é escolhido?', v: 'O método específico (não genérico) tem precedência sobre o genérico.' },
  { m: 'genericos', f: 'Genéricos podem ser sobrecarregados?', v: 'Sim, por outros métodos genéricos ou por métodos específicos (inclusive com os mesmos parâmetros).' },
  { m: 'genericos', f: 'O que é uma classe genérica (parametrizada)?', v: 'Classe que independe do tipo dos elementos, como uma pilha: ao instanciar, escolhe-se o tipo (`Stack<Double>`). Aumenta a reusabilidade.' },
  { m: 'genericos', f: 'Uma classe genérica pode ter mais de um parâmetro de tipo?', v: 'Sim, separados por vírgula: `class Par<A, B>`.' },
  { m: 'genericos', f: 'O que é autoboxing?', v: 'Conversão implícita de um primitivo para a classe empacotadora (wrapper) correspondente, por exemplo `int` para `Integer`.' },
  { m: 'genericos', f: 'O que é auto-unboxing?', v: 'O inverso do autoboxing: conversão implícita de um objeto wrapper para o primitivo (`Integer` para `int`).' },
  { m: 'genericos', f: 'Quais são as 8 classes empacotadoras?', v: '`Byte`, `Short`, `Integer`, `Long`, `Float`, `Double`, `Character`, `Boolean`. Todas em `java.lang`.' },
  { m: 'genericos', f: 'Wrappers que fogem do padrão de nome?', v: '`int` vira `Integer` e `char` vira `Character`. Os demais só mudam a inicial para maiúscula.' },
  { m: 'genericos', f: 'Por que `Stack<int>` não compila?', v: 'Argumentos de tipo só podem ser tipos de referência. Use `Stack<Integer>`; o autoboxing converte `int` em `Integer` quando você faz push.' },
  { m: 'genericos', f: 'Como se cria o vetor interno de `Stack<E>`?', v: '`elements = (E[]) new Object[size];` Não se pode fazer `new E[size]` (criação de array genérico); cria-se `Object[]` e faz-se o cast.' },
  { m: 'genericos', f: 'Qual a capacidade quando se cria `new Stack<Double>(0)`?', v: '10. O construtor faz `size = s > 0 ? s : 10;`, então valores não positivos viram a capacidade padrão 10.' },
  { m: 'genericos', f: 'Qual é o valor inicial de `top` na pilha e o que ele significa?', v: '`-1`, indicando pilha vazia. `push` usa `elements[++top]`; `pop` usa `elements[top--]`.' },
  { m: 'genericos', f: 'Quando `push` lança `FullStackException` e `pop` lança `EmptyStackException`?', v: '`push`: quando `top == size - 1` (cheia). `pop`: quando `top == -1` (vazia).' },
  { m: 'genericos', f: 'Quais classes as exceções da pilha estendem e qual a consequência?', v: 'Estendem `RuntimeException`, logo são não verificadas: `push` e `pop` não precisam declarar `throws`.' },
  { m: 'genericos', f: 'Em StackTest, `testPush` e `testPop` são genéricos ou usam algo genérico?', v: 'Ambos: são métodos genéricos (`<T>` antes do `void`) que usam uma classe genérica (`Stack<T>`).' },
  { m: 'genericos', f: 'O que imprime?\n```java\nstatic void p(Integer[] a) { System.out.println("A"); }\nstatic <E> void p(E[] a)   { System.out.println("B"); }\np(new Double[]{1.1});\n```', v: 'B. Só o genérico é aplicável a `Double[]`. (Com `Integer[]` seria A: o específico tem precedência.)' },
  { m: 'genericos', f: 'Extra: o que significa `<T extends Comparable<T>>`?', v: 'T deve ser um tipo que implementa `Comparable<T>` (limite superior). Permite chamar `compareTo` no corpo; no apagamento, T vira `Comparable` e não `Object`.' },
  { m: 'genericos', f: 'Extra: o que significa `Collection<? extends E>`?', v: 'Uma coleção de E ou de qualquer subtipo de E (curinga com limite superior). É o que permite `addAll` receber uma lista de uma subclasse.' }
);
