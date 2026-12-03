QUIZ['excecoes'] = [
  { q: 'Qual é a melhor definição de exceção em Java?',
    ops: ['Um erro de sintaxe que o compilador encontra antes da execução', 'Um tipo de variável que guarda mensagens de erro do usuário', 'Uma indicação de problema que ocorre durante a execução do programa', 'Uma instrução que encerra o programa imediatamente e sempre'],
    c: 2, exp: 'Exceção é um problema detectado em tempo de execução. Erro de sintaxe é de compilação (e exceções não tratam isso). Tratar a exceção permite ao programa continuar, ao contrário de encerrar sempre.' },

  { q: 'Qual é a única classe que pode ser usada com o mecanismo throw/catch de Java?',
    ops: ['Qualquer classe que tenha um método getMessage()', 'Somente classes derivadas de Throwable', 'Somente classes derivadas de RuntimeException', 'Qualquer objeto de uma classe que herde de Object'],
    c: 1, exp: 'Só objetos Throwable (ou de suas subclasses Error e Exception) podem ser lançados e capturados. Todas as classes herdam de Object, mas isso não basta. RuntimeException é só uma das ramificações.' },

  { q: 'Qual é a saída?',
    code: 'try {\n  System.out.println("A");\n  int x = 5 / 0;\n  System.out.println("B");\n} catch (ArithmeticException e) {\n  System.out.println("C");\n}\nSystem.out.println("D");',
    ops: ['A, C, D', 'A, B, C, D', 'A, C', 'A, D'],
    c: 0, exp: 'Imprime A, a divisão lança ArithmeticException, o try termina (B nunca executa, modelo de terminação), o catch imprime C e a execução segue depois do try/catch, imprimindo D.' },

  { q: 'Qual é a saída?',
    code: 'static void m() throws Exception {\n  try {\n    System.out.println("1");\n    throw new Exception();\n  } catch (Exception e) {\n    System.out.println("2");\n    throw e;\n  } finally {\n    System.out.println("3");\n  }\n}\npublic static void main(String[] a) {\n  try { m(); }\n  catch (Exception e) { System.out.println("4"); }\n}',
    ops: ['1, 2, 4', '1, 2, 4, 3', '1, 3, 4', '1, 2, 3, 4'],
    c: 3, exp: 'Depois do throw e dentro do catch, o finally ainda roda (imprime 3) antes de a exceção relançada chegar ao main, que então imprime 4. Ordem: 1, 2, 3, 4.' },

  { q: 'Qual é a saída?',
    code: 'static void m() throws Exception {\n  try {\n    System.out.println("X");\n    throw new Exception();\n  } catch (RuntimeException e) {\n    System.out.println("Y");\n  } finally {\n    System.out.println("Z");\n  }\n}\npublic static void main(String[] a) {\n  try { m(); }\n  catch (Exception e) { System.out.println("W"); }\n}',
    ops: ['X, Y, Z, W', 'X, Z, W', 'X, Y, Z', 'X, W'],
    c: 1, exp: 'O catch de RuntimeException não captura uma Exception genérica (subclasse não pega superclasse), então Y não aparece. Mas o finally sempre executa (Z), e depois o main captura (W).' },

  { q: 'Qual das classes abaixo é uma exceção verificada (checked)?',
    ops: ['NullPointerException', 'OutOfMemoryError', 'FileNotFoundException', 'IndexOutOfBoundsException'],
    c: 2, exp: 'FileNotFoundException herda de Exception, mas não de RuntimeException, então é checked. As outras três são unchecked: duas são RuntimeException e OutOfMemoryError é um Error.' },

  { q: 'O que o requisito catch-or-declare exige?',
    ops: ['Que todo método use try/catch e throws ao mesmo tempo', 'Tratar a exceção verificada com try/catch ou declará-la com throws', 'Tratar ou declarar toda exceção, inclusive RuntimeException', 'Que o método sempre capture e depois relance a exceção'],
    c: 1, exp: 'Basta uma das duas opções, e a regra vale só para exceções verificadas. Para RuntimeException e Error o compilador não exige nada.' },

  { q: 'O que acontece ao compilar este trecho?',
    code: 'try {\n  int x = 10 / 0;\n}\ncatch (Exception e) { }\ncatch (ArithmeticException e) { }',
    ops: ['Erro de compilação: o segundo catch é inalcançável', 'Compila e, ao executar, o segundo catch trata a exceção', 'Compila, mas o segundo catch nunca chega a ser executado', 'Erro de compilação: um try não pode ter dois catch seguidos'],
    c: 0, exp: 'ArithmeticException é subclasse de Exception, então o primeiro catch já captura tudo. O compilador recusa com "exception ArithmeticException has already been caught". A ordem correta é a subclasse antes da superclasse.' },

  { q: 'Qual afirmação sobre throw e throws está correta?',
    ops: ['throw fica na assinatura do método e throws lança o objeto', 'Os dois fazem a mesma coisa, só mudando a forma de escrever', 'throw declara a exceção e throws só vale dentro de um catch', 'throw lança o objeto e throws declara o que o método pode lançar'],
    c: 3, exp: 'throw é uma instrução (throw new Exception("x");). throws é uma cláusula entre a lista de parâmetros e o corpo do método, que declara as exceções possíveis.' },

  { q: 'Qual é a regra de sintaxe para um bloco try comum (sem recursos)?',
    ops: ['Deve ser seguido por um catch, e o finally é proibido', 'Deve ter sempre um finally, e o catch é opcional', 'Pode ficar sozinho, sem catch nem finally depois dele', 'Deve ser seguido de pelo menos um catch ou um finally'],
    c: 3, exp: 'Um try sozinho não compila. Precisa de ao menos um catch ou um finally, logo depois do bloco. O finally é opcional e, se existir, vem depois do último catch.' },

  { q: 'Para que serve principalmente o bloco finally?',
    ops: ['Liberar recursos como arquivos e conexões, com ou sem exceção', 'Capturar todas as exceções que nenhum catch tratou antes', 'Repetir o bloco try sempre que uma exceção acontece', 'Executar somente quando ocorre uma exceção dentro do try'],
    c: 0, exp: 'O finally roda tendo ou não exceção, o que o torna o lugar ideal para fechar recursos. Ele não captura exceções (isso é do catch) e não repete o try.' },

  { q: 'Como o professor classifica a NullPointerException?',
    ops: ['Erro (Error), grave demais para a aplicação resolver', 'Falha (RuntimeException), erro de lógica a corrigir no código', 'Contingência, uma exceção que o compilador obriga a tratar', 'Exceção assíncrona, causada por eventos externos ao programa'],
    c: 1, exp: 'NullPointerException é RuntimeException: erro de lógica de programação que a aplicação causa e pode resolver corrigindo o código. Error é para coisas como OutOfMemoryError e contingência é como FileNotFoundException.' },

  { q: 'Qual stack trace corresponde a main chamando method1, que chama method2, que chama method3, onde a exceção é lançada?',
    ops: ['main, method1, method2, method3 (de cima para baixo)', 'method1, method2, method3, main (de cima para baixo)', 'method3, method2, method1, main (de cima para baixo)', 'method3, main, method1, method2 (de cima para baixo)'],
    c: 2, exp: 'A stack trace lista de cima para baixo: o método onde a exceção ocorreu primeiro (method3) e a origem da cadeia por último (main).' },

  { q: 'Qual é a estrutura típica de uma exceção personalizada, segundo os slides?',
    ops: ['Estende uma exceção existente, com um construtor vazio e outro com String', 'Implementa a interface Throwable e sobrescreve o getMessage()', 'Estende Object e declara um método lancar() para disparar o erro', 'Estende Exception e tem um único construtor, que recebe um int'],
    c: 0, exp: 'A nova classe deve estender uma classe de exceção já existente e costuma ter dois construtores: um sem argumentos que chama this("mensagem padrão") e um com String que chama super(msg).' },

  { q: 'Um programa roda com "java AssertTest" (sem opções) e executa assert (n >= 0) : "ruim"; com n = -5. O que acontece?',
    ops: ['Lança AssertionError com a mensagem "ruim"', 'Lança IllegalArgumentException, pois n é negativo', 'O assert é ignorado, pois vem desabilitado por padrão', 'Erro de compilação, pois falta passar o -ea ao javac'],
    c: 2, exp: 'Asserções são desabilitadas por padrão. Só com java -ea o assert é avaliado e lançaria AssertionError. O -ea é opção de execução, não de compilação.' },

  { q: 'Qual a diferença entre erro síncrono e assíncrono, para o uso de exceções?',
    ops: ['Síncrono ocorre em threads paralelas; assíncrono, durante uma instrução', 'Os dois são tratados do mesmo jeito pelo mecanismo de exceções do Java', 'Síncrono só ocorre na compilação; assíncrono, só na execução do programa', 'Síncrono vem de uma instrução (ex.: 5 / 0); assíncrono, de eventos paralelos'],
    c: 3, exp: 'Exceções são indicadas para erros síncronos. Erros assíncronos (I/O de disco, mouse, teclado) e erros de compilação não são tratados com exceções.' }
];
CARDS.push(
  { m: 'excecoes', f: 'O que é uma exceção em Java?', v: 'Indicação de um problema que ocorre durante a execução do programa. Tratá-la permite continuar como se não houvesse erro (programas robustos e tolerantes a falhas).' },
  { m: 'excecoes', f: 'O que é uma stack trace?', v: 'Relatório com o nome da exceção, a mensagem descritiva e a cadeia de chamadas de métodos (method-call stack) no momento do erro. O topo mostra onde estourou; a base, a origem (ex.: main).' },
  { m: 'excecoes', f: 'O que é o modelo de terminação?', v: 'Depois que a exceção ocorre, o try é encerrado e o controle vai para o catch; ele NÃO volta ao ponto onde ocorreu o erro.' },
  { m: 'excecoes', f: 'Quais são as regras de sintaxe de um try/catch?', v: 'Um try pode ter vários catch; cada catch tem um único parâmetro; após o try vem pelo menos um catch ou um finally, imediatamente.' },
  { m: 'excecoes', f: 'Quando usar exceções?', v: 'Para erros síncronos (índice fora dos limites, overflow, divisão por zero, parâmetros inválidos, memória). Não para erros assíncronos (I/O de disco, mouse, teclado) nem erros de compilação.' },
  { m: 'excecoes', f: 'Qual a raiz da hierarquia de exceções?', v: '`Throwable` (subclasse de Object). Ela se divide em `Error` e `Exception`; `RuntimeException` é subclasse de `Exception`. Só objetos Throwable podem ser lançados.' },
  { m: 'excecoes', f: 'Diferença entre Error e Exception?', v: '`Error`: situações anormais da JVM, que a aplicação não resolve (ex.: OutOfMemoryError). `Exception`: situações que o próprio programa pode capturar.' },
  { m: 'excecoes', f: 'O que é uma exceção de contingência?', v: 'Exceção (fora de RuntimeException) que a aplicação pode causar ou não, mas tem que tratar explicitamente; o compilador exige captura ou declaração. Ex.: FileNotFoundException.' },
  { m: 'excecoes', f: 'O que é uma "falha" (RuntimeException) para o professor?', v: 'Erro de lógica de programação que a aplicação causa e pode resolver, devendo ser corrigido no código. Ex.: NullPointerException.' },
  { m: 'excecoes', f: 'Quais exceções são unchecked (não verificadas)?', v: 'As que herdam de `RuntimeException` e de `Error`. O compilador não exige catch-or-declare para elas.' },
  { m: 'excecoes', f: 'Quais exceções são checked (verificadas)?', v: 'As que herdam de `Exception` mas NÃO de `RuntimeException`. O compilador exige catch-or-declare.' },
  { m: 'excecoes', f: 'O que é o requisito catch-or-declare?', v: 'Código que pode lançar exceção verificada deve ter um try/catch que a trate OU declarar na assinatura que o método pode lançá-la (cláusula `throws`).' },
  { m: 'excecoes', f: 'Qual a ordem correta de vários catch com tipos relacionados?', v: 'Subclasse antes da superclasse. Colocar `catch (Exception e)` antes de `catch (ArithmeticException e)` gera erro de compilação (já foi capturada).' },
  { m: 'excecoes', f: 'Para que serve o finally?', v: 'Liberar recursos (fechar arquivos, conexões) e evitar resource leaks. Executa com ou sem exceção, fica depois do último catch e é opcional.' },
  { m: 'excecoes', f: 'O que é um resource leak?', v: 'Vazamento de recurso: um recurso (arquivo, conexão) que não foi devolvido ao sistema, geralmente porque uma exceção impediu a linha de fechamento de executar.' },
  { m: 'excecoes', f: 'Diferença entre throw e throws?', v: '`throw`: instrução que lança um objeto Throwable (`throw new Exception("x");`). `throws`: cláusula entre parâmetros e corpo que declara as exceções que o método pode lançar.' },
  { m: 'excecoes', f: 'O que é relançar uma exceção?', v: 'Quando um catch não consegue tratar tudo, ele relança (`throw e;`) para um try/catch mais externo. O finally do mesmo método ainda executa antes.' },
  { m: 'excecoes', f: 'O que é stack unwinding?', v: 'Quando a exceção não é capturada no escopo atual, a pilha de chamadas é desfeita passo a passo (rodando os finally), tentando capturar a cada nível.' },
  { m: 'excecoes', f: 'O que faz cada um: getMessage, printStackTrace, getStackTrace?', v: '`getMessage()`: String descritiva. `printStackTrace()`: exibe a stack trace no fluxo de erro. `getStackTrace()`: retorna um array de `StackTraceElement`.' },
  { m: 'excecoes', f: 'Quais métodos tem um StackTraceElement?', v: '`getClassName()`, `getFileName()`, `getLineNumber()` e `getMethodName()`.' },
  { m: 'excecoes', f: 'Como criar uma exceção personalizada?', v: 'Estender uma classe de exceção existente e, tipicamente, ter dois construtores: um sem argumentos (que chama `this("msg padrão")`) e um com String que chama `super(msg)`.' },
  { m: 'excecoes', f: 'O que imprime este código?\n```java\ntry { throw new Exception(); }\ncatch (RuntimeException e) { System.out.println("A"); }\nfinally { System.out.println("B"); }\n```', v: 'Imprime só B. O catch de RuntimeException não captura Exception (subclasse não pega superclasse), mas o finally sempre executa. A exceção segue para cima (e o método precisa declarar throws).' },
  { m: 'excecoes', f: 'Quais as duas formas de assert?', v: '`assert expressao;` e `assert expressao1 : expressao2;`. Se a expressão for falsa lança `AssertionError` (a segunda forma usa expressao2 como mensagem).' },
  { m: 'excecoes', f: 'Asserções vêm habilitadas por padrão? Como habilitar?', v: 'Não, vêm desabilitadas (reduzem performance e não servem ao usuário final). Habilita-se na execução com `java -ea NomeDaClasse`.' },
  { m: 'excecoes', f: 'O que são pré-condição e pós-condição?', v: 'Pré-condição: estado esperado ANTES do método. Pós-condição: estado esperado DEPOIS. Ex.: charAt(i) exige 0 <= i < comprimento e retorna o caractere; senão lança StringIndexOutOfBoundsException (subclasse de IndexOutOfBoundsException).' }
);
