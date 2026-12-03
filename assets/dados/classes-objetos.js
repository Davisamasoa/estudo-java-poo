QUIZ['classes-objetos'] = [
  { q: 'O que a linha `Professor professor;` faz?',
    ops: ['Cria um objeto Professor com atributos nulos', 'Cria um objeto Professor com atributos zerados', 'Declara uma variável de referência, sem criar objeto', 'Chama o construtor default de Professor'],
    c: 2, exp: 'Só declara uma variável de referência. O objeto é construído pelo operador `new`: `professor = new Professor();`. Sem o `new`, a variável não aponta para objeto algum.' },

  { q: 'Qual a saída do código abaixo?',
    code: 'Pessoa p1 = new Pessoa();\np1.nome = "Ana";\nPessoa p2 = p1;\np2.nome = "Bia";\nSystem.out.println(p1.nome);',
    ops: ['Bia', 'Ana', 'null', 'Erro de compilação'],
    c: 0, exp: '`p2 = p1` copia a referência, não o objeto: os dois apontam para o mesmo `Pessoa`. Alterar por `p2` aparece em `p1`.' },

  { q: 'Qual a saída do código abaixo?',
    code: 'static void inc(int x) { x = x + 10; }\n\nint n = 5;\ninc(n);\nSystem.out.println(n);',
    ops: ['15', '5', '10', 'Erro de compilação'],
    c: 1, exp: 'O método recebe uma cópia do valor de `n`. Alterar `x` não afeta a variável do chamador, que continua 5.' },

  { q: 'Qual a saída do código abaixo?',
    code: 'static void troca(int[] v) {\n    v[0] = 99;\n    v = new int[]{7, 7};\n    v[1] = 88;\n}\n\nint[] a = {1, 2};\ntroca(a);\nSystem.out.println(a[0] + " " + a[1]);',
    ops: ['1 2', '7 88', '99 88', '99 2'],
    c: 3, exp: '`v[0] = 99` altera o vetor original (a cópia da referência aponta para ele). Depois `v = new int[]...` reaponta só a cópia; `v[1] = 88` mexe no vetor novo. O original fica {99, 2}.' },

  { q: 'Qual a descrição mais precisa da passagem de parâmetros em Java?',
    ops: ['Primitivos por valor e objetos por referência, e o método pode trocar a variável do chamador', 'Sempre por valor: para objetos, o valor copiado é a referência', 'Sempre por referência, inclusive para primitivos', 'O programador escolhe entre valor e referência com uma palavra-chave'],
    c: 1, exp: 'Java copia sempre o valor. Com objetos e vetores, o valor copiado é o endereço (a referência), por isso alterar o conteúdo aparece fora, mas reatribuir o parâmetro não. Alguns slides dizem "por referência" para descrever esse efeito.' },

  { q: 'Na classe `Aluno`, qual das declarações é um construtor?',
    ops: ['`public void Aluno()`', '`public int Aluno()`', '`public Aluno()`', '`public static Aluno()`'],
    c: 2, exp: 'Construtor tem o nome da classe e nenhum tipo de retorno (nem `void`). Com tipo de retorno, é um método comum que só tem o mesmo nome (o "falso construtor"). Construtor também não pode ser `static`.' },

  { q: 'O que acontece com a última linha?',
    code: 'class Conta {\n    private String nome;\n    public Conta(String nome) { this.nome = nome; }\n}\n\nConta c = new Conta();',
    ops: ['Erro de compilação: não há construtor sem argumentos', 'Compila, e o atributo nome fica null por padrão', 'Compila, mas lança exceção ao executar o new', 'Compila, pois o compilador cria o construtor default'],
    c: 0, exp: 'O compilador só fornece o construtor default quando a classe não declara nenhum. Ao escrever `Conta(String)`, o `new Conta()` deixa de existir.' },

  { q: 'O que imprime o código abaixo?',
    code: 'public class Pessoa {\n    private String nome;\n    public Pessoa(String nome) {\n        nome = nome;\n    }\n    public String getNome() { return nome; }\n}\n\nSystem.out.println(new Pessoa("Ana").getNome());',
    ops: ['Ana', 'Erro de compilação', 'Uma String vazia', 'null'],
    c: 3, exp: 'Dentro do construtor, `nome` é o parâmetro, que esconde o atributo. A linha atribui o parâmetro a ele mesmo e o atributo continua `null`. O correto é `this.nome = nome;`.' },

  { q: 'Onde deve aparecer a chamada `this(...)` dentro de um construtor?',
    ops: ['No final do construtor', 'Como primeira instrução do construtor', 'Em qualquer ponto antes do return', 'Dentro de um método static'],
    c: 1, exp: 'A chamada a outro construtor da mesma classe deve ser a primeira instrução. Em método `static` não existe `this`.' },

  { q: 'Qual a saída do código abaixo?',
    code: 'class Contador {\n    static int total = 0;\n    int meu;\n    Contador() { total++; meu = total; }\n}\n\nnew Contador();\nnew Contador();\nContador c = new Contador();\nSystem.out.println(c.meu + " " + Contador.total);',
    ops: ['1 3', '3 1', '3 3', '1 1'],
    c: 2, exp: '`total` é static: existe um só, compartilhado, e chegou a 3. `meu` é de instância: o terceiro objeto guardou o valor de `total` naquele momento, 3.' },

  { q: 'Sobre a classe abaixo, qual afirmação é verdadeira?',
    code: 'class Produto {\n    private final String codigo;\n    Produto(String c) { codigo = c; }\n    void renomeia() { codigo = "X"; }\n}',
    ops: ['`renomeia` não compila: o atributo final já tem valor', 'O construtor não compila: final só aceita valor na declaração', 'Tudo compila: final só impede reatribuir atributos static', 'Compila, mas `renomeia` lança exceção ao ser chamado'],
    c: 0, exp: 'Um atributo `final` recebe valor uma única vez (na declaração ou no construtor). Reatribuir em `renomeia` é erro de compilação.' },

  { q: 'A classe `Despertador` tem `boolean ligado;` (sem modificador) e a classe de teste está no mesmo package. A linha `d.ligado = true;` compila?',
    ops: ['Não, pois atributo sem modificador é privado', 'Não, pois só `public` permite acesso externo', 'Sim, mas só se a classe de teste for subclasse', 'Sim, pois o acesso de pacote vale no mesmo package'],
    c: 3, exp: 'Sem modificador, o membro tem acesso de pacote: qualquer classe do mesmo package o enxerga. Não é privado (esse só é visível na própria classe).' },

  { q: 'Quais valores `new Random().nextInt(6)` pode devolver?',
    ops: ['1 a 6', '0 a 5', '0 a 6', '1 a 5'],
    c: 1, exp: '`nextInt(n)` devolve de 0 a n-1, ou seja, [0, n[. Para simular um dado (1 a 6), usa-se `nextInt(6) + 1`.' },

  { q: 'O que faz a expressão `(int) Math.random() * 6`?',
    ops: ['Sempre devolve 0', 'Devolve um inteiro de 0 a 5', 'Devolve um inteiro de 1 a 6', 'Não compila'],
    c: 0, exp: 'O cast age só sobre `Math.random()`: trunca um valor em [0,1) para 0, e `0 * 6` é 0. O correto é `(int) (Math.random() * 6)`.' },

  { q: 'Qual afirmação sobre `finalize()` e o coletor de lixo é correta?',
    ops: ['`System.gc()` obriga o coletor a rodar e finalizar tudo na hora', '`finalize` é chamado sempre que o objeto sai de escopo', 'O GC pode nem rodar, então não se deve depender do `finalize`', 'O programador deve chamar `finalize` à mão para liberar memória'],
    c: 2, exp: '`System.gc()` apenas sugere a coleta. O `finalize` pode nunca ser executado, por isso não serve para liberar recursos importantes. A memória dos objetos sem referência é recuperada automaticamente pela JVM. Além disso, `finalize` está obsoleto (deprecated) desde o Java 9.' },

  { q: 'Qual declaração de método com varargs é válida?',
    ops: ['`void f(int... a, String s)`', '`void f(int... a, int... b)`', '`void f(int... a, double d)`', '`void f(String s, int... a)`'],
    c: 3, exp: 'O varargs deve ser o último parâmetro e só pode haver um por método. As outras três colocam outro parâmetro depois do varargs.' },

  { q: 'Qual a saída de `new C()` no código abaixo?',
    code: 'class A {\n    A() { System.out.println("A"); foo(); }\n    void foo() { System.out.println("foo de A"); }\n}\nclass C extends A {\n    C() { System.out.println("C"); }\n    @Override void foo() { System.out.println("foo de C"); }\n}',
    ops: ['A, foo de A, C', 'A, foo de C, C', 'C, A, foo de C', 'A, C, foo de C'],
    c: 1, exp: 'O construtor da superclasse roda primeiro. Dentro dele, `foo()` resolve para a versão sobrescrita de `C`, antes do corpo do construtor de `C`. Por isso não se deve chamar método sobrescrevível em construtor.' }
];
CARDS.push(
  { m: 'classes-objetos', f: 'Diferença entre classe e objeto?', v: 'Classe é o molde: atributos (características) e métodos (ações). Objeto é uma instância dela, com estado e comportamento; objetos da mesma classe têm os mesmos atributos com valores diferentes.' },
  { m: 'classes-objetos', f: 'O que é uma variável de referência e o que faz o `new`?', v: '```Professor p;```\nA variável só referencia um objeto, não é o objeto. O `new` constrói (instancia) o objeto na memória e devolve a referência.' },
  { m: 'classes-objetos', f: 'O que acontece em `Pessoa p2 = p1;`?', v: 'Copia a referência: p1 e p2 apontam para o mesmo objeto. Alterar por uma aparece na outra.' },
  { m: 'classes-objetos', f: 'Valores iniciais de atributos não inicializados?', v: 'Numéricos: 0. boolean: false. Referências (como String): null. Variáveis locais não têm valor padrão: usar sem inicializar é erro de compilação.' },
  { m: 'classes-objetos', f: 'O que é encapsulamento (exemplo GradeBook)?', v: 'Atributos `private` (ex.: `courseName`) com getters e setters `public` (`getCourseName`, `setCourseName`), para a classe controlar o acesso aos dados.' },
  { m: 'classes-objetos', f: 'Os 4 níveis de acesso e quem enxerga cada um.', v: '`public`: todos. `private`: só a própria classe. `protected`: classe, subclasses e mesmo package. Sem modificador (acesso de pacote): classes do mesmo package.' },
  { m: 'classes-objetos', f: 'Diferença dos especificadores de acesso entre C++ e Java?', v: 'Em C++ delimitam regiões da classe (`private:`). Em Java são aplicados membro a membro, cada atributo e método com o seu.' },
  { m: 'classes-objetos', f: 'Caso do Despertador: `d.ligado` compila se `ligado` não tem modificador?', v: 'Sim, se a classe de teste estiver no mesmo package: acesso de pacote.' },
  { m: 'classes-objetos', f: 'Parâmetro x argumento.', v: 'Parâmetro: variável na definição do método. Argumento: valor passado na chamada.' },
  { m: 'classes-objetos', f: 'Como funciona a passagem de parâmetros em Java?', v: 'Sempre por valor (cópia). Primitivo: copia o valor. Objeto ou vetor: copia a referência. Alguns slides chamam de "por referência" pelo efeito.' },
  { m: 'classes-objetos', f: 'Alterar o conteúdo do objeto no método x reatribuir o parâmetro.', v: 'Alterar conteúdo (`p.nome = ...`, `v[0] = ...`): o original muda (mesmo objeto). Reatribuir (`p = new ...`): o original não muda, só a cópia da referência.' },
  { m: 'classes-objetos', f: 'Regras de varargs.', v: '```double... numeros```\nNúmero variável de argumentos; dentro do método é um vetor. Só um por método e sempre o último parâmetro.' },
  { m: 'classes-objetos', f: 'Regras de um construtor.', v: 'Mesmo nome da classe, sem tipo de retorno (nem void), inicializa o objeto e é chamado pelo `new`.' },
  { m: 'classes-objetos', f: 'Quando existe o construtor default?', v: 'Só se a classe não declara nenhum construtor. O compilador fornece um sem argumentos (atributos ficam com valores padrão). Ao escrever qualquer construtor, ele some.' },
  { m: 'classes-objetos', f: 'O que é sobrecarga de construtores?', v: 'Vários construtores na mesma classe com assinaturas diferentes: `Tempo()`, `Tempo(int)`, `Tempo(int,int)`, `Tempo(int,int,int)`.' },
  { m: 'classes-objetos', f: 'O que é o construtor telescoping e a regra do `this(...)`?', v: '```public Tempo2(int h) { this(h, 0); }```\nCada construtor delega ao mais completo para evitar repetição. `this(...)` deve ser a primeira instrução.' },
  { m: 'classes-objetos', f: 'O que é o "falso construtor"?', v: 'Método com o mesmo nome da classe mas com tipo de retorno (`public int Conta()`). Não é construtor: o `new` não o chama.' },
  { m: 'classes-objetos', f: 'Quais os usos de `this`?', v: 'Referência ao objeto atual: diferenciar atributo de parâmetro (`this.nome = nome`), chamar outro construtor (`this(...)`), devolver o próprio objeto (encadeamento), passar o objeto como argumento. Não existe em método static.' },
  { m: 'classes-objetos', f: 'Por que `nome = nome;` num construtor é um bug?', v: 'O parâmetro esconde o atributo: atribui o parâmetro a ele mesmo e o atributo continua null. Use `this.nome = nome;`.' },
  { m: 'classes-objetos', f: 'O que significa `static`?', v: 'O membro existe uma única vez e é compartilhado por todos os objetos. Método static é chamado sem instanciar, `Classe.metodo()`, e não usa `this` nem atributos de instância.' },
  { m: 'classes-objetos', f: 'O que `final` faz em classe, método e atributo?', v: 'Classe final: não pode ser estendida. Método final: não pode ser sobrescrito. Atributo final: recebe valor uma única vez (declaração ou construtor).' },
  { m: 'classes-objetos', f: 'Como se declara uma constante em Java?', v: '```private static final int SEVEN = 7;```\n`static final` com nome em MAIÚSCULAS. Ex.: `Math.PI` e `Math.E` são `public final static`.' },
  { m: 'classes-objetos', f: 'Como Java destrói objetos? O que é o GC?', v: 'Não se destrói manualmente. A JVM faz coleta de lixo automática: objeto sem referências é marcado e a memória é liberada quando o GC roda.' },
  { m: 'classes-objetos', f: 'O que é `finalize` e por que não depender dele?', v: 'Método herdado de `Object`, chamado pelo GC antes de liberar o objeto. Obsoleto desde o Java 9, raramente usado e sem garantia de execução (o GC pode nem rodar antes do fim do programa). `System.gc()` só sugere a coleta.' },
  { m: 'classes-objetos', f: 'Como chamar métodos da classe `Math`? Qual package?', v: 'São static: `Math.sqrt(900.0)`, `Math.pow`, `Math.random()`, `Math.PI`. Package `java.lang`, sem import.' },
  { m: 'classes-objetos', f: 'Quais valores `Random.nextInt(n)` devolve?', v: 'Inteiros em [0, n[ (0 a n-1; n é exclusivo). Dado: `nextInt(6) + 1`. `Math.random()` dá real em [0, 1).' },
  { m: 'classes-objetos', f: 'Fórmula de inteiro aleatório em [min, max] com `Math.random()`.', v: '```(int) (Math.random() * (max - min + 1)) + min```\nCuidado com os parênteses: `(int) Math.random() * 6` é sempre 0.' },
  { m: 'classes-objetos', f: 'O que é a armadilha de chamar método sobrescrevível no construtor?', v: 'O construtor da superclasse roda primeiro e o método chamado resolve para a versão da subclasse, antes de ela estar pronta. Saída do slide: Constructing A, Using C, Constructing C. Use métodos final ou private.' }
);
