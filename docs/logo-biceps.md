# Logo de bíceps — opção 3

Em 1 de dezembro de 2026, Fábio escolheu a opção 3 entre as cinco propostas de logo. Esta etapa aplica o bíceps da proposta, mantendo as cores de aparência e o suporte à paleta do Samsung.

Base: commit `750fdc0`, branch `fabio/pt-br-personal-3`. Versão Android: `1.3.9-personal.3.biceps-test.7`.

## Arte e locais atualizados

A silhueta aprovada em [3-biceps.png](assets/propostas-logo/3-biceps.png) foi convertida em contornos vetoriais. Pequenas variações de cinza da imagem foram substituídas por uma cor uniforme; curvas suavizam a borda. O desenho e seus recortes permanecem reconhecíveis mesmo em tamanhos pequenos.

- Ícones Android comum e redondo, com recursos para as densidades existentes.
- Camadas adaptativas: fundo escuro, bíceps cinza e versão monocromática branca com fundo transparente. O Android determina as cores quando os ícones temáticos estão ativos.
- Abertura: imagens de splash claras/escuras e em retrato/paisagem, além do ícone usado pelo splash do Android 12 ou superior.
- Marca dentro do aplicativo: o componente RitmBrand usa o bíceps com `currentColor`, acompanhando o tema escolhido.
- Favicon, ícones web de 180/512 pixels e fonte `frontend/resources/icon.svg` alinhados à nova marca.

O nome RITM foi mantido. Os ícones nativos do projeto iOS não fazem parte desta entrega Android. Não foram acrescentadas fotografias, imagens externas ou marcas de terceiros. A proposta original e seus prompts continuam documentados.

## Reprodução dos recursos

Com as dependências instaladas, execute a partir de `frontend/`:

```sh
node scripts/generate-brand-icons.mjs
```

O script lê a proposta aprovada, extrai a silhueta, simplifica seus contornos e gera SVGs, o módulo usado pela interface, os vetores Android e os PNGs. A silhueta dos ícones adaptativos cabe num círculo central com raio máximo de 31,64dp, dentro da área segura de 66dp de diâmetro. Os PNGs mantêm as dimensões esperadas pelos recursos existentes.

O sharp 0.32.6 já era uma dependência transitiva de @capacitor/assets. Sua instalação nativa precisou ser concluída nesta máquina; `allowScripts` autoriza especificamente essa versão para instalações com npm 12. Nenhuma versão de dependência foi atualizada.

## Dados e instalação

O identificador permanece `local.opengym.personal.test`, com nome RITM Teste BR e a assinatura de depuração anterior. O APK pode atualizar essa cópia sem substituir o RITM original, `local.opengym.personal`. Não desinstale nem limpe os dados. Faça seu backup habitual antes de atualizar.

Não houve alteração no armazenamento, nas migrações, nos treinos, nos planos alimentares, nas notificações ou nos cálculos. O único componente de interface modificado é o desenho de RitmBrand.

## Verificações

- Geração: 3 contornos vetoriais, 50 PNGs Android e ícones web gerados; prévia de 512px inspecionada para conferir o bíceps aprovado e a suavização dos contornos.
- Vite móvel, sincronização Capacitor e `:app:assembleDebug`: concluídos.
- `aapt`: pacote `local.opengym.personal.test`, nome RITM Teste BR, versão `1.3.9-personal.3.biceps-test.7`. Ambos os ícones v33 apontam para a camada monocromática, e o primeiro plano usa o vetor de bíceps cinza; a máscara temática usa branco opaco e transparência.
- `apksigner`: assinatura válida e certificado SHA-256 idêntico ao teste 6, `4245d3123da215711851db5ed14d1d22cbb472755381dcaf666f412eb85a1aa1`.
- ZIP do APK: os 85 arquivos web empacotados conferem com a compilação atual.
- Diff revisado: nenhum arquivo de persistência, migração, treino, alimentação ou notificações foi alterado.

Não foram criados nem executados testes de cálculo para esta mudança visual. Não houve instalação ou teste físico de dados no A73.

No aparelho, ainda é preciso conferir o ícone na tela inicial/lista de aplicativos, a abertura, a marca nas telas e sua cor ao mudar o tema. Com Aplicar paleta aos ícones dos aplicativos ativo nas configurações Samsung, o bíceps deve receber as cores do sistema. Ao desativar, deve voltar à versão cinza sobre fundo escuro. A aparência na One UI e os registros reais existentes dependem de confirmação no A73.
