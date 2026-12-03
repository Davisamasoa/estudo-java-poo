QUIZ['fundamentos'] = [
  { q: 'O comando `javac` gera qual arquivo a partir de `Ola.java`?',
    ops: ['Ola.exe, um executável do sistema operacional', 'Ola.class, com bytecode', 'Ola.jar, o pacote de distribuição', 'Ola.jvm, uma imagem da máquina virtual'],
    c: 1, exp: 'O `javac` compila o código-fonte para bytecode, gravado em `Ola.class`. O `.jar` só existe se você empacotar depois, e `.exe` é código de máquina de um sistema específico, o que o Java evita.' },

  { q: 'Por que o mesmo arquivo `.class` roda em Windows, Linux e macOS?',
    ops: ['Porque o compilador gera um código diferente para cada sistema', 'Porque cada sistema traduz o código-fonte antes de executar', 'Porque o bytecode é executado pela JVM, que existe para cada sistema', 'Porque programas Java só rodam dentro de navegadores'],
    c: 2, exp: 'O bytecode é um código intermediário e igual para todos; o que muda é a JVM instalada em cada sistema (WORA). As outras opções descrevem compilação específica por plataforma ou restringem o Java ao navegador (applets foram só uma fase).' },

  { q: 'Qual é a assinatura correta do método principal de um programa Java?',
    ops: ['`public void main(String[] args)`', '`public static int main(String[] args)`', '`public static void Main(String[] args)`', '`public static void main(String[] args)`'],
    c: 3, exp: 'A JVM procura exatamente `public static void main(String[] args)`. Sem `static` ela precisaria de um objeto que ainda não existe; com `int` o retorno não bate; e `Main` com M maiúsculo é outro nome (Java é case-sensitive).' },

  { q: 'O arquivo `Banco.java` contém apenas o código abaixo. O que acontece ao compilar?',
    code: 'public class Conta {\n    private double saldo;\n}',
    ops: ['Erro de compilação: classe public com nome diferente do arquivo', 'Compila normalmente e gera Conta.class, ignorando o nome do arquivo', 'Compila e gera Banco.class, pois o nome do arquivo prevalece', 'Compila, mas falha na execução por não existir o método main'],
    c: 0, exp: 'Uma classe `public` precisa estar em arquivo com o mesmo nome (`Conta.java`). Isso é verificado na compilação; a presença do `main` é irrelevante para compilar.' },

  { q: 'Com `y = 5`, qual a saída do código?',
    code: 'int y = 5;\nSystem.out.println("y+2 = " + y + 2);',
    ops: ['y+2 = 7', 'y+2 = 52', 'y+2 = 5+2', 'Erro de compilação'],
    c: 1, exp: 'A expressão é avaliada da esquerda para a direita: `"y+2 = " + y` vira texto, e o `2` é colado como texto. Para somar seria preciso `(y + 2)`.' },

  { q: 'Qual o valor de `x` depois do código abaixo?',
    code: 'int x = (int) 7.9;',
    ops: ['8', '7.9', '7', 'Não compila'],
    c: 2, exp: 'O cast para int trunca a parte decimal, não arredonda. Sem o `(int)`, a linha `int x = 7.9;` é que não compilaria.' },

  { q: 'Qual o valor de `d` depois do código abaixo?',
    code: 'double d = 7 / 2;',
    ops: ['3.5', '3.0', '3', '4.0'],
    c: 1, exp: '`7 / 2` são dois ints: a divisão é inteira e dá 3. Só depois o 3 é convertido para double e guardado como `3.0`. Para obter 3.5 seria preciso `7 / 2.0`.' },

  { q: 'Qual a saída do código abaixo?',
    code: 'int n = 2;\nswitch (n) {\n    case 1: System.out.println("um");\n    case 2: System.out.println("dois");\n    case 3: System.out.println("tres");\n            break;\n    default: System.out.println("outro");\n}',
    ops: ['Apenas "dois", pois o case que casou já encerra o switch', '"um", "dois" e "tres", pois a execução parte do primeiro case', '"dois", "tres" e "outro", pois o default sempre é executado', '"dois" e "tres", pois o break só aparece no case 3'],
    c: 3, exp: 'Entra em `case 2`; como não há `break`, cai no `case 3`, onde o `break` interrompe. O `default` não executa.' },

  { q: 'Qual a saída do código abaixo?',
    code: 'String a = new String("oi");\nString b = new String("oi");\nSystem.out.println(a == b);\nSystem.out.println(a.equals(b));',
    ops: ['false e true', 'true e true', 'true e false', 'false e false'],
    c: 0, exp: '`new` cria dois objetos distintos: o `==` compara referências (false). O `equals` compara o conteúdo, que é igual (true).' },

  { q: 'Como obter a quantidade de elementos de um vetor `int[] v` e o número de caracteres de uma `String s`?',
    ops: ['`v.length()` e `s.length`', '`v.size()` e `s.size()`', '`v.length` e `s.length()`', '`v.length` e `s.length`'],
    c: 2, exp: 'No vetor, `length` é um atributo (sem parênteses). Na String, `length()` é um método. Trocar os dois é erro de compilação.' },

  { q: 'O que acontece ao executar o código abaixo?',
    code: 'int[] v = new int[5];\nv[5] = 1;',
    ops: ['Erro de compilação, pois o índice 5 não existe no vetor', 'ArrayIndexOutOfBoundsException ao executar o código', 'NullPointerException, pois a posição 5 está vazia', 'O vetor cresce e guarda o valor 1 na posição 5'],
    c: 1, exp: 'Os índices válidos são 0 a 4. O compilador não verifica o valor do índice; o erro aparece ao executar. Vetores têm tamanho fixo e não crescem sozinhos.' },

  { q: 'Qual a saída do código abaixo?',
    code: 'int i = 10;\ndo {\n    System.out.println("i=" + i);\n    i++;\n} while (i < 5);',
    ops: ['i=10 (uma vez)', 'Nenhuma saída', 'i=10 e i=11', 'Laço infinito'],
    c: 0, exp: 'O `do-while` executa o corpo antes de testar a condição, então roda pelo menos uma vez. Depois, 11 < 5 é falso e o laço termina.' },

  { q: 'Qual método do `Scanner` lê a linha inteira, incluindo os espaços?',
    ops: ['`next()`', '`nextInt()`', '`nextLine()`', '`hasNext()`'],
    c: 2, exp: '`nextLine()` lê até a quebra de linha. `next()` lê só uma palavra, `nextInt()` só um inteiro, e `hasNext()` nem lê: apenas informa se há algo a ler.' },

  { q: 'O que `JOptionPane.showInputDialog(...)` devolve, e o que fazer para somar dois números digitados?',
    ops: ['Devolve int, e o `+` soma os dois valores', 'Devolve String; usar `Integer.parseInt`', 'Devolve double, e o `+` soma os dois valores', 'Devolve char, e basta um cast para int'],
    c: 1, exp: 'O método sempre devolve `String`. Sem converter, `"2" + "3"` seria concatenação e daria "23".' },

  { q: 'Qual destas classes pode ser usada SEM `import`?',
    ops: ['`Scanner`', '`ArrayList`', '`JOptionPane`', '`Math`'],
    c: 3, exp: '`Math` está em `java.lang`, importado automaticamente (como `String` e `System`). `Scanner` e `ArrayList` estão em `java.util`; `JOptionPane` em `javax.swing`.' },

  { q: 'Qual a sequência de nomes da linguagem criada por James Gosling e sua equipe?',
    ops: ['GreenTalk, Oak, Java', 'Oak, GreenTalk, Java', 'Star Seven, Oak, Java', 'Java, Oak, GreenTalk'],
    c: 0, exp: 'Começou como GreenTalk (baseada em C++), virou Oak (o carvalho da janela de Gosling) e, como Oak já estava registrado, Java. Star Seven não é linguagem: é o controle remoto.' },

  { q: 'Por que `Math.sqrt(16)` compila, se `sqrt` espera um `double`?',
    ops: ['Não compila, pois exige cast explícito para double', 'O literal 16 já é um double, pois não tem ponto', 'Existe uma sobrecarga de `sqrt` que recebe int', 'O int é promovido a double automaticamente'],
    c: 3, exp: 'É a promoção de argumentos: de um tipo menor para um maior, sem perda, é automática. O caminho inverso (double para int) é que exigiria cast.' }
];
CARDS.push(
  { m: 'fundamentos', f: 'Quem criou o Java, e qual era o nome do projeto original?', v: 'James Gosling (com Patrick Naughton e Mike Sheridan), na Sun Microsystems. Projeto Green, 1991.' },
  { m: 'fundamentos', f: 'Quais os nomes anteriores do Java? E o que foi o Star Seven?', v: 'GreenTalk (baseada em C++), depois Oak; virou Java porque "Oak" já estava registrado. Star Seven foi o controle remoto touchscreen (mascote Duke), fracasso comercial.' },
  { m: 'fundamentos', f: 'Quando o Java foi anunciado e quando saiu a primeira versão?', v: 'Anunciado em 23 de maio de 1995 (SunWorld). O JDK 1.0 foi lançado em janeiro de 1996. Teve sucesso rápido com os Applets.' },
  { m: 'fundamentos', f: 'O que significam J2SE, J2ME e J2EE (Java 2, 1998)?', v: 'J2SE: desktop. J2ME: embarcados e móveis. J2EE: empresarial.' },
  { m: 'fundamentos', f: 'O que o Java 5 (2004) e o Java 8 (2014) trouxeram?', v: 'Java 5: Generics, Annotations e AutoBoxing. Java 8: Lambda Expressions e Streams API. Lema do Java: WORA (Write Once, Run Anywhere).' },
  { m: 'fundamentos', f: 'Diferenças do Java em relação a C/C++ (3 principais)?', v: 'Garbage Collector automático, sem manipulação direta de ponteiros, e código compilado para bytecode executado na JVM.' },
  { m: 'fundamentos', f: 'Descreva o pipeline de compilação e execução.', v: '`.java` -> `javac` -> `.class` (bytecode) -> `java` (JVM executa). Opcional: empacotar em `.jar`.' },
  { m: 'fundamentos', f: 'Diferença entre `javac` e `java` nos comandos?', v: '`javac Ola.java` compila (recebe o arquivo, com extensão). `java Ola` executa (recebe o nome da classe, sem extensão).' },
  { m: 'fundamentos', f: 'O que é bytecode e quais suas vantagens?', v: 'Código intermediário gerado pelo compilador e executado pela JVM. Vantagens: segurança, independência de plataforma e desempenho com otimizações da JVM.' },
  { m: 'fundamentos', f: 'Assinatura do `main` e significado de cada palavra.', v: '```public static void main(String[] args)```\npublic: acessível pela JVM. static: sem criar objeto. void: não retorna. main: ponto de entrada. args: argumentos da linha de comando.' },
  { m: 'fundamentos', f: 'Regras sobre classes `public` e nome do arquivo.', v: 'Classe public deve estar em arquivo com o mesmo nome. Duas classes public no mesmo arquivo é erro de compilação.' },
  { m: 'fundamentos', f: 'Convenções de nomes em Java.', v: 'Classes e interfaces: CamelCase com inicial maiúscula. Métodos e variáveis: inicial minúscula. Constantes: MAIÚSCULAS com `_`.' },
  { m: 'fundamentos', f: 'Diferença entre `print` e `println`? Escapes e marcadores do `printf`?', v: '`println` quebra a linha, `print` não. Escapes: `\\n` nova linha, `\\t` tab, `\\r` retorno de carro, `\\\\` barra, `\\"` aspas. No `printf`: `%d` inteiro, `%f` ponto flutuante, `%s` String, `%x` hexadecimal.' },
  { m: 'fundamentos', f: 'Com `int y = 5;`, o que imprime `"y+2 = " + y + 2` e como corrigir?', v: 'Imprime `y+2 = 52` (concatenação). Corrigir com parênteses: `"y+2 = " + (y + 2)` imprime `y+2 = 7`.' },
  { m: 'fundamentos', f: 'Para que serve `package` e onde fica no arquivo?', v: 'Organiza classes logicamente e evita conflito de nomes. Deve ser a primeira linha do arquivo, antes dos `import`.' },
  { m: 'fundamentos', f: 'Quando é preciso `import`? Quem dispensa?', v: 'Precisa quando a classe está em outro package. Não precisa no mesmo package nem para `java.lang` (System, String, Math). Também dá para usar o nome completo.' },
  { m: 'fundamentos', f: 'Conversão implícita x explícita (cast).', v: 'Implícita: automática, de tipo menor para maior (int para long). Explícita (cast): obrigatória de maior para menor, com risco de truncamento: `(int) valorDouble`.' },
  { m: 'fundamentos', f: 'O que é promoção de argumentos?', v: 'Conversão automática sem perda de dados, para o tipo mais abrangente (ex.: `Math.sqrt` espera double e aceita int). O caminho inverso só com cast.' },
  { m: 'fundamentos', f: 'Quais os dois grupos de tipos de dados?', v: 'Primitivos (byte, short, int, long, float, double, char, boolean), que guardam o valor. Referenciados (classes como String, interfaces e arrays), que guardam uma referência.' },
  { m: 'fundamentos', f: 'Diferença entre `while` e `do-while`.', v: '`while` testa antes e pode não executar nenhuma vez. `do-while` testa depois e executa pelo menos uma vez.' },
  { m: 'fundamentos', f: 'O que `break` e `continue` fazem num laço? E o `break` no `switch`?', v: '`break` encerra o laço. `continue` pula para a próxima iteração. No `switch`, o `break` evita cair nos próximos cases.' },
  { m: 'fundamentos', f: 'Como obter o tamanho de um vetor e de uma String?', v: 'Vetor: atributo `v.length` (sem parênteses). String: método `s.length()`.' },
  { m: 'fundamentos', f: 'O que acontece ao acessar `v[v.length]` em um vetor?', v: 'Erro em tempo de execução: `ArrayIndexOutOfBoundsException` (subclasse de `IndexOutOfBoundsException`). Índices vão de 0 a `length - 1`.' },
  { m: 'fundamentos', f: 'Como criar uma matriz com linhas de tamanhos diferentes?', v: '```int[][] c = new int[2][];\nc[0] = new int[5];\nc[1] = new int[3];```\nMatriz é vetor de vetores; cada linha é criada separadamente.' },
  { m: 'fundamentos', f: 'Diferença entre `==` e `equals` em Strings.', v: '`==` compara as referências (se é o mesmo objeto). `equals` compara o conteúdo; `equalsIgnoreCase` ignora maiúsculas e minúsculas.' },
  { m: 'fundamentos', f: 'Quais os principais métodos de String?', v: '`length()`, `charAt(i)`, `toUpperCase()`, `toLowerCase()`, `substring(ini, fim)` (fim exclusivo), `concat()`, `split(regex)`. Formatar: `String.format("%02d", n)`.' },
  { m: 'fundamentos', f: 'Como ler um inteiro e uma linha com espaços usando Scanner?', v: '```Scanner entrada = new Scanner(System.in);\nint n = entrada.nextInt();\nentrada.nextLine(); // consome a quebra de linha que sobrou\nString linha = entrada.nextLine();```\n`import java.util.Scanner;` é necessário. Sem o `nextLine()` extra, a linha lida viria vazia.' },
  { m: 'fundamentos', f: 'O que `JOptionPane.showInputDialog` devolve? E para que `System.exit(0)`?', v: 'Sempre devolve String (converter com `Integer.parseInt`). `System.exit(0)` encerra a aplicação gráfica, que não termina sozinha.' }
);
