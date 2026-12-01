# Ícone com a paleta do Samsung — etapa 1

Data: 1 de dezembro de 2026. Base: commit `2e5f149`, na branch `fabio/pt-br-personal-3`, derivada de `ritm-v1.3.9-personal.3`. Versão Android de teste: `1.3.9-personal.3.icon-test.6`.

Atualização posterior: Fábio escolheu o bíceps da opção 3. A aplicação do desenho e os recursos atuais estão descritos em [Logo de bíceps — teste 7](logo-biceps.md). O texto abaixo registra a primeira etapa, que ainda usava o R.

## Resultado esperado

Com a paleta aplicada aos ícones no Android 13 ou superior, um launcher compatível pode pintar o ícone do RITM com as cores escolhidas no telefone. A camada monocromática usa transparência e um símbolo branco; o Android fornece as duas cores finais. Não há cinza ou preto fixo imposto pelo aplicativo.

Os dois ícones adaptativos, comum e redondo, recebem a camada `monochrome` em `mipmap-anydpi-v33`. A versão colorida e os recursos anteriores ao Android 13 são preservados. O R atual foi reutilizado de `frontend/public/ritm-icon.svg` como um vetor dentro da área segura. Os recursos nativos antigos sem uso não foram usados como referência: `drawable-v24/ic_launcher_foreground.xml` ainda contém o robô padrão do Android; os ícones ativos anteriores apontam para os PNGs em `mipmap`.

Esta etapa cobre o ícone da tela inicial e da lista de aplicativos. As cores dentro do RITM continuam sob o controle de aparência já existente. Não há alteração em dados, permissões, alimentação, exercícios, cálculos, backup ou migração.

## Instalação e teste no A73

O APK mantém `local.opengym.personal.test`, o nome RITM Teste BR e a assinatura de depuração das versões anteriores. Instale como atualização dessa cópia. Ele não substitui o pacote original `local.opengym.personal`. Não desinstale nem limpe os dados. Um backup pelas configurações do aplicativo continua sendo o caminho para preservar uma cópia externa dos registros.

1. No telefone, abra Configurações → Papel de parede e estilo → Paleta de cores.
2. Selecione sua paleta e ative Aplicar paleta aos ícones dos aplicativos. O nome pode variar com a versão da One UI.
3. Confira o RITM Teste BR na tela inicial e na lista de aplicativos, com a paleta cinza/preta e depois outra cor.
4. Desative a opção e confira o ícone colorido. Ao reativar, ele deve acompanhar a paleta novamente.
5. Se a tela inicial conservar a imagem antiga, reaplique a paleta ou reinicie o aparelho para atualizar o cache visual. Não limpe os dados do aplicativo.
6. Abra o RITM e confirme seus treinos, plano alimentar e preferências existentes.

A renderização final depende do Android, da One UI e do launcher em uso. Este computador não tem acesso ao A73; o resultado físico e a continuidade dos registros no aparelho precisam desse teste.

## Validação desta etapa

- Compilação web móvel (Vite) e sincronização Capacitor: concluídas.
- `:app:assembleDebug`: concluída, com os recursos Android compilados.
- APK conferido com `aapt`: pacote `local.opengym.personal.test`, versão `1.3.9-personal.3.icon-test.6`, nome RITM Teste BR e camadas `monochrome` dos ícones comum e redondo apontando para o vetor correto.
- Assinatura conferida com `apksigner`: mesmo certificado SHA-256 da versão de teste 5, `4245d3123da215711851db5ed14d1d22cbb472755381dcaf666f412eb85a1aa1`.
- Conferência do ZIP do APK: PNGs anteriores preservados, ícones v26/v33 presentes e conteúdo web idêntico à compilação desta etapa.
- Revisão do diff: nenhum código de armazenamento, cálculo ou migração foi alterado.

Não foram criados testes de cálculos: esta mudança afeta apenas recursos visuais e a identificação da versão de teste. Não houve teste físico de instalação, renderização na One UI ou preservação de dados no A73. O procedimento acima permite conferir esses pontos sem desinstalar o aplicativo.

## Escolha do novo símbolo — etapa 2

Foram geradas cinco propostas independentes com image_gen, em cinza sobre preto, ainda não incorporadas ao aplicativo. Os arquivos e os prompts ficam na pasta local de entregas `outputs/propostas-logo/` do trabalho e na [pasta de propostas do repositório](assets/propostas-logo/PROMPTS.md).

| 1. Halter | 2. Barra | 3. Bíceps | 4. Kettlebell | 5. Anilha |
| --- | --- | --- | --- | --- |
| ![Halter](assets/propostas-logo/1-halter.png) | ![Barra](assets/propostas-logo/2-barra.png) | ![Bíceps](assets/propostas-logo/3-biceps.png) | ![Kettlebell](assets/propostas-logo/4-kettlebell.png) | ![Anilha](assets/propostas-logo/5-anilha.png) |

O usuário escolherá o símbolo antes da substituição do R. Depois da escolha, atualizar a versão colorida, a camada monocromática e os pontos visuais que usam o R. Atenção: `frontend/resources/icon.svg` ainda contém a barra verde do openGym; executar o gerador de ícones sem antes alinhar essa fonte pode restaurar a arte antiga.

## Referências

- [Android: ícones adaptativos e camada monocromática](https://developer.android.com/develop/ui/compose/system/icon_design_adaptive).
- [Samsung: personalização de temas, paleta e ícones](https://www.samsung.com/us/support/answer/ANS10001905/).

As licenças e atribuições do repositório continuam em vigor. Nenhuma imagem externa foi baixada para compor o ícone.
